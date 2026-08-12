import React from 'react';
import { motion } from 'framer-motion';
import type { Experience } from '@/types/api';
import { GraduationCap, Briefcase, Code } from 'lucide-react';

interface TimelineItemProps {
  item: Experience;
  isEven: boolean;
}

export const TimelineItem: React.FC<TimelineItemProps> = ({ item, isEven }) => {
  const getIcon = (type: Experience['entry_type']) => {
    switch (type) {
      case 'education':
        return <GraduationCap className="w-5 h-5 text-accent-cyan" />;
      case 'academic':
        return <Code className="w-5 h-5 text-accent-emerald" />;
      default:
        return <Briefcase className="w-5 h-5 text-accent-purple" />;
    }
  };

  return (
    <div className={`relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group border-b md:border-b-0 border-border-subtle/40 pb-8 md:pb-0 ${isEven ? 'md:flex-row' : ''}`}>
      {/* Center Icon Dot */}
      <div className="flex items-center justify-center w-10 h-10 rounded-full glass-3 border border-accent-cyan/40 shadow-lg text-accent-cyan shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 z-10">
        {getIcon(item.entry_type)}
      </div>

      {/* Timeline Card */}
      <motion.div
        initial={{ opacity: 0, x: isEven ? 30 : -30 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="w-[calc(100%-3rem)] md:w-[calc(50%-2.5rem)] glass-2 p-6 rounded-2xl border border-border-subtle hover:border-accent-cyan/40 transition-all duration-300 shadow-xl"
      >
        <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
          <span className="text-xs font-mono font-semibold px-2.5 py-1 rounded-full bg-accent-cyan/10 text-accent-cyan border border-accent-cyan/20">
            {item.period}
          </span>
          {item.additional_info && (
            <span className="text-xs font-semibold text-accent-emerald bg-accent-emerald/10 px-2 py-0.5 rounded-md border border-accent-emerald/20">
              {item.additional_info}
            </span>
          )}
        </div>

        <h3 className="text-xl font-bold text-text-primary mb-1">
          {item.role}
        </h3>
        <h4 className="text-sm font-medium text-text-secondary mb-4">
          {item.organization}
        </h4>

        {/* Bullet point list */}
        <ul className="space-y-2 mb-4 text-xs sm:text-sm text-text-muted list-disc list-inside">
          {item.descriptions.map((desc, idx) => (
            <li key={idx} className="leading-relaxed">
              <span className="text-text-secondary">{desc}</span>
            </li>
          ))}
        </ul>

        {/* Skill tags */}
        {item.skills_used && item.skills_used.length > 0 && (
          <div className="flex flex-wrap gap-1.5 pt-2 border-t border-border-subtle/50">
            {item.skills_used.map((skill, idx) => (
              <span
                key={idx}
                className="px-2 py-0.5 rounded text-[11px] font-mono bg-bg-tertiary text-text-muted"
              >
                {skill}
              </span>
            ))}
          </div>
        )}
      </motion.div>
    </div>
  );
};
