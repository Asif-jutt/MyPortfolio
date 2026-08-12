import React from 'react';
import { motion } from 'framer-motion';
import type { Skill } from '@/types/api';
import { ProficiencyBar } from './ProficiencyBar';
import { cardVariants } from '@/utils/animations';
import {
  Code2, FileCode, Database, Cpu, Terminal, Smartphone,
  Atom, Server, LayoutGrid, Boxes, FlaskConical, TabletSmartphone,
  Link, Brain, BarChart3, Table, Calculator, LineChart,
  HardDrive, GitBranch, Code, Monitor, Wrench
} from 'lucide-react';
import { Github } from '@/components/ui/Icons';

interface SkillCardProps {
  skill: Skill;
}

export const SkillCard: React.FC<SkillCardProps> = ({ skill }) => {
  const getIcon = (iconName: string) => {
    const icons: Record<string, React.ReactNode> = {
      'code-2': <Code2 className="w-5 h-5 text-accent-cyan" />,
      'file-code': <FileCode className="w-5 h-5 text-accent-cyan" />,
      'database': <Database className="w-5 h-5 text-accent-emerald" />,
      'cpu': <Cpu className="w-5 h-5 text-accent-cyan" />,
      'terminal': <Terminal className="w-5 h-5 text-accent-cyan" />,
      'smartphone': <Smartphone className="w-5 h-5 text-accent-cyan" />,
      'atom': <Atom className="w-5 h-5 text-accent-blue" />,
      'server': <Server className="w-5 h-5 text-accent-blue" />,
      'layout-grid': <LayoutGrid className="w-5 h-5 text-accent-orange" />,
      'boxes': <Boxes className="w-5 h-5 text-accent-orange" />,
      'flask-conical': <FlaskConical className="w-5 h-5 text-accent-blue" />,
      'tablet-smartphone': <TabletSmartphone className="w-5 h-5 text-accent-blue" />,
      'link': <Link className="w-5 h-5 text-accent-purple" />,
      'brain': <Brain className="w-5 h-5 text-accent-purple" />,
      'bar-chart-3': <BarChart3 className="w-5 h-5 text-accent-purple" />,
      'table': <Table className="w-5 h-5 text-accent-purple" />,
      'calculator': <Calculator className="w-5 h-5 text-accent-purple" />,
      'line-chart': <LineChart className="w-5 h-5 text-accent-purple" />,
      'hard-drive': <HardDrive className="w-5 h-5 text-accent-emerald" />,
      'git-branch': <GitBranch className="w-5 h-5 text-text-secondary" />,
      'github': <Github className="w-5 h-5 text-text-secondary" />,
      'code': <Code className="w-5 h-5 text-text-secondary" />,
      'monitor': <Monitor className="w-5 h-5 text-text-secondary" />,
    };

    return icons[iconName] || <Wrench className="w-5 h-5 text-accent-cyan" />;
  };

  return (
    <motion.div
      variants={cardVariants}
      className="glass-1 p-4 rounded-xl border border-border-subtle hover:border-accent-cyan/40 transition-all duration-300 hover:shadow-lg hover:shadow-accent-cyan/5 group"
    >
      <div className="flex items-center gap-3 mb-3">
        <div className="p-2 rounded-lg bg-bg-tertiary group-hover:scale-110 transition-transform">
          {getIcon(skill.icon_name)}
        </div>
        <span className="font-semibold text-text-primary text-base">
          {skill.name}
        </span>
      </div>
      <ProficiencyBar level={skill.proficiency_level} />
    </motion.div>
  );
};
