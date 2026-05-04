import { apiService } from '@/shared/api';
import type { User } from '@/entities/users/types';
import { AUTH_ENDPOINTS } from './endpoints';
import { ApiResponse } from '@/shared/types';

export type LoginRequest = {
  login: string;
  password: string;
};

export type RegisterRequest = {
  photo: File;
  firstName: string;
  lastName: string;
  patronimic: string;
  email: string;
  login: string;
  password: string;
  phone: string;
  role?: string[];
  isActive?: boolean;
  isDeleted?: boolean;
  isBlocked?: boolean;
};

export type AuthResponse = {
  accessToken: string;
  user: User;
};

export const authApi = {
  login(payload: LoginRequest): Promise<ApiResponse<AuthResponse>> {
    return apiService.post<AuthResponse>(AUTH_ENDPOINTS.login, payload);
  },
  register(payload: RegisterRequest) {
    return apiService.post<AuthResponse>(AUTH_ENDPOINTS.register, payload, true);
  },
  logout(): Promise<ApiResponse<void>> {
    return apiService.post<void>(AUTH_ENDPOINTS.logout, {});
  },
};
