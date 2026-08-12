import { apiClient } from '@/lib/api';
import type { Skill } from '@/types/api';

export const skillsApi = {
  getAll: async (category?: string): Promise<Skill[]> => {
    const params = category && category !== 'all' ? { category } : {};
    const { data } = await apiClient.get<Skill[]>('/skills/', { params });
    return data;
  },
};
