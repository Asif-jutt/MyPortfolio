import React from 'react';
import { motion } from 'framer-motion';
import { PERSONAL_INFO } from '@/utils/constants';
import { StatusBadge } from './StatusBadge';
import { Button } from '@/components/ui/Button';
import { Download, Layers, Mail, ArrowDown } from 'lucide-react';
import { Github, Linkedin } from '@/components/ui/Icons';

export const HeroSection: React.FC = () => {
  return (
    <section
      id="hero"
      className="relative min-h-[92vh] flex items-center justify-center pt-28 pb-16 px-4 sm:px-6 lg:px-8 overflow-hidden bg-slate-950"
    >
      {/* Background Gradient Mesh */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[650px] h-[650px] bg-cyan-500/10 rounded-full blur-[130px]" />
        <div className="absolute top-1/3 left-1/3 w-[450px] h-[450px] bg-emerald-500/10 rounded-full blur-[110px]" />
      </div>

      <div className="relative z-10 max-w-4xl mx-auto text-center">
        {/* Availability Status Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-6 inline-block"
        >
          <StatusBadge />
        </motion.div>

        {/* Main Name Heading */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="text-3xl sm:text-6xl md:text-7xl font-black tracking-tight text-slate-100 mb-4 break-words"
        >
          Hi, I'm{' '}
          <span className="bg-gradient-to-r from-cyan-400 via-teal-300 to-emerald-400 bg-clip-text text-transparent inline-block">
            {PERSONAL_INFO.name}
          </span>
        </motion.h1>

        {/* High-Impact Headline emphasizing Dual Capability */}
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="text-lg sm:text-2xl md:text-3xl font-bold text-slate-300 mb-6 max-w-3xl mx-auto leading-snug"
        >
          Architecting High-Performance <span className="text-cyan-400">Full-Stack Web Applications</span> & Intelligent <span className="text-emerald-400">AI / RAG Systems</span>
        </motion.h2>

        {/* Bio Teaser */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="text-sm sm:text-lg text-slate-400 max-w-2xl mx-auto mb-8 sm:mb-10 leading-relaxed font-normal px-2"
        >
          BS Computer Science graduate from UET Lahore specializing in React, Node.js, C#/.NET Core, Python RAG pipelines, and MongoDB database architecture.
        </motion.p>

        {/* Dual High-Contrast CTA Action Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3.5 sm:gap-4 mb-10 sm:mb-12 w-full max-w-sm sm:max-w-none mx-auto px-4"
        >
          <a href="#projects" className="w-full sm:w-auto">
            <Button variant="primary" size="lg" icon={<Layers className="w-5 h-5" />} className="w-full justify-center">
              View Case Studies
            </Button>
          </a>
          <a href={PERSONAL_INFO.resumeUrl} target="_blank" rel="noopener noreferrer" download="Asif_Hussain_CV.pdf" className="w-full sm:w-auto">
            <Button variant="outline" size="lg" icon={<Download className="w-5 h-5" />} className="w-full justify-center">
              Download CV
            </Button>
          </a>
        </motion.div>

        {/* Social Profile Links */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.5 }}
          className="flex items-center justify-center gap-6 text-slate-400"
        >
          <a
            href={PERSONAL_INFO.github}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-cyan-400 transition-colors p-2 rounded-lg hover:bg-slate-900 border border-transparent hover:border-slate-800"
            aria-label="GitHub Profile"
          >
            <Github className="w-6 h-6" />
          </a>
          <a
            href={PERSONAL_INFO.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-cyan-400 transition-colors p-2 rounded-lg hover:bg-slate-900 border border-transparent hover:border-slate-800"
            aria-label="LinkedIn Profile"
          >
            <Linkedin className="w-6 h-6" />
          </a>
          <a
            href={`mailto:${PERSONAL_INFO.email}`}
            className="hover:text-cyan-400 transition-colors p-2 rounded-lg hover:bg-slate-900 border border-transparent hover:border-slate-800"
            aria-label="Email Direct"
          >
            <Mail className="w-6 h-6" />
          </a>
        </motion.div>
      </div>

      {/* Down Arrow Scroll Indicator */}
      <a
        href="#skills"
        className="absolute bottom-6 left-1/2 -translate-x-1/2 text-slate-500 hover:text-cyan-400 transition-colors animate-bounce p-2"
        aria-label="Scroll to Skills section"
      >
        <ArrowDown className="w-5 h-5" />
      </a>
    </section>
  );
};
