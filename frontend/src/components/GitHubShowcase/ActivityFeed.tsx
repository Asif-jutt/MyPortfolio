import React from 'react';
import { GitCommit, GitBranch, FolderGit2, Clock } from 'lucide-react';
import { GitHubPushEvent } from '@/types/github';

interface ActivityFeedProps {
  events: GitHubPushEvent[];
}

function getRelativeTime(dateString: string): string {
  const date = new Date(dateString);
  const now = new Date();
  const seconds = Math.floor((now.getTime() - date.getTime()) / 1000);

  if (seconds < 60) return 'just now';
  const minutes = Math.floor(seconds / 60);
  if (minutes < 60) return `${minutes}m ago`;
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours}h ago`;
  const days = Math.floor(hours / 24);
  if (days < 30) return `${days}d ago`;
  const months = Math.floor(days / 30);
  if (months < 12) return `${months}mo ago`;
  const years = Math.floor(months / 12);
  return `${years}y ago`;
}

export const ActivityFeed: React.FC<ActivityFeedProps> = ({ events }) => {
  if (!events || events.length === 0) {
    return (
      <div className="glass-2 rounded-xl p-6 text-center border border-border-subtle">
        <GitCommit className="w-8 h-8 text-text-muted mx-auto mb-2 opacity-50" />
        <p className="text-sm text-text-muted">No recent push activity found.</p>
      </div>
    );
  }

  return (
    <div className="glass-2 rounded-xl p-5 border border-border-subtle space-y-4">
      <div className="flex items-center justify-between border-b border-border-subtle pb-3">
        <div className="flex items-center gap-2">
          <GitCommit className="w-5 h-5 text-accent-cyan" />
          <h3 className="font-semibold text-lg text-text-primary">Recent Commit Stream</h3>
        </div>
        <span className="text-xs text-accent-cyan font-mono px-2 py-0.5 rounded bg-accent-cyan/10 border border-accent-cyan/20">
          Live GitHub Feed
        </span>
      </div>

      <div className="relative pl-4 space-y-6 before:absolute before:left-2 before:top-2 before:bottom-2 before:w-0.5 before:bg-border-subtle">
        {events.map((event) => {
          const branch = event.payload.ref
            ? event.payload.ref.replace('refs/heads/', '')
            : 'main';
          const repoShortName = event.repo.name.replace(/^Asif-jutt\//i, '');
          const relativeTime = getRelativeTime(event.created_at);
          const repoUrl = `https://github.com/${event.repo.name}`;

          // Extract commits if present
          const commits = event.payload.commits && event.payload.commits.length > 0
            ? event.payload.commits
            : [];

          return (
            <div key={event.id} className="relative group">
              {/* Timeline Dot */}
              <div className="absolute -left-4 top-1.5 w-2.5 h-2.5 rounded-full bg-accent-cyan border-2 border-bg-primary group-hover:scale-125 transition-transform" />

              <div className="space-y-1.5">
                {/* Event header: Repo + Branch + Relative Time */}
                <div className="flex items-center justify-between flex-wrap gap-1 text-xs">
                  <div className="flex items-center gap-1.5 text-text-primary font-medium">
                    <FolderGit2 className="w-3.5 h-3.5 text-text-muted" />
                    <a
                      href={repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:text-accent-cyan transition-colors font-semibold"
                    >
                      {repoShortName}
                    </a>
                    <span className="inline-flex items-center gap-1 text-[11px] px-1.5 py-0.5 rounded bg-bg-tertiary text-text-secondary font-mono">
                      <GitBranch className="w-3 h-3 text-accent-cyan" />
                      {branch}
                    </span>
                  </div>
                  <div className="flex items-center gap-1 text-text-muted text-[11px] font-mono">
                    <Clock className="w-3 h-3" />
                    <span>{relativeTime}</span>
                  </div>
                </div>

                {/* Commits List / Message */}
                <div className="bg-bg-tertiary/40 rounded-lg p-2.5 border border-border-subtle/50 text-xs text-text-secondary space-y-1">
                  {commits.length > 0 ? (
                    commits.map((commit, idx) => (
                      <div key={commit.sha || idx} className="flex items-start gap-2">
                        <span className="text-accent-cyan font-mono text-[10px] pt-0.5 shrink-0">
                          {(commit.sha || 'commit').substring(0, 7)}
                        </span>
                        <p className="line-clamp-2 text-text-primary leading-tight">
                          {commit.message || 'Pushed updates'}
                        </p>
                      </div>
                    ))
                  ) : (
                    <div className="flex items-center gap-2 text-text-muted">
                      <span className="text-accent-cyan font-mono text-[10px]">pushed</span>
                      <p className="line-clamp-1">Updated codebase on branch <span className="font-mono text-text-secondary">{branch}</span></p>
                    </div>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
