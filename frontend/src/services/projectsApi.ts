import { apiClient } from '@/lib/api';
import type { Project } from '@/types/api';

export const projectsApi = {
  getAll: async (category?: string): Promise<Project[]> => {
    const params = category && category !== 'all' ? { category } : {};
    const { data } = await apiClient.get<Project[]>('/projects/', { params });
    return data;
  },

  getBySlug: async (slug: string): Promise<Project> => {
    const { data } = await apiClient.get<Project>(`/projects/${slug}/`);
    return data;
  },
};
