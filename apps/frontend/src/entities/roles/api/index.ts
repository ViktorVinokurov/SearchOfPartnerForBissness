import { apiService } from '@/shared/api';
import { CreateRoleDto, Role, UpdateRoleDto } from '../types';

export const roleName: string = '/roles';

export const GET_ROLES = () => apiService.get<Role[]>(roleName);
export const CREATE_ROLE = (role: CreateRoleDto) =>
  apiService.post<Role>(roleName, role);
export const UPDATE_ROLE = (id: number, role: UpdateRoleDto) =>
  apiService.put<Role>(`${roleName}/${id}`, role);
export const DELETE_ROLE = (id: number) =>
  apiService.delete<void>(`${roleName}/${id}`);