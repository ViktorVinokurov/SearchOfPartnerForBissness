import {
  Body,
  Controller,
  Get,
  Param,
  ParseFilePipeBuilder,
  ParseIntPipe,
  Post,
  Req,
  UploadedFile,
  UseGuards,
  UseInterceptors,
} from '@nestjs/common';
import type { Request } from 'express';
import { AuthGuard } from 'src/auth/auth.guard';
import { SendMessageDto } from './dto/send-message.dto';
import { ChatService } from './chat.service';
import { FileInterceptor } from '@nestjs/platform-express';
import { ChatAttachmentBodyDto } from './dto/chat-attachment-body.dto';
import { ChatGateway } from './chat.gateway';

const CHAT_ATTACHMENT_MAX_BYTES = 25 * 1024 * 1024;

@Controller('chat')
export class ChatController {
  constructor(
    private readonly chatService: ChatService,
    private readonly chatGateway: ChatGateway,
  ) {}

  @Get('threads')
  @UseGuards(AuthGuard)
  getMyThreads(@Req() req: Request & { user: { id: number } }) {
    return this.chatService.getMyThreads(+req.user.id);
  }

  @Post(':proposalId/thread')
  @UseGuards(AuthGuard)
  openThread(
    @Param('proposalId', ParseIntPipe) proposalId: number,
    @Req() req: Request & { user: { id: number } },
  ) {
    return this.chatService.openThread(proposalId, req.user.id);
  }
  @Get(':proposalId/thread')
  @UseGuards(AuthGuard)
  getThread(
    @Param('proposalId', ParseIntPipe) proposalId: number,
    @Req() req: Request & { user: { id: number } },
  ) {
    return this.chatService.openThread(proposalId, req.user.id);
  }

  @Post(':threadId/message')
  @UseGuards(AuthGuard)
  sendMessage(
    @Param('threadId', ParseIntPipe) threadId: number,
    @Body() dto: SendMessageDto,
    @Req() req: Request & { user: { id: number } },
  ) {
    return this.chatService.sendFirstContactMessage(
      threadId,
      req.user.id,
      dto.body,
    );
  }

  @Post(':threadId/messages/attachment')
  @UseGuards(AuthGuard)
  @UseInterceptors(
    FileInterceptor('file', { limits: { fileSize: CHAT_ATTACHMENT_MAX_BYTES } }),
  )
  async sendAttachment(
    @Param('threadId', ParseIntPipe) threadId: number,
    @Body() dto: ChatAttachmentBodyDto,
    @Req() req: Request & { user: { id: number } },
    @UploadedFile(
      new ParseFilePipeBuilder()
        .addMaxSizeValidator({ maxSize: CHAT_ATTACHMENT_MAX_BYTES })
        .build({ fileIsRequired: true }),
    )
    file: Express.Multer.File,
  ) {
    const { message, recipientUserId } =
      await this.chatService.sendMessageWithAttachment(
        threadId,
        req.user.id,
        file,
        dto.caption,
      );
    this.chatGateway.broadcastNewChatMessage(threadId, message, recipientUserId);
    return message;
  }

  @Get(':threadId/messages')
  @UseGuards(AuthGuard)
  getMyMessages(
    @Param('threadId', ParseIntPipe) threadId: number,
    @Req() req: Request & { user: { id: number } },
  ) {
    return this.chatService.getMyThreadMessages(threadId, +req.user.id);
  }
}
