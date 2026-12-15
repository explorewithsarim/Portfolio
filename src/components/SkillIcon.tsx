import {
  Briefcase,
  Code2,
  Database,
  FileCode2,
  GitBranch,
  Globe,
  Layers,
  Megaphone,
  Palette,
  Search,
  Send,
  Server,
  Share2,
  ShieldCheck,
  Smartphone,
  Terminal,
} from 'lucide-react';
import type { SkillIconId } from '../data/portfolioData';

interface SkillIconProps {
  id: SkillIconId;
  className?: string;
}

export function SkillIcon({ id, className = 'h-4 w-4' }: SkillIconProps) {
  switch (id) {
    case 'html5':
      return <FileCode2 className={`${className} text-orange-500`} aria-hidden="true" />;
    case 'css3':
      return <Palette className={`${className} text-sky-500`} aria-hidden="true" />;
    case 'javascript':
      return (
        <span
          className="inline-flex h-4 w-4 items-center justify-center rounded bg-amber-400/20 font-mono text-[10px] font-bold text-amber-400"
          aria-hidden="true"
        >
          JS
        </span>
      );
    case 'typescript':
      return (
        <span
          className="inline-flex h-4 w-4 items-center justify-center rounded bg-blue-500/20 font-mono text-[10px] font-bold text-blue-400"
          aria-hidden="true"
        >
          TS
        </span>
      );
    case 'react':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={`${className} text-cyan-400`} aria-hidden="true">
          <circle cx="12" cy="12" r="2.1" fill="currentColor" />
          <ellipse cx="12" cy="12" rx="10" ry="4.2" stroke="currentColor" strokeWidth="1.5" />
          <ellipse
            cx="12"
            cy="12"
            rx="10"
            ry="4.2"
            transform="rotate(60 12 12)"
            stroke="currentColor"
            strokeWidth="1.5"
          />
          <ellipse
            cx="12"
            cy="12"
            rx="10"
            ry="4.2"
            transform="rotate(120 12 12)"
            stroke="currentColor"
            strokeWidth="1.5"
          />
        </svg>
      );
    case 'tailwind':
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className={`${className} text-teal-400`} aria-hidden="true">
          <path d="M12 6c-2.67 0-4.33 1.33-5 4 1-1.33 2.17-1.83 3.5-1.5.76.19 1.31.74 1.91 1.35C13.39 10.84 14.53 12 17 12c2.67 0 4.33-1.33 5-4-1 1.33-2.17 1.83-3.5 1.5-.76-.19-1.31-.74-1.91-1.35C15.61 7.16 14.47 6 12 6zm-5 6c-2.67 0-4.33 1.33-5 4 1-1.33 2.17-1.83 3.5-1.5.76.19 1.31.74 1.91 1.35C8.39 16.84 9.53 18 12 18c2.67 0 4.33-1.33 5-4-1 1.33-2.17 1.83-3.5 1.5-.76-.19-1.31-.74-1.91-1.35C10.61 13.16 9.47 12 7 12z" />
        </svg>
      );
    case 'mui':
      return <Layers className={`${className} text-blue-400`} aria-hidden="true" />;
    case 'bootstrap':
      return (
        <span
          className="inline-flex h-4 w-4 items-center justify-center rounded bg-violet-500/20 font-mono text-[10px] font-bold text-violet-400"
          aria-hidden="true"
        >
          B
        </span>
      );
    case 'nodejs':
      return <Server className={`${className} text-emerald-400`} aria-hidden="true" />;
    case 'express':
      return <Terminal className={`${className} text-slate-500 dark:text-slate-300`} aria-hidden="true" />;
    case 'auth':
      return <ShieldCheck className={`${className} text-[#F97316]`} aria-hidden="true" />;
    case 'mongodb':
      return <Database className={`${className} text-emerald-500`} aria-hidden="true" />;
    case 'restapi':
      return <Globe className={`${className} text-sky-400`} aria-hidden="true" />;
    case 'git':
      return <GitBranch className={`${className} text-orange-500`} aria-hidden="true" />;
    case 'github':
      return <Code2 className={`${className} text-slate-600 dark:text-slate-200`} aria-hidden="true" />;
    case 'vscode':
      return <FileCode2 className={`${className} text-blue-500`} aria-hidden="true" />;
    case 'postman':
      return <Send className={`${className} text-orange-400`} aria-hidden="true" />;
    case 'seo':
      return <Search className={`${className} text-emerald-400`} aria-hidden="true" />;
    case 'marketing':
      return <Megaphone className={`${className} text-[#F97316]`} aria-hidden="true" />;
    case 'social':
      return <Share2 className={`${className} text-pink-400`} aria-hidden="true" />;
    case 'business':
      return <Briefcase className={`${className} text-sky-400`} aria-hidden="true" />;
    case 'saas':
      return <Layers className={`${className} text-[#F97316]`} aria-hidden="true" />;
    case 'nextjs':
      return (
        <span
          className="inline-flex h-4 w-4 items-center justify-center rounded-full border border-slate-400/50 font-mono text-[9px] font-bold text-slate-700 dark:text-slate-200"
          aria-hidden="true"
        >
          N
        </span>
      );
    case 'reactnative':
      return <Smartphone className={`${className} text-cyan-400`} aria-hidden="true" />;
    case 'expo':
      return <Smartphone className={`${className} text-indigo-400`} aria-hidden="true" />;
    case 'sql':
      return <Database className={`${className} text-amber-400`} aria-hidden="true" />;
  }
}
