export enum MESSAGES_ENDPOINTS {
    get_threads = '/chat/threads',
    set_thread = '/chat/:proposalId/thread',
    send_message = '/chat/:threadId/message',
    get_messages = '/chat/:threadId/messages',
    get_thread = '/chat/:proposalId/thread',
    upload_attachment = '/chat/:threadId/messages/attachment',
}