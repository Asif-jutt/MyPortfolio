export interface GitHubRepo {
  id: number;
  name: string;
  full_name: string;
  description: string | null;
  html_url: string;
  homepage: string | null;
  stargazers_count: number;
  language: string | null;
  fork: boolean;
  topics?: string[];
  updated_at: string;
}

export interface GitHubCommit {
  sha?: string;
  author?: {
    email?: string;
    name?: string;
  };
  message?: string;
  distinct?: boolean;
  url?: string;
}

export interface GitHubPushEvent {
  id: string;
  type: 'PushEvent';
  actor: {
    id: number;
    login: string;
    avatar_url: string;
  };
  repo: {
    id: number;
    name: string;
    url: string;
  };
  payload: {
    push_id?: number;
    size?: number;
    distinct_size?: number;
    ref?: string;
    head?: string;
    before?: string;
    commits?: GitHubCommit[];
  };
  public: boolean;
  created_at: string;
}
