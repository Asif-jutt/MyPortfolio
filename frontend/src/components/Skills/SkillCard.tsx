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
  const getIcon = (skillName: string, iconName: string) => {
    const nameLower = skillName.toLowerCase();
    if (nameLower.includes('python')) return <Terminal className="w-5 h-5 text-cyan-400" />;
    if (nameLower.includes('c++')) return <Code2 className="w-5 h-5 text-cyan-400" />;
    if (nameLower.includes('c#') || nameLower.includes('.net')) return <Boxes className="w-5 h-5 text-emerald-400" />;
    if (nameLower.includes('javascript') || nameLower.includes('react')) return <Atom className="w-5 h-5 text-cyan-400" />;
    if (nameLower.includes('node') || nameLower.includes('express')) return <Server className="w-5 h-5 text-emerald-400" />;
    if (nameLower.includes('sql') || nameLower.includes('mongo') || nameLower.includes('database')) return <Database className="w-5 h-5 text-emerald-400" />;
    if (nameLower.includes('langchain')) return <Link className="w-5 h-5 text-purple-400" />;
    if (nameLower.includes('rag')) return <Brain className="w-5 h-5 text-purple-400" />;
    if (nameLower.includes('scikit') || nameLower.includes('pandas') || nameLower.includes('numpy')) return <BarChart3 className="w-5 h-5 text-purple-400" />;
    if (nameLower.includes('git')) return <GitBranch className="w-5 h-5 text-cyan-400" />;
    if (nameLower.includes('github')) return <Github className="w-5 h-5 text-cyan-400" />;
    if (nameLower.includes('vs code') || nameLower.includes('vscode')) return <Monitor className="w-5 h-5 text-cyan-400" />;
    if (nameLower.includes('flutter') || nameLower.includes('dart')) return <Smartphone className="w-5 h-5 text-cyan-400" />;

    const icons: Record<string, React.ReactNode> = {
      'code-2': <Code2 className="w-5 h-5 text-cyan-400" />,
      'file-code': <FileCode className="w-5 h-5 text-cyan-400" />,
      'database': <Database className="w-5 h-5 text-emerald-400" />,
      'cpu': <Cpu className="w-5 h-5 text-cyan-400" />,
      'terminal': <Terminal className="w-5 h-5 text-cyan-400" />,
      'smartphone': <Smartphone className="w-5 h-5 text-cyan-400" />,
      'atom': <Atom className="w-5 h-5 text-cyan-400" />,
      'server': <Server className="w-5 h-5 text-emerald-400" />,
      'layout-grid': <LayoutGrid className="w-5 h-5 text-emerald-400" />,
      'boxes': <Boxes className="w-5 h-5 text-emerald-400" />,
      'flask-conical': <FlaskConical className="w-5 h-5 text-cyan-400" />,
      'tablet-smartphone': <TabletSmartphone className="w-5 h-5 text-cyan-400" />,
      'link': <Link className="w-5 h-5 text-purple-400" />,
      'brain': <Brain className="w-5 h-5 text-purple-400" />,
      'bar-chart-3': <BarChart3 className="w-5 h-5 text-purple-400" />,
      'table': <Table className="w-5 h-5 text-purple-400" />,
      'calculator': <Calculator className="w-5 h-5 text-purple-400" />,
      'line-chart': <LineChart className="w-5 h-5 text-purple-400" />,
      'hard-drive': <HardDrive className="w-5 h-5 text-emerald-400" />,
      'git-branch': <GitBranch className="w-5 h-5 text-cyan-400" />,
      'github': <Github className="w-5 h-5 text-cyan-400" />,
      'code': <Code className="w-5 h-5 text-cyan-400" />,
      'monitor': <Monitor className="w-5 h-5 text-cyan-400" />,
    };

    return icons[iconName] || <Wrench className="w-5 h-5 text-cyan-400" />;
  };

  return (
    <motion.div
      variants={cardVariants}
      whileHover={{ y: -4, scale: 1.02 }}
      transition={{ duration: 0.2 }}
      className="bg-slate-900/60 backdrop-blur-md p-4 rounded-xl border border-slate-800/80 hover:border-cyan-500/40 transition-all duration-300 hover:shadow-lg hover:shadow-cyan-500/10 group"
    >
      <div className="flex items-center gap-3 mb-3">
        <div className="p-2.5 rounded-xl bg-slate-950 border border-slate-800 group-hover:scale-110 group-hover:border-cyan-500/30 transition-all duration-200">
          {getIcon(skill.name, skill.icon_name)}
        </div>
        <span className="font-bold text-slate-100 text-sm sm:text-base group-hover:text-cyan-400 transition-colors">
          {skill.name}
        </span>
      </div>
      <ProficiencyBar level={skill.proficiency_level} />
    </motion.div>
  );
};
