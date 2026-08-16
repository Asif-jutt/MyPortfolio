import React from 'react';
import { motion } from 'framer-motion';
import type { Project } from '@/types/api';
import { Badge } from '@/components/ui/Badge';
import { Star, ExternalLink, ArrowRight, Code2, Server, Brain, Layers } from 'lucide-react';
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
        return <Badge variant="purple">AI/ML & RAG</Badge>;
      case 'dotnet':
        return <Badge variant="orange">.NET</Badge>;
      default:
        return <Badge variant="cyan">{category}</Badge>;
    }
  };

  const getTechIcon = (tech: string) => {
    const lower = tech.toLowerCase();
    if (lower.includes('react') || lower.includes('javascript') || lower.includes('c#')) return <Code2 className="w-3 h-3 text-cyan-400" />;
    if (lower.includes('node') || lower.includes('express') || lower.includes('sql') || lower.includes('mongo')) return <Server className="w-3 h-3 text-emerald-400" />;
    if (lower.includes('langchain') || lower.includes('rag') || lower.includes('python') || lower.includes('scikit') || lower.includes('pandas')) return <Brain className="w-3 h-3 text-purple-400" />;
    return <Layers className="w-3 h-3 text-slate-400" />;
  };

  return (
    <motion.div
      variants={cardVariants}
      whileHover={{ y: -8, scale: 1.01 }}
      transition={{ duration: 0.3, ease: 'easeOut' }}
      onClick={() => onOpenModal(project.slug)}
      className="bg-slate-900/60 backdrop-blur-xl rounded-2xl border border-slate-800/80 hover:border-cyan-500/40 transition-all duration-300 flex flex-col justify-between cursor-pointer group overflow-hidden shadow-xl hover:shadow-2xl hover:shadow-cyan-500/10"
    >
      <div>
        {/* Card Header Gradient Banner */}
        <div className="h-32 bg-gradient-to-br from-slate-900 via-slate-900/90 to-slate-800/60 p-5 relative flex flex-col justify-between border-b border-slate-800/50">
          <div className="flex items-center justify-between z-10">
            {getCategoryBadge(project.category)}
            {project.is_featured && (
              <div className="flex items-center gap-1 text-xs font-semibold text-cyan-400 bg-cyan-950/60 px-2.5 py-1 rounded-full border border-cyan-500/30 backdrop-blur-md">
                <Star className="w-3.5 h-3.5 fill-cyan-400" />
                Featured
              </div>
            )}
          </div>
          <h3 className="text-xl font-extrabold text-slate-100 group-hover:text-cyan-400 transition-colors line-clamp-1 z-10">
            {project.title}
          </h3>
        </div>

        {/* Card Content Body */}
        <div className="p-5">
          <p className="text-slate-300 text-sm leading-relaxed mb-5 line-clamp-3 font-normal">
            {project.summary}
          </p>

          {/* Tech Stack Pills */}
          <div className="flex flex-wrap gap-2 mb-2">
            {project.tech_stack.map((tech, idx) => (
              <span
                key={idx}
                className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-mono bg-slate-950/80 text-slate-300 border border-slate-800"
              >
                {getTechIcon(tech)}
                <span>{tech}</span>
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Card Footer Actions */}
      <div className="px-5 py-4 border-t border-slate-800/60 flex items-center justify-between text-xs font-semibold text-slate-400 group-hover:text-slate-200 bg-slate-950/40">
        <span className="inline-flex items-center gap-1.5 text-cyan-400 font-bold group-hover:translate-x-1.5 transition-transform duration-200">
          View Case Study <ArrowRight className="w-3.5 h-3.5" />
        </span>
        <div className="flex items-center gap-2">
          {project.github_url && (
            <a
              href={project.github_url}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => e.stopPropagation()}
              className="hover:text-cyan-400 transition-colors p-1.5 rounded-md hover:bg-slate-800/80"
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
              className="hover:text-emerald-400 transition-colors p-1.5 rounded-md hover:bg-slate-800/80"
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
