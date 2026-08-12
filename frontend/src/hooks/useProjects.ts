import { useQuery } from '@tanstack/react-query';
import { projectsApi } from '@/services/projectsApi';
import type { Project } from '@/types/api';

export function useProjects(category?: string) {
  return useQuery<Project[]>({
    queryKey: ['projects', category],
    queryFn: () => projectsApi.getAll(category),
  });
}

export function useProjectBySlug(slug: string | null) {
  return useQuery<Project>({
    queryKey: ['project', slug],
    queryFn: () => projectsApi.getBySlug(slug!),
    enabled: Boolean(slug),
  });
}
