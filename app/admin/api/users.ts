import { apiClient } from './client';

export interface User {
  id: string;
  fullName: string;
  email: string;
  role: 'super_admin' | 'editor' | 'curator' | 'viewer';
  isActive: boolean;
  createdAt: string;
  lastLogin?: string;
}

export const usersApi = {
  getAll: () => apiClient.get<User[]>('/api/users'),
  getById: (id: string) => apiClient.get<User>(`/api/users/${id}`),
  create: (data: { email: string; password: string; fullName: string; role: User['role'] }) =>
    apiClient.post<User>('/api/users', data),
  update: (id: string, data: { fullName?: string; role?: User['role']; isActive?: boolean }) =>
    apiClient.put<User>(`/api/users/${id}`, data),
  delete: (id: string) => apiClient.delete(`/api/users/${id}`),
  updatePassword: (id: string, newPassword: string) =>
    apiClient.patch(`/api/users/${id}/password`, { newPassword }),
};