import { ApiResponse } from '../types';
import axios, { AxiosError, AxiosInstance, AxiosRequestConfig } from 'axios';
import { showSAlert } from '@/widgets/SAlert/model/sAlertService';
import { TRowTable } from '@/widgets/TableConstructor/types/table.type';
import { ROUTES } from '@/shared/config';
import { persistor, store } from '@/shared/store';
import { clearUser } from '@/entities/users';

const ACCESS_TOKEN_KEY = 'accessToken';
const REFRESH_ENDPOINT = '/auth/refresh';
type QueryValue = string | number | boolean | null | undefined;
type QueryParams = Record<string, QueryValue | QueryValue[]>;
/**
 * Базовый класс для работы с API
 */
class ApiService {
  private api: AxiosInstance;
  private isHandlingUnauthorized = false;
  private accessToken: string | null = null;
  private refreshPromise: Promise<string | null> | null = null;

  constructor(baseURL: string = import.meta.env.VITE_API_URL || '/api') {
    this.api = axios.create({
      baseURL,
      withCredentials: true,
    });
    this.accessToken = localStorage.getItem(ACCESS_TOKEN_KEY);
  }

  private async handleUnauthorized(message: string) {
    if (this.isHandlingUnauthorized) {
      return;
    }

    this.isHandlingUnauthorized = true;

    try {
      showSAlert(message, 'error');
      this.clearAccessToken();
      store.dispatch(clearUser());
      await persistor.purge();

      if (window.location.pathname !== ROUTES.HOME) {
        window.location.replace(ROUTES.HOME);
      }
    } finally {
      this.isHandlingUnauthorized = false;
    }
  }

  private setAccessToken(token: string | null) {
    this.accessToken = token;
    if (!token) {
      localStorage.removeItem(ACCESS_TOKEN_KEY);
      return;
    }

    localStorage.setItem(ACCESS_TOKEN_KEY, token);
  }

  private clearAccessToken() {
    this.setAccessToken(null);
  }

  /**
   * Тот же access, что у axios (в т.ч. сразу после /auth/refresh по цепочке 401),
   * не только снимок `localStorage` (он может устаревать, пока REST не сделал refresh).
   */
  getAccessTokenSnapshot(): string {
    if (!this.accessToken) {
      this.accessToken = localStorage.getItem(ACCESS_TOKEN_KEY);
    }
    return this.accessToken ?? '';
  }

  private updateAccessTokenFromResponse(data: unknown) {
    const payload = data as { data?: { accessToken?: unknown }; accessToken?: unknown };
    const tokenCandidate = payload?.data?.accessToken ?? payload?.accessToken;
    if (typeof tokenCandidate === 'string' && tokenCandidate.trim()) {
      this.setAccessToken(tokenCandidate);
    }
  }

  private async refreshAccessToken(): Promise<string | null> {
    if (this.refreshPromise) {
      return this.refreshPromise;
    }

    this.refreshPromise = this.api
      .post<ApiResponse<{ accessToken: string }>>(REFRESH_ENDPOINT, {})
      .then(response => {
        const payload = response.data as { data?: { accessToken?: unknown }; accessToken?: unknown };
        const nextToken = payload?.data?.accessToken ?? payload?.accessToken;
        if (typeof nextToken === 'string' && nextToken.trim()) {
          this.setAccessToken(nextToken);
          return nextToken;
        }

        this.clearAccessToken();
        return null;
      })
      .catch(() => {
        this.clearAccessToken();
        return null;
      })
      .finally(() => {
        this.refreshPromise = null;
      });

    return this.refreshPromise;
  }

