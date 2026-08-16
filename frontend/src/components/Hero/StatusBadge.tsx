import React from 'react';
import { PERSONAL_INFO } from '@/utils/constants';

export const StatusBadge: React.FC = () => {
  return (
    <div className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-slate-900/80 border border-emerald-500/30 text-emerald-400 text-xs sm:text-sm font-semibold shadow-lg shadow-emerald-950/20 backdrop-blur-md transition-all duration-300 hover:border-emerald-400/50 hover:bg-slate-900">
      <span className="relative flex h-2.5 w-2.5">
        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
        <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
      </span>
      <span className="tracking-wide">{PERSONAL_INFO.status}</span>
    </div>
  );
};
