import React from 'react';
import { motion } from 'framer-motion';
import type { Experience } from '@/types/api';
import { GraduationCap, Briefcase, Code, CheckCircle2 } from 'lucide-react';

interface TimelineItemProps {
  item: Experience;
  isEven: boolean;
}

export const TimelineItem: React.FC<TimelineItemProps> = ({ item, isEven }) => {
  const getIcon = (type: Experience['entry_type']) => {
    switch (type) {
      case 'education':
        return <GraduationCap className="w-5 h-5 text-cyan-400" />;
      case 'academic':
        return <Code className="w-5 h-5 text-emerald-400" />;
      default:
        return <Briefcase className="w-5 h-5 text-purple-400" />;
    }
  };

  return (
    <div className={`relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group border-b md:border-b-0 border-slate-800/40 pb-8 md:pb-0 ${isEven ? 'md:flex-row' : ''}`}>
      {/* Center Icon Node Dot */}
      <div className="flex items-center justify-center w-11 h-11 rounded-full bg-slate-950 border-2 border-cyan-500 shadow-lg shadow-cyan-500/20 text-cyan-400 shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 z-10 group-hover:scale-110 transition-transform duration-300">
        {getIcon(item.entry_type)}
      </div>

      {/* Timeline Card */}
      <motion.div
        initial={{ opacity: 0, x: isEven ? 35 : -35 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="w-[calc(100%-3.5rem)] md:w-[calc(50%-3rem)] bg-slate-900/70 backdrop-blur-xl p-6 rounded-2xl border border-slate-800/80 hover:border-cyan-500/40 transition-all duration-300 shadow-xl hover:shadow-cyan-500/5"
      >
        <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
          <span className="text-xs font-mono font-bold px-3 py-1 rounded-full bg-cyan-950/80 text-cyan-400 border border-cyan-500/30">
            {item.period}
          </span>
          {item.additional_info && (
            <span className="text-xs font-semibold text-emerald-400 bg-emerald-950/80 px-2.5 py-1 rounded-md border border-emerald-500/30">
              {item.additional_info}
            </span>
          )}
        </div>

        <h3 className="text-xl font-extrabold text-slate-100 mb-1">
          {item.role}
        </h3>
        <h4 className="text-sm font-semibold text-cyan-400 mb-4">
          {item.organization}
        </h4>

        {/* Bullet point list with outcome focus */}
        <ul className="space-y-2.5 mb-5 text-xs sm:text-sm text-slate-300">
          {item.descriptions.map((desc, idx) => (
            <li key={idx} className="flex items-start gap-2 leading-relaxed">
              <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
              <span>{desc}</span>
            </li>
          ))}
        </ul>

        {/* Skill tags */}
        {item.skills_used && item.skills_used.length > 0 && (
          <div className="flex flex-wrap gap-1.5 pt-3 border-t border-slate-800/80">
            {item.skills_used.map((skill, idx) => (
              <span
                key={idx}
                className="px-2.5 py-0.5 rounded-md text-[11px] font-mono bg-slate-950 text-slate-400 border border-slate-800 font-medium"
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
