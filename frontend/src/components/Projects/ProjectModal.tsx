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
import { X, ExternalLink, AlertCircle, Cpu, TrendingUp, CheckCircle2 } from 'lucide-react';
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
      document.body.style.overflow = 'hidden';
    }
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'unset';
    };
  }, [isOpen, closeModal]);

  if (!isOpen) return null;

  return createPortal(
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 lg:p-8">
        {/* Backdrop */}
        <motion.div
          variants={backdropVariants}
          initial="hidden"
          animate="visible"
          exit="exit"
          onClick={closeModal}
          className="fixed inset-0 bg-slate-950/85 backdrop-blur-md"
        />

        {/* Modal Container */}
        <motion.div
          variants={modalVariants}
          initial="hidden"
          animate="visible"
          exit="exit"
          className="relative z-10 w-full max-w-3xl bg-slate-900 border border-slate-800 rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh]"
        >
          {/* Modal Header */}
          <div className="p-4 sm:p-6 border-b border-slate-800 flex items-start justify-between bg-slate-950/60">
            <div>
              {project?.category && (
                <div className="mb-2">
                  <Badge variant={project.category === 'ai-ml' ? 'purple' : project.category === 'dotnet' ? 'orange' : 'blue'}>
                    {project.category === 'ai-ml' ? 'AI/ML & RAG' : project.category.toUpperCase()}
                  </Badge>
                </div>
              )}
              <h2 className="text-xl sm:text-3xl font-extrabold text-slate-100 leading-tight">
                {isLoading ? <Skeleton className="h-8 w-64 bg-slate-800" /> : project?.title}
              </h2>
            </div>
            <button
              onClick={closeModal}
              className="p-2 rounded-xl text-slate-400 hover:text-slate-100 hover:bg-slate-800 transition-colors shrink-0 ml-2"
              aria-label="Close modal"
            >
              <X className="w-5 h-5 sm:w-6 sm:h-6" />
            </button>
          </div>

          {/* Modal Content Scroll Area */}
          <div className="p-4 sm:p-6 overflow-y-auto space-y-5 sm:space-y-6 flex-1 text-slate-300 leading-relaxed custom-scrollbar">
            {isLoading ? (
              <div className="space-y-4">
                <Skeleton className="h-4 w-full bg-slate-800" />
                <Skeleton className="h-4 w-5/6 bg-slate-800" />
                <Skeleton className="h-4 w-4/6 bg-slate-800" />
              </div>
            ) : project ? (
              <>
                {/* Tech Stack Pills */}
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2.5">
                    Technologies & Libraries
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {project.tech_stack.map((tech, idx) => (
                      <span
                        key={idx}
                        className="px-3 py-1 rounded-lg text-xs font-mono bg-slate-950 text-cyan-400 border border-slate-800 font-semibold"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Case Study Section 1: Problem Statement */}
                {project.problem_statement && (
                  <div className="bg-slate-950/80 border border-slate-800/90 rounded-xl p-5 relative overflow-hidden">
                    <div className="flex items-center gap-2 text-cyan-400 font-bold mb-2">
                      <AlertCircle className="w-5 h-5 text-cyan-400 shrink-0" />
                      <h4 className="text-base font-bold text-slate-100">The Problem Statement</h4>
                    </div>
                    <p className="text-slate-300 text-sm leading-relaxed">
                      {project.problem_statement}
                    </p>
                  </div>
                )}

                {/* Case Study Section 2: Architecture Breakdown */}
                {project.architecture_breakdown && (
                  <div className="bg-slate-950/80 border border-slate-800/90 rounded-xl p-5 relative overflow-hidden">
                    <div className="flex items-center gap-2 text-emerald-400 font-bold mb-2">
                      <Cpu className="w-5 h-5 text-emerald-400 shrink-0" />
                      <h4 className="text-base font-bold text-slate-100">Architecture Breakdown</h4>
                    </div>
                    <p className="text-slate-300 text-sm leading-relaxed">
                      {project.architecture_breakdown}
                    </p>
                  </div>
                )}

                {/* Case Study Section 3: Key Features & Impact Metrics */}
                {project.impact_metrics && project.impact_metrics.length > 0 && (
                  <div className="bg-slate-950/80 border border-slate-800/90 rounded-xl p-5">
                    <div className="flex items-center gap-2 text-purple-400 font-bold mb-3">
                      <TrendingUp className="w-5 h-5 text-purple-400 shrink-0" />
                      <h4 className="text-base font-bold text-slate-100">Key Features & Quantifiable Impact Metrics</h4>
                    </div>
                    <ul className="space-y-2.5">
                      {project.impact_metrics.map((metric, idx) => (
                        <li key={idx} className="flex items-start gap-2.5 text-sm text-slate-300">
                          <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                          <span>{metric}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {/* Full Markdown Description */}
                <div className="pt-2 border-t border-slate-800/60 prose prose-invert max-w-none prose-headings:text-slate-100 prose-headings:font-bold prose-p:text-slate-300 prose-a:text-cyan-400 prose-code:font-mono prose-code:text-cyan-300">
                  <ReactMarkdown remarkPlugins={[remarkGfm]}>
                    {project.description_markdown}
                  </ReactMarkdown>
                </div>
              </>
            ) : null}
          </div>

          {/* Modal Footer Links */}
          {project && (
            <div className="p-5 border-t border-slate-800 bg-slate-950/80 flex flex-wrap items-center justify-end gap-3">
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
