import { apiService } from '@/shared/api';
import { PROFILE_ENDPOINTS } from './endpoint';
import { ProfileFormValues } from '../types/profile.type';

export const updateUser = (id: number, user: ProfileFormValues) => {
  return apiService.put<ProfileFormValues>(
    `${PROFILE_ENDPOINTS.user}/${id}`,
    user,
    true
  );
};