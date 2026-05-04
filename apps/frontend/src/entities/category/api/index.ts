import { apiService } from '@/shared/api';
import { Category } from '@/entities/category/types/category.type'

export const categoryName: string = '/category';

export const GET_CATEGORIES = (id?: number) => apiService.get<(Category & { id: number })[]>(`${categoryName}${id ? `/${id}` : ''}` );
export const GET_CATEGORIES_INACTIVE = (isActive: boolean) => apiService.get<(Category & { id: number })[]>(`${categoryName}?isActive=${isActive}`);
export const CREATE_CATEGORY = (category: Category) =>
  apiService.post<Category>(categoryName, category);
export const UPDATE_CATEGORY = (id: number, category: Category) =>
  apiService.put<Category>(`${categoryName}/${id}`, category);
export const DELETE_CATEGORY = (id: number) =>
  apiService.delete<void>(`${categoryName}/${id}`);