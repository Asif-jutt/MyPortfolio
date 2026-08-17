import React from 'react';
import { motion } from 'framer-motion';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { sectionVariants } from '@/utils/animations';
import { Code2, Brain, Database, Award } from 'lucide-react';

export const AboutSection: React.FC = () => {
  const stats = [
    { label: 'Projects Completed', value: '20+', icon: <Code2 className="w-5 h-5 text-accent-cyan" /> },
    { label: 'Core Skills', value: '20+', icon: <Brain className="w-5 h-5 text-accent-purple" /> },
    { label: 'Databases', value: 'MongoDB & SQL', icon: <Database className="w-5 h-5 text-accent-emerald" /> },
    { label: 'Academic CGPA', value: '3.12 / 4.00', icon: <Award className="w-5 h-5 text-accent-orange" /> },
  ];

  return (
    <section id="about" className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <motion.div
        variants={sectionVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-100px' }}
      >
        <SectionHeader
          title="About Me"
          subtitle="Passionate software engineer bridging full-stack application development and artificial intelligence."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Bio Column */}
          <div className="lg:col-span-7 space-y-6 text-text-secondary leading-relaxed">
            <p className="text-base sm:text-lg">
              I am a Computer Science student at the{' '}
              <strong className="text-text-primary font-semibold">
                University of Engineering and Technology (UET), Lahore
              </strong>
              , specializing in building robust web applications and intelligent AI/LLM systems.
            </p>
            <p className="text-base sm:text-lg">
              My technical expertise spans full-stack ecosystems (React, Node.js, ASP.NET MVC, .NET Core, Python/Django) and modern AI/ML workflows (LangChain, Retrieval-Augmented Generation, Scikit-learn). I focus on writing clean, strictly typed, and scalable code that delivers exceptional user experiences.
            </p>
            <p className="text-base sm:text-lg">
              Whether architecting database schemas in MongoDB and SQL Server or engineering custom RAG pipelines, I enjoy tackling complex technical challenges and transforming ideas into production-grade systems.
            </p>
          </div>

          {/* Right Stats Grid */}
          <div className="lg:col-span-5 grid grid-cols-2 gap-4">
            {stats.map((stat, idx) => (
              <div
                key={idx}
                className="glass-2 p-5 rounded-xl border border-border-subtle hover:border-accent-cyan/40 transition-all duration-300 group"
              >
                <div className="p-2.5 rounded-lg bg-bg-tertiary w-fit mb-3 group-hover:scale-110 transition-transform">
                  {stat.icon}
                </div>
                <div className="text-2xl sm:text-3xl font-extrabold text-text-primary mb-1">
                  {stat.value}
                </div>
                <div className="text-xs sm:text-sm text-text-muted font-medium">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </motion.div>
    </section>
  );
};
