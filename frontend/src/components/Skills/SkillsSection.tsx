import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useSkills } from '@/hooks/useSkills';
import { useFilterStore } from '@/stores/useFilterStore';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { CategoryTabs } from './CategoryTabs';
import { SkillCard } from './SkillCard';
import { Skeleton } from '@/components/ui/Skeleton';
import { sectionVariants, staggerContainer } from '@/utils/animations';

export const SkillsSection: React.FC = () => {
  const { skillFilter, setSkillFilter } = useFilterStore();
  const { data: skills, isLoading, isError } = useSkills(skillFilter);

  return (
    <section id="skills" className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <motion.div
        variants={sectionVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-100px' }}
      >
        <SectionHeader
          title="Skills & Technologies"
          subtitle="Comprehensive technical stack categorized across languages, frameworks, AI/ML systems, databases, and tooling."
        />

        <CategoryTabs
          activeCategory={skillFilter}
          onSelectCategory={setSkillFilter}
        />

        {isLoading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {Array.from({ length: 8 }).map((_, idx) => (
              <Skeleton key={idx} className="h-24 rounded-xl" />
            ))}
          </div>
        ) : isError ? (
          <div className="text-center py-12 text-text-muted">
            Failed to load skills. Please ensure backend is running.
          </div>
        ) : (
          <AnimatePresence mode="wait">
            <motion.div
              key={skillFilter}
              variants={staggerContainer}
              initial="hidden"
              animate="visible"
              className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4"
            >
              {skills?.map((skill) => (
                <SkillCard key={skill._id} skill={skill} />
              ))}
            </motion.div>
          </AnimatePresence>
        )}
      </motion.div>
    </section>
  );
};
