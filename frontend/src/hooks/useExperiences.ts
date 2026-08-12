import { useQuery } from '@tanstack/react-query';
import { experiencesApi } from '@/services/experiencesApi';
import type { Experience } from '@/types/api';

export function useExperiences() {
  return useQuery<Experience[]>({
    queryKey: ['experiences'],
    queryFn: () => experiencesApi.getAll(),
  });
}
