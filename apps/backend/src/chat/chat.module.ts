import { Module } from '@nestjs/common';
import { ChatController } from './chat.controller';
import { ChatService } from './chat.service';
import { ChatThread } from './chat-thread.entity';
import { ChatMessage } from './chat-message.entity';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Proposal } from 'src/proposals/proposals.entity';
import { ChatGateway } from './chat.gateway';

@Module({
  controllers: [ChatController],
  providers: [ChatService, ChatGateway],
  imports: [TypeOrmModule.forFeature([ChatThread, ChatMessage, Proposal])],
})
export class ChatModule {}
