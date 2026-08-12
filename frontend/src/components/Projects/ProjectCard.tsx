import React from 'react';
import { motion } from 'framer-motion';
import type { Project } from '@/types/api';
import { Badge } from '@/components/ui/Badge';
import { Star, ExternalLink, ArrowRight } from 'lucide-react';
import { Github } from '@/components/ui/Icons';
import { cardVariants } from '@/utils/animations';

interface ProjectCardProps {
  project: Project;
  onOpenModal: (slug: string) => void;
}

export const ProjectCard: React.FC<ProjectCardProps> = ({
  project,
  onOpenModal,
}) => {
  const getCategoryBadge = (category: Project['category']) => {
    switch (category) {
      case 'full-stack':
        return <Badge variant="blue">Full-Stack</Badge>;
      case 'ai-ml':
        return <Badge variant="purple">AI / ML</Badge>;
      case 'dotnet':
        return <Badge variant="orange">.NET</Badge>;
      default:
        return <Badge variant="cyan">{category}</Badge>;
    }
  };

  return (
    <motion.div
      variants={cardVariants}
      whileHover={{ y: -6 }}
      onClick={() => onOpenModal(project.slug)}
      className="glass-2 rounded-2xl border border-border-subtle hover:border-accent-cyan/40 transition-all duration-300 flex flex-col justify-between cursor-pointer group overflow-hidden shadow-lg hover:shadow-2xl hover:shadow-accent-cyan/10"
    >
      <div>
        {/* Card Header Gradient Banner */}
        <div className="h-32 bg-gradient-to-br from-bg-tertiary via-bg-secondary to-bg-tertiary p-5 relative flex flex-col justify-between border-b border-border-subtle/50">
          <div className="flex items-center justify-between z-10">
            {getCategoryBadge(project.category)}
            {project.is_featured && (
              <div className="flex items-center gap-1 text-xs font-semibold text-accent-cyan bg-accent-cyan/10 px-2.5 py-1 rounded-full border border-accent-cyan/20">
                <Star className="w-3.5 h-3.5 fill-accent-cyan" />
                Featured
              </div>
            )}
          </div>
          <h3 className="text-xl font-bold text-text-primary group-hover:text-accent-cyan transition-colors line-clamp-1 z-10">
            {project.title}
          </h3>
        </div>

        {/* Card Content Body */}
        <div className="p-5">
          <p className="text-text-secondary text-sm leading-relaxed mb-4 line-clamp-3">
            {project.summary}
          </p>

          {/* Tech Stack Pills */}
          <div className="flex flex-wrap gap-1.5 mb-4">
            {project.tech_stack.map((tech, idx) => (
              <span
                key={idx}
                className="px-2.5 py-1 rounded-md text-xs font-mono bg-bg-tertiary text-text-muted border border-border-subtle"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Card Footer Actions */}
      <div className="px-5 py-3.5 border-t border-border-subtle/50 flex items-center justify-between text-xs font-medium text-text-muted group-hover:text-text-secondary">
        <span className="inline-flex items-center gap-1 text-accent-cyan font-semibold group-hover:translate-x-1 transition-transform">
          View Case Study <ArrowRight className="w-3.5 h-3.5" />
        </span>
        <div className="flex items-center gap-2">
          {project.github_url && (
            <a
              href={project.github_url}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => e.stopPropagation()}
              className="hover:text-accent-cyan transition-colors p-1"
              aria-label="GitHub repository"
            >
              <Github className="w-4 h-4" />
            </a>
          )}
          {project.live_url && (
            <a
              href={project.live_url}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => e.stopPropagation()}
              className="hover:text-accent-cyan transition-colors p-1"
              aria-label="Live Demo"
            >
              <ExternalLink className="w-4 h-4" />
            </a>
          )}
        </div>
      </div>
    </motion.div>
  );
};
