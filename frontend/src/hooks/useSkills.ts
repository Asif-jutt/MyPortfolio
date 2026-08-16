import { useQuery } from '@tanstack/react-query';
import { skillsApi } from '@/services/skillsApi';
import type { Skill } from '@/types/api';
import { MOCK_SKILLS } from '@/utils/mockData';

export function useSkills(category?: string) {
  return useQuery<Skill[]>({
    queryKey: ['skills', category],
    queryFn: async () => {
      try {
        const data = await skillsApi.getAll(category);
        if (data && data.length > 0) return data;
      } catch (err) {
        console.warn('Backend API unavailable, using fallback skills dataset:', err);
      }

      if (!category || category === 'all') return MOCK_SKILLS;
      return MOCK_SKILLS.filter((s) => s.category === category);
    },
  });
}
