/**
 * Origin бэкенда для Socket.IO (порт 3001 и т.д.), не Vite.
 *
 * REST ходит на `VITE_API_URL` вида `http://localhost:5213/api` (прокси Vite → 3001),
 * а сокет без отдельного `proxy` в Vite **не** может подключаться к 5213 — только к Nest.
 */
export function getSocketBaseUrl(): string {
  const env = import.meta.env as ImportMetaEnv & { VITE_WS_URL?: string };
  const wsOverride = env.VITE_WS_URL;
  if (wsOverride?.trim()) {
    return wsOverride.replace(/\/$/, '');
  }

  const api = import.meta.env.VITE_API_URL || '/api';
  if (api.startsWith('http')) {
    const base = typeof window !== 'undefined' ? window.location.origin : 'http://localhost';
    const u = new URL(api, base);
    const looksLikeViteApiProxy =
      import.meta.env.DEV &&
      u.pathname.startsWith('/api') &&
      (u.origin === (typeof window !== 'undefined' ? window.location.origin : u.origin) ||
        u.port === '5213');
    if (looksLikeViteApiProxy) {
      return 'http://localhost:3001';
    }
    return u.origin;
  }
  if (import.meta.env.DEV) {
    return 'http://localhost:3001';
  }
  if (typeof window !== 'undefined') {
    return window.location.origin;
  }
  return 'http://localhost:3001';
}
