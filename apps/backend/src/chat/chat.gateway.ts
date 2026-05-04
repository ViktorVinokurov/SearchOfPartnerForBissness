import {
  ConnectedSocket,
  MessageBody,
  OnGatewayConnection,
  SubscribeMessage,
  WebSocketGateway,
  WebSocketServer,
} from '@nestjs/websockets';
import { UnauthorizedException } from '@nestjs/common';
import type { Server, Socket } from 'socket.io';
import { verify } from 'jsonwebtoken';
import { ChatService } from './chat.service';
import { ChatMessage } from './chat-message.entity';

type SocketUser = {
  id: number;
};

type ChatSocket = Socket & {
  data: {
    user?: SocketUser;
  };
};

@WebSocketGateway({
  namespace: 'chat',
  cors: {
    origin: process.env.FRONTEND_URL ?? 'http://localhost:5213',
    credentials: true,
  },
})
export class ChatGateway implements OnGatewayConnection {
  @WebSocketServer()
  server: Server;

  constructor(private readonly chatService: ChatService) {}

  async handleConnection(client: ChatSocket) {
    const user = this.getUserFromHandshake(client);
    if (!user) {
      client.emit('chat:error', { message: 'Unauthorized' });
      client.disconnect(true);
      return;
    }
    client.data.user = user;
    client.join(this.toUserRoom(user.id));
    const unread = await this.chatService.getUnreadSummary(user.id);
    setInterval(async () => {
      const next = await this.chatService.getUnreadSummary(user.id);
      client.emit('chat:unread_total', {
        total: next.total,
        byThread: next.byThread,
      });
    }, 1000);
    client.emit('chat:unread_total', {
      total: unread.total,
      byThread: unread.byThread,
    });
  }

  @SubscribeMessage('chat:open_thread')
  async openThread(
    @ConnectedSocket() client: ChatSocket,
    @MessageBody() payload: { proposalId: number },
  ) {
    try {
      const userId = this.getUserId(client);
      const thread = await this.chatService.openThread(
        payload.proposalId,
        userId,
      );
      client.join(this.toRoom(thread.id));
      return thread;
    } catch (error) {
      return this.toErrorResponse(error);
    }
  }

  @SubscribeMessage('chat:join_thread')
  async joinThread(
    @ConnectedSocket() client: ChatSocket,
    @MessageBody()
    payload: {
      threadId: number;
      /** false — только зайти в комнату, не помечать входящие прочитанными */
      isRead?: boolean;
      /** false — не отдавать список сообщений (например фокус на поле ввода) */
      includeMessages?: boolean;
    },
  ) {
    try {
      const userId = this.getUserId(client);
      const threadId = payload.threadId;
      const shouldMarkRead = payload.isRead !== false;
      const includeMessages = payload.includeMessages !== false;

      if (shouldMarkRead) {
        await this.chatService.markThreadAsRead(threadId, userId);
        await this.emitMessagesReadToCounterpart(threadId, userId);
      }

      const messages = includeMessages
        ? await this.chatService.getThreadMessagesByThreadId(threadId, userId)
        : undefined;

      client.join(this.toRoom(threadId));
      const unread = await this.chatService.getUnreadSummary(userId);
      this.server.to(this.toUserRoom(userId)).emit('chat:unread_total', {
        total: unread.total,
        byThread: unread.byThread,
      });
      return {
        threadId,
        ...(messages !== undefined ? { messages } : {}),
        unreadTotal: unread.total,
        unreadByThread: unread.byThread,
      };
    } catch (error) {
      return this.toErrorResponse(error);
    }
  }

  @SubscribeMessage('chat:get_unread_total')
  async getUnreadTotal(@ConnectedSocket() client: ChatSocket) {
    try {
      const userId = this.getUserId(client);
      const unread = await this.chatService.getUnreadSummary(userId);
      return {
        total: unread.total,
        byThread: unread.byThread,
      };
    } catch (error) {
      return this.toErrorResponse(error);
    }
  }

  @SubscribeMessage('chat:send_message')
  async sendMessage(
    @ConnectedSocket() client: ChatSocket,
    @MessageBody() payload: { threadId: number; body: string },
  ) {
    try {
      const userId = this.getUserId(client);
      const { message, recipientUserId } =
        await this.chatService.sendMessageToThread(
          payload.threadId,
          userId,
          payload.body,
        );
      this.broadcastNewChatMessage(payload.threadId, message, recipientUserId);
      return { ok: true };
    } catch (error) {
      return this.toErrorResponse(error);
    }
  }

  private async emitMessagesReadToCounterpart(
    threadId: number,
    readerUserId: number,
  ) {
    const counterpartId = await this.chatService.getCounterpartUserId(
      threadId,
      readerUserId,
    );
    this.server
      .to(this.toUserRoom(counterpartId))
      .emit('chat:messages_read', { threadId });
  }

  private toRoom(threadId: number) {
    return `thread:${threadId}`;
  }

  private toUserRoom(userId: number) {
    return `user:${userId}`;
  }

  private getUserId(client: ChatSocket): number {
    const userId = client.data.user?.id;
    if (!userId) {
      throw new UnauthorizedException();
    }
    return userId;
  }

  private emitThreadMessage(
    threadId: number,
    message: ChatMessage & { senderUser?: { id?: number | null } },
  ) {
    void this.server
      .in(this.toRoom(threadId))
      .fetchSockets()
      .then((sockets) => {
        for (const socket of sockets) {
          const data = socket.data as { user?: SocketUser };
          const socketUserId = data.user?.id;

          if (!socketUserId) {
            continue;
          }

          socket.emit('chat:new_message', {
            threadId,
            message: {
              ...message,
              isOutgoing: message.senderUser?.id === socketUserId,
            },
          });
        }
      });
  }

  private getUserFromHandshake(client: ChatSocket): SocketUser | null {
    const authToken = client.handshake.auth?.token;
    const bearerHeader = client.handshake.headers.authorization;
    const bearerToken =
      typeof bearerHeader === 'string' && bearerHeader.startsWith('Bearer ')
        ? bearerHeader.slice(7)
        : undefined;

    const token =
      typeof authToken === 'string' && authToken.trim()
        ? authToken
        : bearerToken;
    const secret = process.env.JWT_SECRET;
    if (!token || !secret) {
      return null;
    }

    try {
      const decoded = verify(token, secret) as { id?: unknown };
      const rawId = decoded?.id;
      const id = typeof rawId === 'number' ? rawId : Number(rawId);
      if (!Number.isFinite(id)) {
        return null;
      }
      return { id };
    } catch {
      return null;
    }
  }

  /** После сохранения сообщения (сокет или REST): рассылаем тред и счётчик непрочитанных получателя. */
  broadcastNewChatMessage(
    threadId: number,
    message: ChatMessage,
    recipientUserId: number,
  ) {
    this.emitThreadMessage(threadId, message);
    void this.notifyRecipientUnreadTotal(recipientUserId);
  }

  private async notifyRecipientUnreadTotal(recipientUserId: number) {
    const unread = await this.chatService.getUnreadSummary(recipientUserId);
    this.server.to(this.toUserRoom(recipientUserId)).emit('chat:unread_total', {
      total: unread.total,
      byThread: unread.byThread,
    });
  }

  private toErrorResponse(error: unknown) {
    if (error instanceof Error) {
      return { error: error.message };
    }
    return { error: 'Unexpected error' };
  }
}
