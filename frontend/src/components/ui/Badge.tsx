import React from 'react';

interface BadgeProps {
  children: React.ReactNode;
  variant?: 'cyan' | 'emerald' | 'purple' | 'orange' | 'blue' | 'neutral';
  className?: string;
}

export const Badge: React.FC<BadgeProps> = ({
  children,
  variant = 'cyan',
  className = '',
}) => {
  const variants = {
    cyan: 'bg-accent-cyan/15 text-accent-cyan border-accent-cyan/30',
    emerald: 'bg-accent-emerald/15 text-accent-emerald border-accent-emerald/30',
    purple: 'bg-accent-purple/15 text-accent-purple border-accent-purple/30',
    orange: 'bg-accent-orange/15 text-accent-orange border-accent-orange/30',
    blue: 'bg-accent-blue/15 text-accent-blue border-accent-blue/30',
    neutral: 'bg-bg-tertiary text-text-secondary border-border-subtle',
  };

  return (
    <span
      className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${variants[variant]} ${className}`}
    >
      {children}
    </span>
  );
};
