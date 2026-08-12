import React from 'react';
import { PERSONAL_INFO } from '@/utils/constants';
import { Mail } from 'lucide-react';
import { Github, Linkedin } from '@/components/ui/Icons';

export const Footer: React.FC = () => {
  return (
    <footer className="border-t border-border-subtle bg-bg-secondary/40 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6 text-center md:text-left">
        {/* Left Info */}
        <div>
          <div className="text-lg font-bold text-text-primary mb-1">
            {PERSONAL_INFO.name}
          </div>
          <p className="text-xs text-text-muted">
            {PERSONAL_INFO.title} • {PERSONAL_INFO.location}
          </p>
        </div>

        {/* Center Quick Links */}
        <div className="flex items-center gap-6 text-xs text-text-secondary font-medium">
          <a href="#about" className="hover:text-accent-cyan transition-colors">About</a>
          <a href="#skills" className="hover:text-accent-cyan transition-colors">Skills</a>
          <a href="#projects" className="hover:text-accent-cyan transition-colors">Projects</a>
          <a href="#timeline" className="hover:text-accent-cyan transition-colors">Timeline</a>
          <a href="#contact" className="hover:text-accent-cyan transition-colors">Contact</a>
        </div>

        {/* Right Socials & Copyright */}
        <div className="flex flex-col items-center md:items-end gap-2">
          <div className="flex items-center gap-3 text-text-secondary">
            <a href={PERSONAL_INFO.github} target="_blank" rel="noopener noreferrer" className="hover:text-accent-cyan transition-colors p-1" aria-label="GitHub">
              <Github className="w-4 h-4" />
            </a>
            <a href={PERSONAL_INFO.linkedin} target="_blank" rel="noopener noreferrer" className="hover:text-accent-cyan transition-colors p-1" aria-label="LinkedIn">
              <Linkedin className="w-4 h-4" />
            </a>
            <a href={`mailto:${PERSONAL_INFO.email}`} className="hover:text-accent-cyan transition-colors p-1" aria-label="Email">
              <Mail className="w-4 h-4" />
            </a>
          </div>
          <p className="text-[11px] text-text-muted flex items-center gap-1">
            © {new Date().getFullYear()} Asif Hussain. Engineered with React & Django.
          </p>
        </div>
      </div>
    </footer>
  );
};
