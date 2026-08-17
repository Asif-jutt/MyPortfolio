import React from 'react';
import { SEOHead } from '@/components/SEOHead';
import { HeroSection } from '@/components/Hero/HeroSection';
import { AboutSection } from '@/components/About/AboutSection';
import { SkillsSection } from '@/components/Skills/SkillsSection';
import { ProjectsSection } from '@/components/Projects/ProjectsSection';
import { GitHubShowcaseSection } from '@/components/GitHubShowcase/GitHubShowcaseSection';
import { TimelineSection } from '@/components/Timeline/TimelineSection';
import { ContactSection } from '@/components/Contact/ContactSection';

export const HomePage: React.FC = () => {
  return (
    <>
      <SEOHead />
      <HeroSection />
      <AboutSection />
      <SkillsSection />
      <ProjectsSection />
      <GitHubShowcaseSection />
      <TimelineSection />
      <ContactSection />
    </>
  );
};
