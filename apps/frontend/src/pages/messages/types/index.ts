import { User } from "@/entities/users";

export type Message = {
  id: number;
  threadId: number;
  senderUserId: number;
  body: string;
  isRead: boolean;
  createdAt: string;
  senderUser: User;
  isOutgoing: boolean;
  attachmentUrl?: string | null;
  attachmentOriginalName?: string | null;
  attachmentMimeType?: string | null;
};

export type Chat = {
  id: number;
  name: string;
  avatar?: string;
  lastMessage?: string;
  lastMessageTime?: Date;
  unreadCount?: number;
};
