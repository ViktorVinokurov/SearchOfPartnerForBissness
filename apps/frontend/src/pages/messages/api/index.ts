import { apiService } from "@/shared/api";
import { MESSAGES_ENDPOINTS } from "./endpoint";
import { Threads } from "@/features/chat/types/threads.type";
import type { Message } from "../types";
import { ApiResponse } from "@/shared/types";
import { Proposal } from "@/entities/proposals";

export const getThreads = (): Promise<ApiResponse<Threads[]>> => {
    return apiService.get(`${MESSAGES_ENDPOINTS.get_threads}`);
};

export const setThread = (proposalId: number): Promise<ApiResponse<Threads>> => {
    return apiService.post(`${MESSAGES_ENDPOINTS.set_thread.replace(':proposalId', proposalId.toString())}`, { proposalId });
};

export const sendMessage = (threadId: number, body: string) => {
    return apiService.post(`${MESSAGES_ENDPOINTS.send_message.replace(':threadId', threadId.toString())}`, { body });
};

export const getThreadMessagesByThreadId = (threadId: number) => {
    return apiService.get(`${MESSAGES_ENDPOINTS.get_messages.replace(':threadId', threadId.toString())}`);
};

export const uploadChatAttachment = (
  threadId: number,
  file: File,
  caption?: string,
): Promise<ApiResponse<Message>> => {
  const path = MESSAGES_ENDPOINTS.upload_attachment.replace(
    ":threadId",
    threadId.toString(),
  );
  return apiService.post(
    path,
    {
      file,
      ...(caption !== undefined && caption !== "" ? { caption } : {}),
    },
    true,
  );
};

export const getThread = (proposalId: number): Promise<ApiResponse<Threads>> => {
    return apiService.get(`${MESSAGES_ENDPOINTS.get_thread.replace(':proposalId', proposalId.toString())}`);
};

