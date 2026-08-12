import React from 'react';

interface ProficiencyBarProps {
  level: 1 | 2 | 3 | 4 | 5;
}

export const ProficiencyBar: React.FC<ProficiencyBarProps> = ({ level }) => {
  const percentage = (level / 5) * 100;
  const labels = ['Beginner', 'Elementary', 'Intermediate', 'Advanced', 'Expert'];

  return (
    <div className="w-full">
      <div className="flex justify-between items-center text-xs text-text-muted mb-1 font-mono">
        <span>Proficiency</span>
        <span>{level}/5 — {labels[level - 1]}</span>
      </div>
      <div className="h-1.5 w-full bg-bg-tertiary rounded-full overflow-hidden">
        <div
          className="h-full bg-gradient-to-r from-accent-cyan to-accent-emerald rounded-full transition-all duration-500"
          style={{ width: `${percentage}%` }}
        />
      </div>
    </div>
  );
};
