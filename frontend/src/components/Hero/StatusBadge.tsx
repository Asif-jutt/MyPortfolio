import React from 'react';
import { PERSONAL_INFO } from '@/utils/constants';

export const StatusBadge: React.FC = () => {
  return (
    <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-accent-emerald/10 border border-accent-emerald/30 text-accent-emerald text-xs sm:text-sm font-medium mb-6 animate-pulse">
      <span className="relative flex h-2.5 w-2.5">
        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent-emerald opacity-75"></span>
        <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-accent-emerald"></span>
      </span>
      <span>{PERSONAL_INFO.status}</span>
    </div>
  );
};
