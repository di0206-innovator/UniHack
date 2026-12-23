'use client';

import React from 'react';
import { LucideIcon } from 'lucide-react';

interface PageHeaderProps {
  category: string;
  title: string;
  subtitle: string;
  icon: LucideIcon;
  actions?: React.ReactNode;
}

export const PageHeader: React.FC<PageHeaderProps> = ({
  category,
  title,
  subtitle,
  icon: Icon,
  actions
}) => {
  return (
    <div className="bg-white dark:bg-[#18181b] border-2 border-black dark:border-zinc-700 shadow-[4px_4px_0px_0px_#000000] flex flex-col md:flex-row md:items-center justify-between gap-4 p-6">
      <div>
        <div className="flex items-center gap-2 text-[#92400E] dark:text-amber-400 font-pixel text-[10px] uppercase tracking-wider mb-2">
          <div className="p-1.5 bg-[#FDE047] text-black border-2 border-black shadow-[2px_2px_0px_0px_#000000]">
            <Icon className="h-4 w-4 stroke-[2.5]" />
          </div>
          <span className="bg-[#FEF08A] dark:bg-amber-950/70 text-[#713F12] dark:text-amber-300 border border-black/30 dark:border-amber-500/40 px-2 py-0.5">
            {category}
          </span>
        </div>
        <h1 className="text-xl md:text-2xl font-pixel uppercase tracking-tight text-zinc-950 dark:text-zinc-100">{title}</h1>
        <p className="text-base font-hand font-semibold text-zinc-700 dark:text-zinc-300 mt-1 max-w-2xl leading-snug">{subtitle}</p>
      </div>

      {actions && (
        <div className="flex items-center gap-3">
          {actions}
        </div>
      )}
    </div>
  );
};
