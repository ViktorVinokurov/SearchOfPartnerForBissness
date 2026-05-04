import { Chat, Message } from "@/pages/messages/types";

export const MOCK_CHATS: Chat[] = [
    {
      id: 1,
      name: 'Алексей Петров',
      lastMessage: 'Добрый день! Готов обсудить сотрудничество',
      lastMessageTime: new Date(Date.now() - 1000 * 60 * 5),
      unreadCount: 2,
    },
    {
      id: 2,
      name: 'Мария Сидорова',
      lastMessage: 'Отправила документы на почту',
      lastMessageTime: new Date(Date.now() - 1000 * 60 * 60 * 2),
    },
    {
      id: 3,
      name: 'Иван Козлов',
      lastMessage: 'Когда удобно созвониться?',
      lastMessageTime: new Date(Date.now() - 1000 * 60 * 60 * 24),
      unreadCount: 1,
    },
  ];
  
 export const MOCK_MESSAGES: Record<number, Message[]> = {
    1: [
      {
        id: 1,
        chatId: 1,
        text: 'Здравствуйте! Интересует партнёрство по вашему объявлению.',
        isOutgoing: true,
        date: new Date(Date.now() - 1000 * 60 * 60 * 2),
        isRead: true,
      },
      {
        id: 2,
        chatId: 1,
        text: 'Добрый день! Расскажите, пожалуйста, подробнее.',
        isOutgoing: false,
        date: new Date(Date.now() - 1000 * 60 * 59),
      },
      {
        id: 3,
        chatId: 1,
        text: 'Мы ищем партнёра для совместного проекта в сфере IT.',
        isOutgoing: true,
        date: new Date(Date.now() - 1000 * 60 * 55),
        isRead: true,
      },
      {
        id: 4,
        chatId: 1,
        text: 'Добрый день! Готов обсудить сотрудничество',
        isOutgoing: false,
        date: new Date(Date.now() - 1000 * 60 * 5),
      },
    ],
    2: [
      {
        id: 5,
        chatId: 2,
        text: 'Когда будет готово ТЗ?',
        isOutgoing: true,
        date: new Date(Date.now() - 1000 * 60 * 60 * 3),
        isRead: true,
      },
      {
        id: 6,
        chatId: 2,
        text: 'Отправила документы на почту',
        isOutgoing: false,
        date: new Date(Date.now() - 1000 * 60 * 60 * 2),
      },
    ],
    3: [
      {
        id: 7,
        chatId: 3,
        text: 'Когда удобно созвониться?',
        isOutgoing: false,
        date: new Date(Date.now() - 1000 * 60 * 60 * 24),
      },
    ],
  };