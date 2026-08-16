import React from 'react';
import { motion } from 'framer-motion';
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
    { label: 'AI/ML & RAG', value: 'ai-ml' },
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
            className={`relative px-5 py-2.5 rounded-xl text-sm font-semibold transition-colors duration-200 ${
              isActive
                ? 'text-slate-950 font-bold'
                : 'text-slate-300 hover:text-white hover:bg-slate-900/60 border border-slate-800/60'
            }`}
          >
            {isActive && (
              <motion.div
                layoutId="activeProjectTab"
                className="absolute inset-0 bg-gradient-to-r from-cyan-400 to-emerald-400 rounded-xl shadow-lg shadow-cyan-500/20"
                transition={{ type: 'spring', stiffness: 400, damping: 30 }}
              />
            )}
            <span className="relative z-10">{tab.label}</span>
          </button>
        );
      })}
    </div>
  );
};
