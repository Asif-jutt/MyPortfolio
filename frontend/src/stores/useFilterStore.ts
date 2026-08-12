import { create } from 'zustand';

export type ProjectCategoryFilter = 'all' | 'full-stack' | 'ai-ml' | 'dotnet';
export type SkillCategoryFilter = 'all' | 'languages' | 'frameworks' | 'ai-ml' | 'databases' | 'tools';

interface FilterState {
  projectFilter: ProjectCategoryFilter;
  skillFilter: SkillCategoryFilter;
  setProjectFilter: (category: ProjectCategoryFilter) => void;
  setSkillFilter: (category: SkillCategoryFilter) => void;
}

export const useFilterStore = create<FilterState>((set) => ({
  projectFilter: 'all',
  skillFilter: 'all',
  setProjectFilter: (category) => set({ projectFilter: category }),
  setSkillFilter: (category) => set({ skillFilter: category }),
}));
