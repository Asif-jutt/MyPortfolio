import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useProjects } from '@/hooks/useProjects';
import { useFilterStore } from '@/stores/useFilterStore';
import { useModalStore } from '@/stores/useModalStore';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { FilterTabs } from './FilterTabs';
import { ProjectCard } from './ProjectCard';
import { Skeleton } from '@/components/ui/Skeleton';
import { sectionVariants, projectStaggerContainer } from '@/utils/animations';

export const ProjectsSection: React.FC = () => {
  const { projectFilter, setProjectFilter } = useFilterStore();
  const { openModal } = useModalStore();
  const { data: projects, isLoading, isError } = useProjects(projectFilter);

  return (
    <section id="projects" className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <motion.div
        variants={sectionVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-100px' }}
      >
        <SectionHeader
          title="Featured Projects"
          subtitle="A showcase of production platforms spanning Full-Stack Web Development, .NET Architecture, Machine Learning, and AI/RAG Systems."
        />

        <FilterTabs
          activeCategory={projectFilter}
          onSelectCategory={setProjectFilter}
        />

        {isLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {Array.from({ length: 4 }).map((_, idx) => (
              <Skeleton key={idx} className="h-80 rounded-2xl" />
            ))}
          </div>
        ) : isError ? (
          <div className="text-center py-12 text-text-muted">
            Failed to load projects. Please ensure backend is running.
          </div>
        ) : (
          <AnimatePresence mode="wait">
            <motion.div
              key={projectFilter}
              variants={projectStaggerContainer}
              initial="hidden"
              animate="visible"
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
            >
              {projects?.map((project) => (
                <ProjectCard
                  key={project._id}
                  project={project}
                  onOpenModal={openModal}
                />
              ))}
            </motion.div>
          </AnimatePresence>
        )}
      </motion.div>
    </section>
  );
};