  private async request<T>(
    endpoint: string,
    options: AxiosRequestConfig = {}
  ): Promise<ApiResponse<T>> {
    const requestConfig: AxiosRequestConfig = {
      url: endpoint,
      ...options,
      headers: {
        ...(options.headers ?? {}),
      },
    };

    if (this.accessToken && !requestConfig.headers?.Authorization) {
      requestConfig.headers = {
        ...requestConfig.headers,
        Authorization: `Bearer ${this.accessToken}`,
      };
    }

    try {
      const response = await this.api.request<ApiResponse<T>>(requestConfig);
      this.updateAccessTokenFromResponse(response.data);
      if (endpoint === '/auth/logout') {
        this.clearAccessToken();
      }

      return response.data;
    } catch (error) {
      const axiosError = error as AxiosError<{ message?: string }>;
      const statusCode = axiosError.response?.status;

      if (statusCode === 401) {
        const unauthorizedMessage =
          axiosError.response?.data?.message || 'Сессия истекла. Войдите снова.';

        if (endpoint !== REFRESH_ENDPOINT) {
          const refreshedToken = await this.refreshAccessToken();
          if (refreshedToken) {
            try {
              const retryResponse = await this.api.request<ApiResponse<T>>({
                ...requestConfig,
                headers: {
                  ...(requestConfig.headers ?? {}),
                  Authorization: `Bearer ${refreshedToken}`,
                },
              });
              this.updateAccessTokenFromResponse(retryResponse.data);
              if (endpoint === '/auth/logout') {
                this.clearAccessToken();
              }
              return retryResponse.data;
            } catch (retryError) {
              const retryAxiosError = retryError as AxiosError<{ message?: string }>;
              const retryMessage =
                retryAxiosError.response?.data?.message || unauthorizedMessage;
              await this.handleUnauthorized(retryMessage);
              throw new Error(retryMessage);
            }
          }
        }

        await this.handleUnauthorized(unauthorizedMessage);

        throw new Error(unauthorizedMessage);
      }

      const message =
        axiosError.response?.data?.message ||
        axiosError.message ||
        'Ошибка запроса';
      showSAlert(message, 'error');
      throw new Error(message);
    }
  }

  async get<T>(endpoint: string): Promise<ApiResponse<T>> {
    return this.request<T>(endpoint, { method: 'GET' });
  }

  async getWithParams<T>(
    endpoint: string,
    params: QueryParams = {}
  ): Promise<ApiResponse<T>> {
    const filteredParams = Object.fromEntries(
      Object.entries(params).filter(([, value]) => {
        if (Array.isArray(value)) {
          return value.length > 0;
        }
        return value !== undefined && value !== null && value !== '';
      })
    );

    return this.request<T>(endpoint, {
      method: 'GET',
      params: filteredParams,
    });
  }

  async post<T>(
    endpoint: string,
    data: TRowTable,
    formData: boolean = false
  ): Promise<ApiResponse<T>> {
    return this.request<T>(endpoint, {
      method: 'POST',
      data: this.prepareData(data, formData),
      headers: formData ? {} : { 'Content-Type': 'application/json' },
    });
  }

  async put<T>(
    endpoint: string,
    data: TRowTable,
    formData: boolean = false
  ): Promise<ApiResponse<T>> {
    return this.request<T>(endpoint, {
      method: 'PUT',
      data: this.prepareData(data, formData),
      headers: formData ? {} : { 'Content-Type': 'application/json' },
    });
  }

  async delete<T>(endpoint: string): Promise<ApiResponse<T>> {
    return this.request<T>(endpoint, { method: 'DELETE' });
  }
  private prepareData(
    data: TRowTable,
    isFormData: boolean
  ): Record<string, any> | FormData {

    if (!isFormData) return this.clearData(data);
  
    const formData = new FormData();
    for (const [key, value] of Object.entries(this.clearData(data))) {
      if (value instanceof Blob) {
        const filename = value instanceof File ? value.name : 'upload';
        formData.append(key, value, filename);
      } else {
        formData.append(key, String(value));
      }
    }
    return formData;
  }
  private clearData(data: TRowTable) {
    return Object.fromEntries(Object.entries(data).filter(([_, value]) => value !== null && value !== undefined));
  }
}

export const apiService = new ApiService();

/**
 * Прямо перед `getChatSocket()`: двигает цепочку 401 → refresh, как и обычные запросы,
 * иначе в сокет уйдёт просроченный access из `localStorage`.
 */
export async function ensureSessionForSocketConnection(): Promise<void> {
  await apiService.get<unknown>('/auth/profile');
}
