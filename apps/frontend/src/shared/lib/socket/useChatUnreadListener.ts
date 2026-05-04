import { useEffect } from 'react';
import { ensureSessionForSocketConnection } from '@/shared/api';
import { getChatSocket } from './chatClient';

const CHAT_UNREAD = 'chat:unread_total';

export type ChatUnreadByThread = {
  threadId: number;
  proposalId: number;
  count: number;
};

export type ChatUnreadPayload = {
  total: number;
  byThread: ChatUnreadByThread[];
};

/**
 * Сессия REST (refresh) → сокет → «непрочитанные»: общее число и разрез по потокам.
 * Подписка снимается при unmount / isAuth = false.
 */
export function useChatUnreadListener(
  isAuth: boolean,
  onUnread: (data: ChatUnreadPayload) => void,
) {
  useEffect(() => {
    if (!isAuth) {
      return;
    }

    const onUnreadEvent = (data: Partial<ChatUnreadPayload> & { total: number }) => {
      if (import.meta.env.DEV) {
        // eslint-disable-next-line no-console
        console.log('[chat] unread_total', data);
      }
      const payload: ChatUnreadPayload = {
        total: data.total,
        byThread: Array.isArray(data.byThread) ? data.byThread : [],
      };
      onUnread(payload);
    };

    let cancelled = false;
    void (async () => {
      try {
        await ensureSessionForSocketConnection();
      } catch {
        return;
      }
      if (cancelled) {
        return;
      }
      getChatSocket().on(CHAT_UNREAD, onUnreadEvent);
    })();

    return () => {
      cancelled = true;
      getChatSocket().off(CHAT_UNREAD, onUnreadEvent);
    };
  }, [isAuth, onUnread]);
}
