import React from 'react';
import { PERSONAL_INFO } from '@/utils/constants';
import { Mail, Phone, MapPin } from 'lucide-react';
import { Github, Linkedin } from '@/components/ui/Icons';

export const ContactInfo: React.FC = () => {
  return (
    <div className="glass-2 p-8 rounded-2xl border border-border-subtle flex flex-col justify-between space-y-8">
      <div>
        <h3 className="text-2xl font-bold text-text-primary mb-2">Let's Connect</h3>
        <p className="text-text-secondary text-sm leading-relaxed mb-8">
          I am available for full-stack engineering roles, AI/RAG solution consultations, and technical project collaborations.
        </p>

        <div className="space-y-6">
          {/* Email */}
          <a
            href={`mailto:${PERSONAL_INFO.email}`}
            className="flex items-start gap-4 p-3 rounded-xl hover:bg-bg-tertiary/60 transition-colors group"
          >
            <div className="p-3 rounded-lg bg-accent-cyan/10 text-accent-cyan group-hover:scale-110 transition-transform">
              <Mail className="w-5 h-5" />
            </div>
            <div>
              <div className="text-xs font-semibold uppercase tracking-wider text-text-muted">Email</div>
              <div className="text-sm font-medium text-text-primary group-hover:text-accent-cyan transition-colors">
                {PERSONAL_INFO.email}
              </div>
            </div>
          </a>

          {/* Phone */}
          <div className="flex items-start gap-4 p-3 rounded-xl">
            <div className="p-3 rounded-lg bg-accent-emerald/10 text-accent-emerald">
              <Phone className="w-5 h-5" />
            </div>
            <div>
              <div className="text-xs font-semibold uppercase tracking-wider text-text-muted">Phone</div>
              <div className="text-sm font-medium text-text-primary">
                {PERSONAL_INFO.phone}
              </div>
            </div>
          </div>

          {/* Location */}
          <div className="flex items-start gap-4 p-3 rounded-xl">
            <div className="p-3 rounded-lg bg-accent-purple/10 text-accent-purple">
              <MapPin className="w-5 h-5" />
            </div>
            <div>
              <div className="text-xs font-semibold uppercase tracking-wider text-text-muted">Location</div>
              <div className="text-sm font-medium text-text-primary">
                {PERSONAL_INFO.location}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Social Links Bar */}
      <div className="pt-6 border-t border-border-subtle/50">
        <div className="text-xs font-semibold uppercase tracking-wider text-text-muted mb-3">
          Social Profiles
        </div>
        <div className="flex items-center gap-3">
          <a
            href={PERSONAL_INFO.github}
            target="_blank"
            rel="noopener noreferrer"
            className="p-3 rounded-lg bg-bg-tertiary text-text-secondary hover:text-accent-cyan hover:bg-bg-tertiary/80 transition-colors"
            aria-label="GitHub Profile"
          >
            <Github className="w-5 h-5" />
          </a>
          <a
            href={PERSONAL_INFO.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="p-3 rounded-lg bg-bg-tertiary text-text-secondary hover:text-accent-cyan hover:bg-bg-tertiary/80 transition-colors"
            aria-label="LinkedIn Profile"
          >
            <Linkedin className="w-5 h-5" />
          </a>
        </div>
      </div>
    </div>
  );
};
