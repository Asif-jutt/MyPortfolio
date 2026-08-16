import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useSkills } from '@/hooks/useSkills';
import { useFilterStore } from '@/stores/useFilterStore';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { CategoryTabs } from './CategoryTabs';
import { SkillCard } from './SkillCard';
import { Skeleton } from '@/components/ui/Skeleton';
import { sectionVariants, staggerContainer } from '@/utils/animations';
import { Code2, Server, Brain, Database } from 'lucide-react';
import type { Skill } from '@/types/api';

export const SkillsSection: React.FC = () => {
  const { skillFilter, setSkillFilter } = useFilterStore();
  const { data: skills, isLoading, isError } = useSkills(skillFilter);

  // Group skills into the 4 target categories requested in Directive 3
  const categoryGroups = [
    {
      id: 'languages',
      title: 'Languages',
      icon: <Code2 className="w-5 h-5 text-cyan-400" />,
      skills: skills?.filter((s) => s.category === 'languages') || [],
    },
    {
      id: 'frameworks',
      title: 'Frameworks & Web',
      icon: <Server className="w-5 h-5 text-emerald-400" />,
      skills: skills?.filter((s) => s.category === 'frameworks') || [],
    },
    {
      id: 'ai-ml',
      title: 'AI & Data Engineering',
      icon: <Brain className="w-5 h-5 text-purple-400" />,
      skills: skills?.filter((s) => s.category === 'ai-ml') || [],
    },
    {
      id: 'databases-tools',
      title: 'Databases & Tooling',
      icon: <Database className="w-5 h-5 text-teal-400" />,
      skills: skills?.filter((s) => s.category === 'databases' || s.category === 'tools') || [],
    },
  ];

  return (
    <section id="skills" className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <motion.div
        variants={sectionVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-100px' }}
      >
        <SectionHeader
          title="Dynamic Skill Matrix"
          subtitle="Engineered technical expertise structured across core languages, web frameworks, AI/RAG data pipelines, and production databases."
        />

        <CategoryTabs
          activeCategory={skillFilter}
          onSelectCategory={setSkillFilter}
        />

        {isLoading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {Array.from({ length: 8 }).map((_, idx) => (
              <Skeleton key={idx} className="h-24 rounded-xl bg-slate-800" />
            ))}
          </div>
        ) : isError ? (
          <div className="text-center py-12 text-slate-400">
            Failed to load skills matrix.
          </div>
        ) : (
          <AnimatePresence mode="wait">
            <motion.div
              key={skillFilter}
              variants={staggerContainer}
              initial="hidden"
              animate="visible"
              className="space-y-10"
            >
              {skillFilter !== 'all' ? (
                // Filtered view
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                  {skills?.map((skill: Skill) => (
                    <SkillCard key={skill._id} skill={skill} />
                  ))}
                </div>
              ) : (
                // Structured 4 Grid Group View
                categoryGroups.map((group) => (
                  <div key={group.id} className="space-y-4">
                    <div className="flex items-center gap-2.5 border-b border-slate-800/80 pb-3">
                      <div className="p-2 rounded-lg bg-slate-900 border border-slate-800">
                        {group.icon}
                      </div>
                      <h3 className="text-lg font-extrabold text-slate-100 tracking-tight">
                        {group.title}
                      </h3>
                      <span className="ml-auto text-xs font-mono text-slate-500 font-medium">
                        {group.skills.length} Technologies
                      </span>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                      {group.skills.map((skill) => (
                        <SkillCard key={skill._id} skill={skill} />
                      ))}
                    </div>
                  </div>
                ))
              )}
            </motion.div>
          </AnimatePresence>
        )}
      </motion.div>
    </section>
  );
};
