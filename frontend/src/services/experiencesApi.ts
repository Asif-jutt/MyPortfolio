import { apiClient } from '@/lib/api';
import type { Experience } from '@/types/api';

export const experiencesApi = {
  getAll: async (): Promise<Experience[]> => {
    const { data } = await apiClient.get<Experience[]>('/experiences/');
    return data;
  },
};
