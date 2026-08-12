import { apiClient } from '@/lib/api';
import type { AuthTokens } from '@/types/api';

export const authApi = {
  login: async (username: string, password: string): Promise<AuthTokens> => {
    const { data } = await apiClient.post<AuthTokens>('/auth/login/', { username, password });
    localStorage.setItem('access_token', data.access);
    localStorage.setItem('refresh_token', data.refresh);
    return data;
  },

  refresh: async (refreshToken: string): Promise<{ access: string }> => {
    const { data } = await apiClient.post<{ access: string }>('/auth/refresh/', {
      refresh: refreshToken,
    });
    localStorage.setItem('access_token', data.access);
    return data;
  },

  logout: (): void => {
    localStorage.removeItem('access_token');
    localStorage.removeItem('refresh_token');
  },
};
