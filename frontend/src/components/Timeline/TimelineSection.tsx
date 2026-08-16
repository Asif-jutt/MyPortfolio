import React from 'react';
import { motion } from 'framer-motion';
import { useExperiences } from '@/hooks/useExperiences';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { TimelineItem } from './TimelineItem';
import { Skeleton } from '@/components/ui/Skeleton';
import { sectionVariants } from '@/utils/animations';

export const TimelineSection: React.FC = () => {
  const { data: experiences, isLoading, isError } = useExperiences();

  return (
    <section id="timeline" className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <motion.div
        variants={sectionVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-100px' }}
      >
        <SectionHeader
          title="Education & Experience Timeline"
          subtitle="Academic credentials at UET Lahore (BS CS) and milestones across Full-Stack Web, .NET Architecture, and AI Systems Engineering."
        />

        {isLoading ? (
          <div className="space-y-6 max-w-3xl mx-auto">
            <Skeleton className="h-40 rounded-2xl bg-slate-800" />
            <Skeleton className="h-40 rounded-2xl bg-slate-800" />
          </div>
        ) : isError ? (
          <div className="text-center py-12 text-slate-400">
            Failed to load timeline history.
          </div>
        ) : (
          <div className="relative max-w-5xl mx-auto space-y-8 md:space-y-12 before:absolute before:inset-0 before:left-5 md:before:left-1/2 before:-translate-x-px before:h-full before:w-1 before:bg-gradient-to-b before:from-cyan-500 before:via-emerald-500 before:to-purple-500">
            {experiences?.map((item, idx) => (
              <TimelineItem key={item._id} item={item} isEven={idx % 2 === 0} />
            ))}
          </div>
        )}
      </motion.div>
    </section>
  );
};
