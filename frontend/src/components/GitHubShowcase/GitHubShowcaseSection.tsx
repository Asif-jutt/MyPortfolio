import React, { useState, useEffect, useCallback } from 'react';
import { FolderGit2, RefreshCw, AlertCircle, Sparkles } from 'lucide-react';
import { GitHubRepo } from '@/types/github';
import { RepoCard } from './RepoCard';
import { ContributionCalendar } from './ContributionCalendar';

const GITHUB_USERNAME = 'Asif-jutt';
const REPOS_ENDPOINT = `https://api.github.com/users/${GITHUB_USERNAME}/repos?sort=updated&per_page=10`;

export const GitHubShowcaseSection: React.FC = () => {
  const [repos, setRepos] = useState<GitHubRepo[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  const fetchData = useCallback(async () => {
    setLoading(true);
    setError(null);

    try {
      const reposRes = await fetch(REPOS_ENDPOINT);

      if (!reposRes.ok) {
        throw new Error(
          `Failed to fetch GitHub data (${reposRes.status}). GitHub API rate limit may have been reached.`
        );
      }

      const rawRepos: GitHubRepo[] = await reposRes.json();

      // Filter repositories: non-forks with description OR portfolio topic
      const filteredRepos = (Array.isArray(rawRepos) ? rawRepos : []).filter((repo) => {
        if (repo.fork) return false;
        const hasDescription = Boolean(repo.description && repo.description.trim().length > 0);
        const hasPortfolioTopic = Boolean(repo.topics && repo.topics.includes('portfolio'));
        return hasDescription || hasPortfolioTopic;
      });

      setRepos(filteredRepos);
    } catch (err: unknown) {
      console.error('Error fetching GitHub showcase data:', err);
      setError(
        err instanceof Error
          ? err.message
          : 'An unexpected error occurred while fetching GitHub data.'
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  return (
    <section id="github-showcase" className="py-20 relative bg-bg-primary/50">
      {/* Decorative background glow */}
      <div className="absolute top-1/3 left-1/4 w-96 h-96 bg-accent-cyan/5 rounded-full blur-3xl pointer-events-none -z-10" />
      <div className="absolute bottom-1/3 right-1/4 w-96 h-96 bg-accent-purple/5 rounded-full blur-3xl pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-accent-cyan/10 border border-accent-cyan/20 text-accent-cyan text-xs font-mono mb-4">
            <Sparkles className="w-3.5 h-3.5" />
            <span>GitHub Activity & Showcase</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-text-primary tracking-tight mb-4">
            GitHub <span className="text-accent-cyan">Contributions</span> & Projects
          </h2>
          <p className="text-text-secondary text-base sm:text-lg">
            Explore active open-source repositories and contribution activity heatmap directly from GitHub.
          </p>
        </div>

        {/* Content State Handling */}
        {loading ? (
          /* Loading Skeleton State */
          <div className="space-y-8">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {[1, 2, 3].map((i) => (
                <div
                  key={i}
                  className="glass-1 rounded-xl p-5 border border-border-subtle h-44 flex flex-col justify-between animate-pulse"
                >
                  <div className="space-y-3">
                    <div className="h-5 bg-bg-tertiary rounded w-3/4" />
                    <div className="h-4 bg-bg-tertiary/60 rounded w-full" />
                    <div className="h-4 bg-bg-tertiary/60 rounded w-2/3" />
                  </div>
                  <div className="h-4 bg-bg-tertiary rounded w-1/2" />
                </div>
              ))}
            </div>
            <div className="glass-1 rounded-xl p-6 border border-border-subtle h-48 animate-pulse" />
          </div>
        ) : error ? (
          /* Error State */
          <div className="glass-2 rounded-xl p-8 max-w-xl mx-auto text-center border border-red-500/20 space-y-4">
            <AlertCircle className="w-10 h-10 text-red-400 mx-auto" />
            <h3 className="text-lg font-semibold text-text-primary">Unable to load GitHub activity</h3>
            <p className="text-sm text-text-secondary">{error}</p>
            <button
              onClick={fetchData}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-accent-cyan text-bg-primary font-semibold text-sm hover:bg-accent-cyan-hover transition-colors shadow-lg shadow-accent-cyan/20"
            >
              <RefreshCw className="w-4 h-4" />
              Retry Connection
            </button>
          </div>
        ) : (
          /* Data Display Stack */
          <div className="space-y-10">
            {/* Top Repositories Grid */}
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <FolderGit2 className="w-5 h-5 text-accent-cyan" />
                  <h3 className="font-semibold text-xl text-text-primary">Top Repositories</h3>
                </div>
                <a
                  href={`https://github.com/${GITHUB_USERNAME}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs text-accent-cyan hover:underline font-mono"
                >
                  @{GITHUB_USERNAME}
                </a>
              </div>

              {repos.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {repos.map((repo) => (
                    <RepoCard key={repo.id} repo={repo} />
                  ))}
                </div>
              ) : (
                <div className="glass-2 rounded-xl p-8 text-center border border-border-subtle">
                  <p className="text-text-muted text-sm">No qualifying repositories found.</p>
                </div>
              )}
            </div>

            {/* GitHub Contributions Heatmap Calendar */}
            <ContributionCalendar username={GITHUB_USERNAME} />
          </div>
        )}
      </div>
    </section>
  );
};
