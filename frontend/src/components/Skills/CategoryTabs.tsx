import React from 'react';
import type { SkillCategoryFilter } from '@/stores/useFilterStore';

interface CategoryTabsProps {
  activeCategory: SkillCategoryFilter;
  onSelectCategory: (category: SkillCategoryFilter) => void;
}

export const CategoryTabs: React.FC<CategoryTabsProps> = ({
  activeCategory,
  onSelectCategory,
}) => {
  const tabs: { label: string; value: SkillCategoryFilter }[] = [
    { label: 'All Skills', value: 'all' },
    { label: 'Languages', value: 'languages' },
    { label: 'Frameworks', value: 'frameworks' },
    { label: 'AI/ML & RAG', value: 'ai-ml' },
    { label: 'Databases', value: 'databases' },
    { label: 'Tools', value: 'tools' },
  ];

  return (
    <div className="flex items-center justify-center gap-2 flex-wrap mb-10">
      {tabs.map((tab) => {
        const isActive = activeCategory === tab.value;
        return (
          <button
            key={tab.value}
            onClick={() => onSelectCategory(tab.value)}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
              isActive
                ? 'bg-accent-cyan/15 text-accent-cyan border border-accent-cyan/40 font-semibold shadow-sm'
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
