/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_API_URL: string;
  /** Явный URL бэка для WebSocket, если не выводить из VITE_API_URL (опционально) */
  readonly VITE_WS_URL?: string;
  // добавьте другие переменные окружения здесь
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}

