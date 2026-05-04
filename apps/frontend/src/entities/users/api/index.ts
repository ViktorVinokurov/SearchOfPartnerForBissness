import { apiService } from "@/shared/api";
import { User } from "../types";

export const userName:string = '/users';

export const GET_USER_BY_ID = (id: number) => apiService.get(`${userName}/${id}`);
export const GET_USERS = () => apiService.get(userName);
export const CREATE_USER = (user: User) => apiService.post(userName, user, true);
export const UPDATE_USER = (id: number, user: User) => apiService.put(`${userName}/${id}`, user, true);
export const DELETE_USER = (id: number) => apiService.delete(`${userName}/${id}`);