import {
  Column,
  CreateDateColumn,
  Entity,
  Index,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
} from 'typeorm';
import { ChatThread } from './chat-thread.entity';
import { User } from 'src/users/users.entity';

@Entity('chat_messages')
@Index(['threadId', 'createdAt'])
export class ChatMessage {
  @PrimaryGeneratedColumn('increment', { type: 'int' })
  id: number;

  @Index()
  @Column({ type: 'int' })
  threadId: number;

  @ManyToOne(() => ChatThread, { onDelete: 'RESTRICT' })
  @JoinColumn({ name: 'threadId' })
  thread: ChatThread;

  @Index()
  @Column({ type: 'int' })
  senderUserId: number;

  @ManyToOne(() => User, { onDelete: 'RESTRICT' })
  @JoinColumn({ name: 'senderUserId' })
  senderUser: User;

  /** Текст; может быть пустым, если есть вложение. */
  @Column({ type: 'text', default: '' })
  body: string;

  /** Публичный URL вида `/api/uploads/chat/{threadId}/...`. */
  @Column({ type: 'varchar', length: 1024, nullable: true })
  attachmentUrl: string | null;

  @Column({ type: 'varchar', length: 512, nullable: true })
  attachmentOriginalName: string | null;

  @Column({ type: 'varchar', length: 255, nullable: true })
  attachmentMimeType: string | null;

  @Column({ type: 'boolean', default: false })
  isRead: boolean;

  @CreateDateColumn({ type: 'timestamp' })
  createdAt: Date;
}
