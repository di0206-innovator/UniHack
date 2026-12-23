'use client';

import React from 'react';
import { ShieldCheck } from 'lucide-react';
import { ReviewStatus } from '@/types/product';

interface StatusBadgeProps {
  status: ReviewStatus | string;
  size?: 'sm' | 'md';
}

export const StatusBadge: React.FC<StatusBadgeProps> = ({ status, size = 'md' }) => {
  const sizeClasses = size === 'sm' ? 'px-2 py-0.5 text-[10px]' : 'px-3 py-1 text-xs';

  switch (status) {
    case 'READY':
      return (
        <span className={`font-pixel font-bold uppercase tracking-wider bg-[#DCFCE7] dark:bg-emerald-950/90 text-[#14532D] dark:text-emerald-300 border-2 border-black dark:border-emerald-400 shadow-[2px_2px_0px_0px_#000000] inline-flex items-center gap-1.5 ${sizeClasses}`}>
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-600 dark:bg-emerald-400 animate-pulse"></span>
          Ready
        </span>
      );
    case 'REVIEW_REQUIRED':
      return (
        <span className={`font-pixel font-bold uppercase tracking-wider bg-[#FEF08A] dark:bg-amber-950/90 text-[#713F12] dark:text-amber-300 border-2 border-black dark:border-amber-400 shadow-[2px_2px_0px_0px_#000000] inline-flex items-center gap-1.5 ${sizeClasses}`}>
          <span className="h-1.5 w-1.5 rounded-full bg-amber-600 dark:bg-amber-400"></span>
          Review Required
        </span>
      );
    case 'CONFLICT':
      return (
        <span className={`font-pixel font-bold uppercase tracking-wider bg-[#FECDD3] dark:bg-rose-950/90 text-[#881337] dark:text-rose-300 border-2 border-black dark:border-rose-400 shadow-[2px_2px_0px_0px_#000000] inline-flex items-center gap-1.5 ${sizeClasses}`}>
          <span className="h-1.5 w-1.5 rounded-full bg-rose-600 dark:bg-rose-400 animate-ping"></span>
          Conflict
        </span>
      );
    default:
      return (
        <span className={`font-pixel font-bold uppercase tracking-wider bg-[#F4F2EA] dark:bg-zinc-900 text-zinc-900 dark:text-zinc-300 border-2 border-black dark:border-zinc-600 shadow-[2px_2px_0px_0px_#000000] inline-flex items-center gap-1.5 ${sizeClasses}`}>
          {status}
        </span>
      );
  }
};

interface ConfidenceBadgeProps {
  score: number;
  level?: 'high' | 'medium' | 'low';
}

export const ConfidenceBadge: React.FC<ConfidenceBadgeProps> = ({ score, level = 'high' }) => {
  const levelClass = 
    level === 'high' || score >= 85 ? 'text-[#14532D] dark:text-emerald-300 border-black dark:border-emerald-400 bg-[#DCFCE7] dark:bg-emerald-950/80' :
    level === 'medium' || score >= 60 ? 'text-[#713F12] dark:text-amber-300 border-black dark:border-amber-400 bg-[#FEF08A] dark:bg-amber-950/80' :
    'text-[#881337] dark:text-rose-300 border-black dark:border-rose-400 bg-[#FECDD3] dark:bg-rose-950/80';

  return (
    <span className={`font-mono text-[10px] font-bold uppercase px-2 py-0.5 border-2 shadow-[2px_2px_0px_0px_#000000] inline-flex items-center gap-1.5 ${levelClass}`}>
      <ShieldCheck className="h-3 w-3 stroke-[2.5]" /> {score}% {level}
    </span>
  );
};
