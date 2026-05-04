// Общие типы приложения

export interface ApiResponse<T> {
  data: T;
  message?: string;
  success: boolean;
}

// Типы для роутинга
export type RootStackParamList = {
  home: undefined;
  about: undefined;
  [key: string]: unknown;
};

export type { Category } from './category.type';
export type { User, UserShared } from './user.type';
