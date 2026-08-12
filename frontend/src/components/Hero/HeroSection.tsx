import React from 'react';
import { motion } from 'framer-motion';
import { PERSONAL_INFO } from '@/utils/constants';
import { StatusBadge } from './StatusBadge';
import { Button } from '@/components/ui/Button';
import { Download, Mail, ArrowDown } from 'lucide-react';
import { Github, Linkedin } from '@/components/ui/Icons';

export const HeroSection: React.FC = () => {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center pt-24 pb-16 px-4 sm:px-6 lg:px-8 overflow-hidden"
    >
      {/* Background Gradient Mesh */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-accent-cyan/10 rounded-full blur-[120px]" />
        <div className="absolute top-1/3 left-1/3 w-[400px] h-[400px] bg-accent-purple/10 rounded-full blur-[100px]" />
      </div>

      <div className="relative z-10 max-w-4xl mx-auto text-center">
        {/* Availability Status Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <StatusBadge />
        </motion.div>

        {/* Main Name Heading */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="text-4xl sm:text-6xl md:text-7xl font-extrabold tracking-tight text-text-primary mb-4"
        >
          Hi, I'm{' '}
          <span className="bg-gradient-to-r from-accent-cyan via-accent-cyan-hover to-accent-emerald bg-clip-text text-transparent">
            {PERSONAL_INFO.name}
          </span>
        </motion.h1>

        {/* Professional Title */}
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="text-xl sm:text-2xl md:text-3xl font-semibold text-text-secondary mb-6"
        >
          {PERSONAL_INFO.title}
        </motion.h2>

        {/* Bio Teaser */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="text-base sm:text-lg text-text-muted max-w-2xl mx-auto mb-10 leading-relaxed"
        >
          Building high-performance full-stack web platforms and production-grade AI & LLM systems with retrieval-augmented generation (RAG) pipelines.
        </motion.p>

        {/* CTA Action Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12"
        >
          <a href={PERSONAL_INFO.resumeUrl} download="Asif_Hussain_Resume.pdf">
            <Button variant="primary" size="lg" icon={<Download className="w-5 h-5" />}>
              Download Resume
            </Button>
          </a>
          <a href="#contact">
            <Button variant="outline" size="lg" icon={<Mail className="w-5 h-5" />}>
              Get In Touch
            </Button>
          </a>
        </motion.div>

        {/* Social Profile Links */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.5 }}
          className="flex items-center justify-center gap-6 text-text-secondary"
        >
          <a
            href={PERSONAL_INFO.github}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-accent-cyan transition-colors p-2"
            aria-label="GitHub Profile"
          >
            <Github className="w-6 h-6" />
          </a>
          <a
            href={PERSONAL_INFO.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-accent-cyan transition-colors p-2"
            aria-label="LinkedIn Profile"
          >
            <Linkedin className="w-6 h-6" />
          </a>
          <a
            href={`mailto:${PERSONAL_INFO.email}`}
            className="hover:text-accent-cyan transition-colors p-2"
            aria-label="Email Direct"
          >
            <Mail className="w-6 h-6" />
          </a>
        </motion.div>
      </div>

      {/* Down Arrow Scroll Indicator */}
      <a
        href="#about"
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-text-muted hover:text-accent-cyan transition-colors animate-bounce p-2"
        aria-label="Scroll to About section"
      >
        <ArrowDown className="w-5 h-5" />
      </a>
    </section>
  );
};
