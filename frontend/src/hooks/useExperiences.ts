import { useQuery } from '@tanstack/react-query';
import { experiencesApi } from '@/services/experiencesApi';
import type { Experience } from '@/types/api';
import { MOCK_EXPERIENCES } from '@/utils/mockData';

export function useExperiences() {
  return useQuery<Experience[]>({
    queryKey: ['experiences'],
    queryFn: async () => {
      try {
        const data = await experiencesApi.getAll();
        if (data && data.length > 0) return data;
      } catch (err) {
        console.warn('Backend API unavailable, using fallback experience dataset:', err);
      }
      return MOCK_EXPERIENCES;
    },
  });
}
