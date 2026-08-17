import React from 'react';
import { Star, ExternalLink, FolderGit2, Globe } from 'lucide-react';
import { GitHubRepo } from '@/types/github';

interface RepoCardProps {
  repo: GitHubRepo;
}

const LANGUAGE_COLORS: Record<string, string> = {
  TypeScript: 'bg-blue-500/20 text-blue-400 border-blue-500/30',
  JavaScript: 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30',
  Python: 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30',
  HTML: 'bg-orange-500/20 text-orange-400 border-orange-500/30',
  CSS: 'bg-purple-500/20 text-purple-400 border-purple-500/30',
  'C#': 'bg-indigo-500/20 text-indigo-400 border-indigo-500/30',
  Go: 'bg-cyan-500/20 text-cyan-400 border-cyan-500/30',
  C: 'bg-slate-500/20 text-slate-300 border-slate-500/30',
  'C++': 'bg-pink-500/20 text-pink-400 border-pink-500/30',
};

export const RepoCard: React.FC<RepoCardProps> = ({ repo }) => {
  const langColorClass = repo.language && LANGUAGE_COLORS[repo.language]
    ? LANGUAGE_COLORS[repo.language]
    : 'bg-accent-cyan/15 text-accent-cyan border-accent-cyan/30';

  return (
    <div className="glass-2 rounded-xl p-5 border border-border-subtle hover:border-accent-cyan/50 transition-all duration-300 flex flex-col justify-between group hover:-translate-y-1 hover:shadow-xl hover:shadow-accent-cyan/5">
      <div>
        {/* Top bar with icon & stars */}
        <div className="flex items-center justify-between gap-2 mb-3">
          <div className="flex items-center gap-2 min-w-0">
            <FolderGit2 className="w-5 h-5 text-accent-cyan shrink-0 group-hover:scale-110 transition-transform duration-200" />
            <h3 className="font-semibold text-lg text-text-primary truncate group-hover:text-accent-cyan transition-colors">
              {repo.name}
            </h3>
          </div>
          <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-bg-tertiary/60 border border-border-subtle text-xs text-text-secondary shrink-0 font-mono">
            <Star className="w-3.5 h-3.5 text-amber-400 fill-amber-400/20" />
            <span>{repo.stargazers_count}</span>
          </div>
        </div>

        {/* Repo Description */}
        <p className="text-sm text-text-secondary line-clamp-2 mb-4 leading-relaxed">
          {repo.description || 'No description provided for this repository.'}
        </p>
      </div>

      <div>
        {/* Language & Tags */}
        <div className="flex items-center gap-2 flex-wrap mb-4">
          {repo.language && (
            <span className={`text-xs px-2.5 py-0.5 rounded-full border font-mono font-medium ${langColorClass}`}>
              {repo.language}
            </span>
          )}
          {repo.topics && repo.topics.length > 0 && repo.topics.slice(0, 2).map((topic) => (
            <span
              key={topic}
              className="text-xs px-2 py-0.5 rounded-full bg-bg-tertiary text-text-muted border border-border-subtle"
            >
              #{topic}
            </span>
          ))}
        </div>

        {/* Links */}
        <div className="flex items-center justify-between pt-3 border-t border-border-subtle/60 text-xs">
          <a
            href={repo.html_url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 font-medium text-text-secondary hover:text-accent-cyan transition-colors"
          >
            <span>GitHub</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>

          {repo.homepage && repo.homepage.trim() !== '' && (
            <a
              href={repo.homepage.startsWith('http') ? repo.homepage : `https://${repo.homepage}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 font-medium text-accent-cyan hover:text-accent-cyan-hover transition-colors"
            >
              <Globe className="w-3.5 h-3.5" />
              <span>Live Site</span>
            </a>
          )}
        </div>
      </div>
    </div>
  );
};
