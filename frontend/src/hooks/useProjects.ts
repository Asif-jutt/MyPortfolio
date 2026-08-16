import { useQuery } from '@tanstack/react-query';
import { projectsApi } from '@/services/projectsApi';
import type { Project } from '@/types/api';
import { MOCK_PROJECTS } from '@/utils/mockData';

export function useProjects(category?: string) {
  return useQuery<Project[]>({
    queryKey: ['projects', category],
    queryFn: async () => {
      try {
        const data = await projectsApi.getAll(category);
        if (data && data.length > 0) return data;
      } catch (err) {
        console.warn('Backend API unavailable, using fallback project dataset:', err);
      }
      
      if (!category || category === 'all') return MOCK_PROJECTS;
      return MOCK_PROJECTS.filter((p) => p.category === category);
    },
  });
}

export function useProjectBySlug(slug: string | null) {
  return useQuery<Project>({
    queryKey: ['project', slug],
    queryFn: async () => {
      if (!slug) throw new Error('No slug provided');
      try {
        const data = await projectsApi.getBySlug(slug);
        if (data) return data;
      } catch (err) {
        console.warn('Backend API unavailable, fetching from mock projects:', err);
      }
      const match = MOCK_PROJECTS.find((p) => p.slug === slug);
      if (match) return match;
      throw new Error('Project not found');
    },
    enabled: Boolean(slug),
  });
}
