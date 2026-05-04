import {
  BadRequestException,
  ForbiddenException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { ChatThread } from './chat-thread.entity';
import { ChatMessage } from './chat-message.entity';
import { Proposal } from 'src/proposals/proposals.entity';
import { join } from 'path';
import { mkdir, writeFile } from 'fs/promises';
import { randomUUID } from 'crypto';

const ATTACH_MAX_BYTES = 25 * 1024 * 1024;
const ATTACH_EXT_ALLOW = new Set([
  'pdf',
  'png',
  'jpg',
  'jpeg',
  'webp',
  'gif',
  'doc',
  'docx',
  'xls',
  'xlsx',
  'ppt',
  'pptx',
  'zip',
  'rar',
  '7z',
  'txt',
  'csv',
  'rtf',
  'ods',
  'odt',
]);

@Injectable()
export class ChatService {
  private readonly uploadsDir = join(process.cwd(), 'uploads', 'chat');

  private readonly selectMessageData = {
    id: true,
    threadId: true,
    senderUserId: true,
    body: true,
    isRead: true,
    createdAt: true,
    attachmentUrl: true,
    attachmentOriginalName: true,
    attachmentMimeType: true,
    senderUser: { id: true, firstName: true, lastName: true, photo: true },
  };
  constructor(
    @InjectRepository(ChatThread)
    private readonly chatThreadRepository: Repository<ChatThread>,
    @InjectRepository(ChatMessage)
    private readonly chatMessageRepository: Repository<ChatMessage>,
    @InjectRepository(Proposal)
    private readonly proposalRepository: Repository<Proposal>,
  ) {}

  private assertAllowedAttachment(file: Express.Multer.File) {
    if (!file?.buffer?.length) {
      throw new BadRequestException('Файл пустой');
    }
    if (file.size > ATTACH_MAX_BYTES) {
      throw new BadRequestException('Файл слишком большой (макс. 25 МБ)');
    }
    const ext = this.getFileExtension(file.originalname);
    if (!ATTACH_EXT_ALLOW.has(ext)) {
      throw new BadRequestException(
        `Недопустимое расширение файла: .${ext || 'нет'}`,
      );
    }
  }

  private getFileExtension(filename: string): string {
    const parts = filename.split('.');
    const extension =
      parts.length > 1 ? parts[parts.length - 1].toLowerCase() : '';
    return extension || '';
  }

  /** Сохраняет файл и возвращает публичный путь `/api/uploads/chat/...`. */
  async saveChatAttachment(
    threadId: number,
    file: Express.Multer.File,
  ): Promise<{
    url: string;
    originalName: string;
    mimeType: string;
  }> {
    const ext = this.getFileExtension(file.originalname) || 'bin';
    const targetDir = join(this.uploadsDir, String(threadId));
    await mkdir(targetDir, { recursive: true });
    const filename = `${randomUUID()}.${ext}`;
    const absolutePath = join(targetDir, filename);
    await writeFile(absolutePath, file.buffer);
    const safeOriginal =
      typeof file.originalname === 'string' && file.originalname.trim()
        ? file.originalname.slice(0, 500)
        : filename;
    return {
      url: `/api/uploads/chat/${threadId}/${filename}`,
      originalName: safeOriginal,
      mimeType: file.mimetype || `application/octet-stream`,
    };
  }

  /**
   * Сообщение с вложением (REST multipart). После сохранения вызывающая сторона шлёт push через gateway.
   */
  async sendMessageWithAttachment(
    threadId: number,
    senderUserId: number,
    file: Express.Multer.File,
    caption?: string,
  ): Promise<{ message: ChatMessage; recipientUserId: number }> {
    const thread = await this.getThreadForUser(threadId, senderUserId);
    this.assertAllowedAttachment(file);
    const meta = await this.saveChatAttachment(threadId, file);
    const trimmedCaption = typeof caption === 'string' ? caption.trim() : '';
    const message = this.chatMessageRepository.create({
      threadId,
      senderUserId,
      body: trimmedCaption,
      attachmentUrl: meta.url,
      attachmentOriginalName: meta.originalName,
      attachmentMimeType: meta.mimeType,
    });
    const savedMessage = await this.chatMessageRepository.save(message);
    const fullMessage = await this.chatMessageRepository.findOne({
      where: { id: savedMessage.id },
      relations: { senderUser: true },
      select: this.selectMessageData,
    });

    if (!fullMessage) {
      throw new NotFoundException('Сообщение не найдено после сохранения');
    }

    const recipientUserId =
      thread.clientUserId === senderUserId
        ? thread.proposal.idUser
        : thread.clientUserId;

    return {
      message: fullMessage,
      recipientUserId,
    };
  }

  /**
   * Получение чата для конкретного пользователя
   * @param proposalId - The ID of the proposal
   * @param clientUserId - The ID of the client user
   * @returns The thread
   */
  async getThread(proposalId: number, clientUserId: number) {
    return await this.chatThreadRepository.findOne({
      where: { proposalId, clientUserId },
      relations: {
        proposal: true,
        clientUser: true,
      },
    });
  }
  /**
   * Открытие чата
   * @param proposalId - The ID of the proposal
   * @param clientUserId - The ID of the client user
   * @returns The thread
   */
  async openThread(proposalId: number, clientUserId: number) {
    const proposal = await this.proposalRepository.findOne({
      where: { id: proposalId },
      relations: {
        user: true,
      },
    });

    if (!proposal) {
      throw new NotFoundException('Предложение не найдено');
    }

    if (proposal.idUser === clientUserId) {
      throw new BadRequestException('Самому себе писать нельзя');
    }

    const existingThread = await this.chatThreadRepository.findOne({
      where: { proposalId, clientUserId },
    });

    if (existingThread) {
      return existingThread;
    }

    const createdThread = this.chatThreadRepository.create({
      proposalId,
      clientUserId,
    });

    return this.chatThreadRepository.save(createdThread);
  }

  /**
   * Отправка сообщения в чат
   * @param threadId - The ID of the thread
   * @param senderUserId - The ID of the sender user
   * @param body - The body of the message
   * @returns The message
   */
  async sendFirstContactMessage(
    threadId: number,
    senderUserId: number,
    body: string,
  ) {
    const message = this.chatMessageRepository.create({
      threadId,
      senderUserId,
      body: body.trim(),
    });
    const savedMessage = await this.chatMessageRepository.save(message);
    const fullMessage: (ChatMessage & { isOutgoing?: boolean }) | null =
      await this.chatMessageRepository.findOne({
        where: { id: savedMessage.id },
        select: this.selectMessageData,
        relations: { senderUser: true },
      });
    if (!fullMessage) {
      throw new NotFoundException('Сообщение не найдено после сохранения');
    }
    fullMessage.isOutgoing = senderUserId === fullMessage.senderUser.id;
    return {
      ...fullMessage,
    };
  }

  /**
   * Сообщения для конкретного чата
   * @param threadId - The ID of the thread
   * @param userId - The ID of the user
   * @returns The messages for the thread
   */
  async getMyThreadMessages(threadId: number, currentUserId: number) {
    const messages = await this.chatMessageRepository.find({
      where: { threadId },
      relations: {
        senderUser: true,
      },
      select: this.selectMessageData,
      order: { createdAt: 'ASC' },
    });

    return messages.map((message) => ({
      ...message,
      isOutgoing: message.senderUser.id === currentUserId,
    }));
  }
  /**
   * Получение всех чатов для текущего пользователя
   * @param userId - The ID of the user
   * @returns The threads for the user
   */
  async getMyThreads(userId: number) {
    return await this.chatThreadRepository.find({
      where: [{ clientUserId: userId }, { proposal: { idUser: userId } }],
      relations: {
        proposal: {
          user: true,
        },
        clientUser: true,
      },
      order: { updatedAt: 'DESC' },
    });
  }

  private async getThreadForUser(threadId: number, userId: number) {
    const thread = await this.chatThreadRepository.findOne({
      where: { id: threadId },
      relations: {
        proposal: true,
      },
    });

    if (!thread) {
      throw new NotFoundException('Чат не найден');
    }

    const isAllowed =
      thread.clientUserId === userId || thread.proposal.idUser === userId;
    if (!isAllowed) {
      throw new ForbiddenException('Нет доступа к этому чату');
    }

    return thread;
  }

  async getThreadMessagesByThreadId(threadId: number, userId: number) {
    await this.getThreadForUser(threadId, userId);

    const messages = await this.chatMessageRepository.find({
      where: { threadId },
      relations: {
        senderUser: true,
      },
      select: this.selectMessageData,
      order: { createdAt: 'ASC' },
    });

    return messages.map((message) => ({
      ...message,
      isOutgoing: message.senderUser.id === userId,
    }));
  }

  async markThreadAsRead(threadId: number, userId: number) {
    await this.getThreadForUser(threadId, userId);

    await this.chatMessageRepository
      .createQueryBuilder()
      .update(ChatMessage)
      .set({ isRead: true })
      .where('"threadId" = :threadId', { threadId })
      .andWhere('"senderUserId" != :userId', { userId })
      .andWhere('"isRead" = false')
      .execute();
  }

  /** Второй участник треда (для push о прочтении). */
  async getCounterpartUserId(threadId: number, userId: number): Promise<number> {
    const thread = await this.chatThreadRepository.findOne({
      where: { id: threadId },
      relations: { proposal: true },
    });

    if (!thread) {
      throw new NotFoundException('Чат не найден');
    }

    const isAllowed =
      thread.clientUserId === userId || thread.proposal.idUser === userId;
    if (!isAllowed) {
      throw new ForbiddenException('Нет доступа к этому чату');
    }

    return thread.clientUserId === userId
      ? thread.proposal.idUser
      : thread.clientUserId;
  }

  /** Непрочитанные: общее число и разрез по потоку (thread). */
  async getUnreadSummary(userId: number): Promise<{
    total: number;
    byThread: { threadId: number; proposalId: number; count: number }[];
  }> {
    const rows = await this.chatMessageRepository
      .createQueryBuilder('message')
      .innerJoin(ChatThread, 'thread', 'thread.id = message."threadId"')
      .innerJoin(Proposal, 'proposal', 'proposal.id = thread."proposalId"')
      .where('message."isRead" = false')
      .andWhere('message."senderUserId" != :userId', { userId })
      .andWhere(
        '(thread."clientUserId" = :userId OR proposal."idUser" = :userId)',
        { userId },
      )
      .select('thread.id', 'threadId')
      .addSelect('thread."proposalId"', 'proposalId')
      .addSelect('COUNT(message.id)', 'cnt')
      .groupBy('thread.id')
      .addGroupBy('thread."proposalId"')
      .orderBy('cnt', 'DESC')
      .getRawMany<{ threadId: string; proposalId: string; cnt: string }>();

    const byThread = rows.map((row) => ({
      threadId: Number(row.threadId),
      proposalId: Number(row.proposalId),
      count: Number(row.cnt),
    }));
    const total = byThread.reduce((acc, row) => acc + row.count, 0);
    return { total, byThread };
  }

  async getUnreadTotal(userId: number) {
    const { total } = await this.getUnreadSummary(userId);
    return total;
  }

  async sendMessageToThread(
    threadId: number,
    senderUserId: number,
    body: string,
  ) {
    const thread = await this.getThreadForUser(threadId, senderUserId);
    const trimmed = body.trim();
    if (!trimmed) {
      throw new BadRequestException('Текст сообщения пустой');
    }

    const message = this.chatMessageRepository.create({
      threadId,
      senderUserId,
      body: trimmed,
      attachmentUrl: null,
      attachmentOriginalName: null,
      attachmentMimeType: null,
    });

    const savedMessage = await this.chatMessageRepository.save(message);
    const fullMessage = await this.chatMessageRepository.findOne({
      where: { id: savedMessage.id },
      relations: { senderUser: true },
      select: this.selectMessageData,
    });

    if (!fullMessage) {
      throw new NotFoundException('Сообщение не найдено после сохранения');
    }
    const recipientUserId =
      thread.clientUserId === senderUserId
        ? thread.proposal.idUser
        : thread.clientUserId;

    return {
      message: fullMessage,
      recipientUserId,
    };
  }
}
