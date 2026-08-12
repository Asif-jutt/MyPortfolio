import { useQuery } from '@tanstack/react-query';
import { skillsApi } from '@/services/skillsApi';
import type { Skill } from '@/types/api';

export function useSkills(category?: string) {
  return useQuery<Skill[]>({
    queryKey: ['skills', category],
    queryFn: () => skillsApi.getAll(category),
  });
}
