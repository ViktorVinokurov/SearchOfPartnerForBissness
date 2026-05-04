import { io, type Socket } from 'socket.io-client';
import { apiService } from '@/shared/api/api';
import { getSocketBaseUrl } from './getSocketBaseUrl';

const CHAT_PATH = '/socket.io';
const NAMESPACE = '/chat';

let socket: Socket | null = null;
let lastToken: string | null = null;

/**
 * Singleton Socket.IO к namespace `chat` с `auth: { token }` (тот же JWT, что в REST).
 * При смене токена в `localStorage` пересоздаёт соединение.
 */
export function getChatSocket(): Socket {
  const token = apiService.getAccessTokenSnapshot();
  if (socket && lastToken === token) {
    return socket;
  }
  if (socket) {
    socket.removeAllListeners();
    socket.close();
    socket = null;
  }
  lastToken = token;
  const base = getSocketBaseUrl();
  socket = io(`${base}${NAMESPACE}`, {
    path: CHAT_PATH,
    withCredentials: true,
    autoConnect: true,
    auth: { token },
  });

  if (import.meta.env.DEV) {
    socket.on('connect', () => {
      // eslint-disable-next-line no-console
      console.debug('[chat] connected');
    });
    socket.on('disconnect', (reason) => {
      // eslint-disable-next-line no-console
      console.debug('[chat] disconnected', reason);
    });
    socket.on('connect_error', (err) => {
      // eslint-disable-next-line no-console
      console.warn('[chat] connect_error', err?.message);
    });
    socket.on('chat:error', (payload: { message?: string }) => {
      if (payload?.message === 'Unauthorized') {
        // eslint-disable-next-line no-console
        console.warn(
          '[chat] Unauthorized (check access token vs REST / ensureSessionForSocketConnection)',
        );
        return;
      }
      // eslint-disable-next-line no-console
      console.warn('[chat] server error', payload);
    });
  }
  return socket;
}

export function disconnectChatSocket(): void {
  if (socket) {
    socket.removeAllListeners();
    socket.close();
    socket = null;
  }
  lastToken = null;
}
