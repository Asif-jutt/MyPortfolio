import React, { useEffect } from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence } from 'framer-motion';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { useModalStore } from '@/stores/useModalStore';
import { useProjectBySlug } from '@/hooks/useProjects';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { Skeleton } from '@/components/ui/Skeleton';
import { backdropVariants, modalVariants } from '@/utils/animations';
import { X, ExternalLink } from 'lucide-react';
import { Github } from '@/components/ui/Icons';

export const ProjectModal: React.FC = () => {
  const { isOpen, activeProjectSlug, closeModal } = useModalStore();
  const { data: project, isLoading } = useProjectBySlug(activeProjectSlug);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeModal();
    };
    if (isOpen) {
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, closeModal]);

  if (!isOpen) return null;

  return createPortal(
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 lg:p-8">
        {/* Backdrop */}
        <motion.div
          variants={backdropVariants}
          initial="hidden"
          animate="visible"
          exit="exit"
          onClick={closeModal}
          className="fixed inset-0 bg-black/80 backdrop-blur-sm"
        />

        {/* Modal Container */}
        <motion.div
          variants={modalVariants}
          initial="hidden"
          animate="visible"
          exit="exit"
          className="relative z-10 w-full max-w-3xl glass-3 rounded-2xl border border-border-subtle shadow-2xl overflow-hidden flex flex-col max-h-[85vh]"
        >
          {/* Modal Header */}
          <div className="p-6 border-b border-border-subtle flex items-start justify-between bg-bg-secondary/50">
            <div>
              {project?.category && (
                <div className="mb-2">
                  <Badge variant={project.category === 'ai-ml' ? 'purple' : project.category === 'dotnet' ? 'orange' : 'blue'}>
                    {project.category.toUpperCase()}
                  </Badge>
                </div>
              )}
              <h2 className="text-2xl sm:text-3xl font-extrabold text-text-primary">
                {isLoading ? <Skeleton className="h-8 w-64" /> : project?.title}
              </h2>
            </div>
            <button
              onClick={closeModal}
              className="p-2 rounded-lg text-text-muted hover:text-text-primary hover:bg-bg-tertiary transition-colors"
              aria-label="Close modal"
            >
              <X className="w-6 h-6" />
            </button>
          </div>

          {/* Modal Content Scroll Area */}
          <div className="p-6 overflow-y-auto space-y-6 flex-1 text-text-secondary leading-relaxed">
            {isLoading ? (
              <div className="space-y-4">
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-4 w-5/6" />
                <Skeleton className="h-4 w-4/6" />
              </div>
            ) : project ? (
              <>
                {/* Tech Stack Pills */}
                <div>
                  <h4 className="text-xs font-semibold uppercase tracking-wider text-text-muted mb-2">
                    Technologies Used
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {project.tech_stack.map((tech, idx) => (
                      <span
                        key={idx}
                        className="px-3 py-1 rounded-md text-xs font-mono bg-bg-tertiary text-accent-cyan border border-border-subtle font-medium"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Markdown Description */}
                <div className="prose prose-invert max-w-none prose-headings:text-text-primary prose-headings:font-bold prose-p:text-text-secondary prose-a:text-accent-cyan prose-code:font-mono prose-code:text-accent-cyan">
                  <ReactMarkdown remarkPlugins={[remarkGfm]}>
                    {project.description_markdown}
                  </ReactMarkdown>
                </div>
              </>
            ) : null}
          </div>

          {/* Modal Footer Links */}
          {project && (
            <div className="p-6 border-t border-border-subtle bg-bg-secondary/50 flex flex-wrap items-center justify-end gap-3">
              {project.github_url && (
                <a href={project.github_url} target="_blank" rel="noopener noreferrer">
                  <Button variant="outline" size="md" icon={<Github className="w-4 h-4" />}>
                    GitHub Repository
                  </Button>
                </a>
              )}
              {project.live_url && (
                <a href={project.live_url} target="_blank" rel="noopener noreferrer">
                  <Button variant="primary" size="md" icon={<ExternalLink className="w-4 h-4" />}>
                    Live Demo
                  </Button>
                </a>
              )}
            </div>
          )}
        </motion.div>
      </div>
    </AnimatePresence>,
    document.body
  );
};
