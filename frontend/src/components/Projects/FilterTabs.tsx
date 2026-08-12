import React from 'react';
import type { ProjectCategoryFilter } from '@/stores/useFilterStore';

interface FilterTabsProps {
  activeCategory: ProjectCategoryFilter;
  onSelectCategory: (category: ProjectCategoryFilter) => void;
}

export const FilterTabs: React.FC<FilterTabsProps> = ({
  activeCategory,
  onSelectCategory,
}) => {
  const tabs: { label: string; value: ProjectCategoryFilter }[] = [
    { label: 'All Projects', value: 'all' },
    { label: 'Full-Stack', value: 'full-stack' },
    { label: 'AI / ML', value: 'ai-ml' },
    { label: '.NET', value: 'dotnet' },
  ];

  return (
    <div className="flex items-center justify-center gap-2 flex-wrap mb-10">
      {tabs.map((tab) => {
        const isActive = activeCategory === tab.value;
        return (
          <button
            key={tab.value}
            onClick={() => onSelectCategory(tab.value)}
            className={`px-5 py-2.5 rounded-lg text-sm font-medium transition-all duration-200 ${
              isActive
                ? 'bg-accent-cyan text-bg-primary font-semibold shadow-md shadow-accent-cyan/20'
                : 'bg-bg-tertiary/60 text-text-secondary hover:text-text-primary hover:bg-bg-tertiary border border-transparent'
            }`}
          >
            {tab.label}
          </button>
        );
      })}
    </div>
  );
};
