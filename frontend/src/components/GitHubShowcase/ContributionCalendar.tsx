import React, { useState } from 'react';
import { GitHubCalendar } from 'react-github-calendar';
import { Calendar, ExternalLink, RefreshCw } from 'lucide-react';

interface ContributionCalendarProps {
  username: string;
}

const cyanTheme = {
  dark: ['#111118', '#083344', '#0e7490', '#06b6d4', '#22d3ee'],
  light: ['#ebedf0', '#9be9a8', '#40c463', '#30a14e', '#216e39'],
};

export const ContributionCalendar: React.FC<ContributionCalendarProps> = ({ username }) => {
  const [hasError, setHasError] = useState(false);

  return (
    <div className="glass-2 rounded-xl p-6 border border-border-subtle flex flex-col justify-between space-y-4">
      {/* Card Header */}
      <div className="flex items-center justify-between border-b border-border-subtle pb-3">
        <div className="flex items-center gap-2">
          <Calendar className="w-5 h-5 text-accent-cyan" />
          <h3 className="font-semibold text-lg text-text-primary">Contributions Heatmap</h3>
        </div>
        <a
          href={`https://github.com/${username}`}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 text-xs text-accent-cyan hover:underline font-mono"
        >
          <span>@{username}</span>
          <ExternalLink className="w-3 h-3" />
        </a>
      </div>

      {/* Contribution Graph Container */}
      <div className="w-full overflow-x-auto custom-scrollbar py-2 flex justify-center">
        {!hasError ? (
          <div className="min-w-[650px] flex justify-center text-text-secondary text-xs">
            <GitHubCalendar
              username={username}
              colorScheme="dark"
              theme={cyanTheme}
              fontSize={12}
              blockSize={12}
              blockMargin={4}
              showWeekdayLabels
              throwOnError={true}
            />
          </div>
        ) : (
          /* Fallback SVG Graph if external API fails */
          <div className="w-full flex flex-col items-center space-y-3 py-2">
            <img
              src={`https://ghchart.rshah.org/06b6d4/${username}`}
              alt={`${username}'s GitHub Contribution Chart`}
              className="max-w-full rounded-md opacity-90 hover:opacity-100 transition-opacity"
              onError={() => console.error('Fallback ghchart failed as well')}
            />
            <div className="flex items-center gap-2 text-xs text-text-muted">
              <span>Contribution graph preview loaded</span>
              <button
                onClick={() => setHasError(false)}
                className="inline-flex items-center gap-1 text-accent-cyan hover:underline"
              >
                <RefreshCw className="w-3 h-3" /> Retry interactive calendar
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Legend / Footer info */}
      <div className="flex items-center justify-between text-xs text-text-muted border-t border-border-subtle/50 pt-3">
        <span>Live GitHub contribution graph</span>
        <div className="flex items-center gap-1.5 font-mono text-[11px]">
          <span>Less</span>
          <span className="w-2.5 h-2.5 rounded-sm bg-[#111118] border border-border-subtle inline-block" />
          <span className="w-2.5 h-2.5 rounded-sm bg-[#083344] inline-block" />
          <span className="w-2.5 h-2.5 rounded-sm bg-[#0e7490] inline-block" />
          <span className="w-2.5 h-2.5 rounded-sm bg-[#06b6d4] inline-block" />
          <span className="w-2.5 h-2.5 rounded-sm bg-[#22d3ee] inline-block" />
          <span>More</span>
        </div>
      </div>
    </div>
  );
};
