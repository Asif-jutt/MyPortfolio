import React from 'react';

interface SectionHeaderProps {
  title: string;
  subtitle?: string;
  centered?: boolean;
}

export const SectionHeader: React.FC<SectionHeaderProps> = ({
  title,
  subtitle,
  centered = true,
}) => {
  return (
    <div className={`mb-12 ${centered ? 'text-center' : ''}`}>
      <h2 className="text-3xl md:text-4xl font-extrabold text-text-primary tracking-tight">
        {title}
      </h2>
      <div className={`h-1 w-16 bg-accent-cyan mt-3 rounded-full ${centered ? 'mx-auto' : ''}`} />
      {subtitle && (
        <p className="mt-4 text-text-secondary text-base md:text-lg max-w-2xl mx-auto">
          {subtitle}
        </p>
      )}
    </div>
  );
};
