import { useState, useRef, useCallback, useEffect, useMemo } from 'react';
import type { Message } from '../types';
import {
  getThreadMessagesByThreadId,
  getThreads,
  uploadChatAttachment,
} from '../api';
import { Threads } from '@/features/chat/types/threads.type';
import { useParams } from 'react-router-dom';
import {
  getChatSocket,
  type ChatUnreadPayload,
  type ChatUnreadByThread,
} from '@/shared/lib/socket';
import { showSAlert } from '@/widgets/SAlert/model/sAlertService';
import { updateProposalStatus } from '@/entities/proposals';

const CONTRACT_STATUS_ID = 3;

type JoinThreadResponse = {
  threadId: number;
  messages?: Message[];
  unreadTotal: number;
  unreadByThread?: ChatUnreadByThread[];
  error?: string;
};

type SendMessageResponse = {
  ok: boolean;
  error?: string;
};

type NewMessagePayload = {
  threadId: number;
  message: Message;
};


export const useMessages = () => {
  const { idProposal } = useParams<{ idProposal: string }>();
  const [selectedChat, setSelectedChat] = useState<Threads | null>(null);
  const [messages, setMessages] = useState<Message[]>([]);
  const [threads, setThreads] = useState<Threads[]>([]);
  const [inputValue, setInputValue] = useState('');
  const [threadUnreadCounts, setThreadUnreadCounts] = useState<
    Record<number, number>
  >({});
  const [pendingAttachment, setPendingAttachment] = useState<File | null>(null);
  const [isUpdatingContract, setIsUpdatingContract] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const nameRecipient = useMemo(() => {
    return selectedChat?.proposal.user.firstName + ' ' + selectedChat?.proposal.user.lastName;
  }, [selectedChat]);

  const scrollToBottom = useCallback(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, []);

  const joinThreadAndMarkRead = useCallback(
    async (threadId: number) => {
      const socket = getChatSocket();
      const response = await new Promise<JoinThreadResponse>((resolve) => {
        socket.emit(
          'chat:join_thread',
          { threadId, isRead: true, includeMessages: true },
          (payload: JoinThreadResponse) => {
            resolve(payload);
          }
        );
      });

      if (!response?.error && Array.isArray(response?.messages)) {
        setMessages(response.messages);
        setTimeout(scrollToBottom, 80);
        return;
      }

      // Фоллбек на REST, если сокет-ack не пришел как ожидается.
      const restMessages = await getThreadMessagesByThreadId(threadId);
      if (restMessages.success) {
        setMessages(restMessages.data as Message[]);
        setTimeout(scrollToBottom, 80);
      }
    },
    [scrollToBottom]
  );

  useEffect(() => {
    setPendingAttachment(null);
  }, [selectedChat?.id]);

  const markThreadReadOnly = useCallback(async (threadId: number) => {
    const socket = getChatSocket();
    await new Promise<void>((resolve) => {
      socket.emit(
        'chat:join_thread',
        { threadId, isRead: true, includeMessages: false },
        () => resolve()
      );
    });
  }, []);

  const handlePickAttachment = useCallback((file: File | null) => {
    setPendingAttachment(file);
  }, []);

  const handleSend = async () => {
    if (!selectedChat) return;
    const text = inputValue.trim();

    if (pendingAttachment) {
      const res = await uploadChatAttachment(
        Number(selectedChat.id),
        pendingAttachment,
        text || undefined,
      );
      if (!res.success) {
        return;
      }
      setPendingAttachment(null);
      setInputValue('');
      setTimeout(scrollToBottom, 100);
      return;
    }

    if (!text) return;
    const socket = getChatSocket();
    const response = await new Promise<SendMessageResponse>((resolve) => {
      socket.emit(
        'chat:send_message',
        { threadId: Number(selectedChat.id), body: text },
        (payload: SendMessageResponse) => resolve(payload)
      );
    });
    if (response?.error) {
      return;
    }
    setInputValue('');
    setTimeout(scrollToBottom, 100);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const getData = async () => {
    const threadsResponse = await getThreads();
    if (threadsResponse.success) {
      const list = threadsResponse.data as Threads[];
      setThreads(list);
      if (idProposal) {
        const initialThread = list.find((thread) => thread.proposalId === +idProposal);
        if (initialThread) {
          await handleSelectChat(initialThread);
        }
      }
    }
  };


  const handleSelectChat = async (thread: Threads) => {
    setSelectedChat(thread);
    await joinThreadAndMarkRead(Number(thread.id));
  };

  const handleInputFocus = useCallback(() => {
    if (!selectedChat) {
      return;
    }
    // На фокус отправляем только read-сигнал без перезагрузки сообщений.
    void markThreadReadOnly(Number(selectedChat.id));
  }, [markThreadReadOnly, selectedChat]);

  const handleCreateContract = useCallback(async () => {
    if (!selectedChat || isUpdatingContract) {
      return;
    }

    const proposalId = Number(selectedChat.proposalId);
    if (!proposalId) {
      showSAlert('Не удалось определить предложение для смены статуса', 'error');
      return;
    }

    if (Number(selectedChat.proposal.statusId) === CONTRACT_STATUS_ID) {
      return;
    }

    setIsUpdatingContract(true);
    try {
      const response = await updateProposalStatus(proposalId, CONTRACT_STATUS_ID);
      if (!response.success) {
        showSAlert('Не удалось изменить статус предложения', 'error');
        return;
      }

      setSelectedChat((prev) =>
        prev
          ? {
              ...prev,
              proposal: {
                ...prev.proposal,
                statusId: CONTRACT_STATUS_ID,
              },
            }
          : prev,
      );
      setThreads((prev) =>
        prev.map((thread) =>
          Number(thread.id) === Number(selectedChat.id)
            ? {
                ...thread,
                proposal: {
                  ...thread.proposal,
                  statusId: CONTRACT_STATUS_ID,
                },
              }
            : thread,
        ),
      );
      showSAlert('Статус предложения изменен на "Контракт"', 'success');
    } catch {
      showSAlert('Ошибка при смене статуса предложения', 'error');
    } finally {
      setIsUpdatingContract(false);
    }
  }, [isUpdatingContract, selectedChat]);

  useEffect(() => {
    void getData();
  }, []);

  useEffect(() => {
    const socket = getChatSocket();
    const onUnread = (data: ChatUnreadPayload) => {
      const next: Record<number, number> = {};
      for (const row of data.byThread) {
        next[row.threadId] = row.count;
      }
      setThreadUnreadCounts(next);
    };
    socket.on('chat:unread_total', onUnread);
    return () => {
      socket.off('chat:unread_total', onUnread);
    };
  }, []);

  useEffect(() => {
    const socket = getChatSocket();
    const onNewMessage = (payload: NewMessagePayload) => {
      if (!selectedChat || Number(payload.threadId) !== Number(selectedChat.id)) {
        return;
      }
      setMessages((prev) => {
        if (prev.some((m) => m.id === payload.message.id)) {
          return prev;
        }
        return [...prev, payload.message];
      });
      setTimeout(scrollToBottom, 60);
    };
    socket.on('chat:new_message', onNewMessage);
    return () => {
      socket.off('chat:new_message', onNewMessage);
    };
  }, [scrollToBottom, selectedChat]);

  useEffect(() => {
    const socket = getChatSocket();
    const onMessagesRead = (payload: { threadId: number }) => {
      if (!selectedChat || Number(payload.threadId) !== Number(selectedChat.id)) {
        return;
      }
      setMessages((prev) =>
        prev.map((m) => (m.isOutgoing ? { ...m, isRead: true } : m)),
      );
    };
    socket.on('chat:messages_read', onMessagesRead);
    return () => {
      socket.off('chat:messages_read', onMessagesRead);
    };
  }, [selectedChat]);

  return {
    handleSelectChat,
    selectedChat,
    nameRecipient,
    currentMessages:[],
    messagesEndRef,
    inputValue,
    setInputValue,
    handleKeyDown,
    handleSend,
    handleInputFocus,
    handlePickAttachment,
    pendingAttachmentName: pendingAttachment?.name ?? null,
    threads,
    messages,
    threadUnreadCounts,
    isContractStatus:
      Number(selectedChat?.proposal?.statusId) === CONTRACT_STATUS_ID,
    isUpdatingContract,
    handleCreateContract,
  };
};
