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
          title="Education & Experience"
          subtitle="Interactive timeline tracking academic credentials at UET Lahore and full-stack software project milestones."
        />

        {isLoading ? (
          <div className="space-y-6 max-w-3xl mx-auto">
            <Skeleton className="h-40 rounded-2xl" />
            <Skeleton className="h-40 rounded-2xl" />
          </div>
        ) : isError ? (
          <div className="text-center py-12 text-text-muted">
            Failed to load experience history.
          </div>
        ) : (
          <div className="relative max-w-5xl mx-auto space-y-8 md:space-y-12 before:absolute before:inset-0 before:left-5 md:before:left-1/2 before:-translate-x-px before:h-full before:w-0.5 before:bg-gradient-to-b before:from-accent-cyan before:via-accent-emerald before:to-accent-purple">
            {experiences?.map((item, idx) => (
              <TimelineItem key={item._id} item={item} isEven={idx % 2 === 0} />
            ))}
          </div>
        )}
      </motion.div>
    </section>
  );
};
