export type ProjectCategory = 'full-stack' | 'ai-ml' | 'dotnet';
export type SkillCategory = 'languages' | 'frameworks' | 'ai-ml' | 'databases' | 'tools';
export type ExperienceType = 'education' | 'work' | 'academic';

export interface Project {
  _id: string;
  title: string;
  slug: string;
  summary: string;
  description_markdown: string;
  problem_statement?: string;
  architecture_breakdown?: string;
  impact_metrics?: string[];
  tech_stack: string[];
  github_url: string | null;
  live_url: string | null;
  category: ProjectCategory;
  is_featured: boolean;
  display_order: number;
  created_at: string;
}

export interface Skill {
  _id: string;
  name: string;
  category: SkillCategory;
  proficiency_level: 1 | 2 | 3 | 4 | 5;
  icon_name: string;
  display_order: number;
}

export interface Experience {
  _id: string;
  role: string;
  organization: string;
  period: string;
  entry_type: ExperienceType;
  descriptions: string[];
  skills_used: string[];
  additional_info: string | null;
  display_order: number;
}

export interface ContactPayload {
  name: string;
  email: string;
  subject: string;
  message: string;
}

export interface ContactResponse {
  _id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  is_read: boolean;
  created_at: string;
}

export interface AuthTokens {
  access: string;
  refresh: string;
}

export interface ApiError {
  status: number;
  detail: string;
  errors?: Record<string, string[]>;
}
