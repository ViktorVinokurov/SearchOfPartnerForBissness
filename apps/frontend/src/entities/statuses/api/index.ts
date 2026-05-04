import { apiService } from '@/shared/api';
import { CreateStatusDto, Status, UpdateStatusDto } from '../types';

export const statusName: string = '/statuses';

export const GET_STATUSES = () => apiService.get<Status[]>(statusName);
export const CREATE_STATUS = (status: CreateStatusDto) =>
  apiService.post<Status>(statusName, status);
export const UPDATE_STATUS = (id: number, status: UpdateStatusDto) =>
  apiService.put<Status>(`${statusName}/${id}`, status);
export const DELETE_STATUS = (id: number) =>
  apiService.delete<void>(`${statusName}/${id}`);