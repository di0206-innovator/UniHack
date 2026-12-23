'use client';

import React from 'react';
import { ArrowRight, LucideIcon } from 'lucide-react';
import { Card } from './Card';

interface MetricTileProps {
  label: string;
  value: string | number;
  subValue?: string;
  icon: LucideIcon;
  accentColor?: 'amber' | 'emerald' | 'crimson';
  onClick?: () => void;
  actionText?: string;
}

export const MetricTile: React.FC<MetricTileProps> = ({
  label,
  value,
  subValue,
  icon: Icon,
  accentColor = 'amber',
  onClick,
  actionText
}) => {
  const colorMap = {
    amber: {
      text: 'text-[#92400E] dark:text-amber-400',
      badge: 'bg-[#FEF08A] dark:bg-amber-950/80 text-[#713F12] dark:text-amber-300 border-black dark:border-amber-500',
      iconBox: 'bg-[#FDE047] dark:bg-amber-950/80 text-black dark:text-amber-400 border-black dark:border-amber-500',
    },
    emerald: {
      text: 'text-[#065F46] dark:text-emerald-400',
      badge: 'bg-[#DCFCE7] dark:bg-emerald-950/80 text-[#14532D] dark:text-emerald-300 border-black dark:border-emerald-500',
      iconBox: 'bg-[#BBF7D0] dark:bg-emerald-950/80 text-black dark:text-emerald-400 border-black dark:border-emerald-500',
    },
    crimson: {
      text: 'text-[#9F1239] dark:text-rose-400',
      badge: 'bg-[#FECDD3] dark:bg-rose-950/80 text-[#881337] dark:text-rose-300 border-black dark:border-rose-500',
      iconBox: 'bg-[#FECDD3] dark:bg-rose-950/80 text-black dark:text-rose-400 border-black dark:border-rose-500',
    }
  };

  const styles = colorMap[accentColor];

  return (
    <Card onClick={onClick} hoverable={!!onClick} className="space-y-3 group">
      <div className="flex items-center justify-between gap-2 text-[10px] font-pixel uppercase tracking-wider text-zinc-700 dark:text-zinc-400">
        <span>{label}</span>
        <div className={`p-1.5 border-2 shadow-[2px_2px_0px_0px_#000000] ${styles.iconBox}`}>
          <Icon className="h-4 w-4 group-hover:scale-110 transition-transform" />
        </div>
      </div>

      <div className="flex items-baseline gap-2 pt-1 flex-wrap">
        <span className={`text-3xl font-bold font-mono tracking-tight ${styles.text}`}>{value}</span>
        {subValue && (
          <span className={`text-xs font-hand font-bold px-2 py-0.5 border-2 shadow-[2px_2px_0px_0px_#000000] -rotate-1 ${styles.badge}`}>
            {subValue}
          </span>
        )}
      </div>

      {actionText && (
        <div className={`text-[10px] font-pixel uppercase flex items-center justify-between pt-2.5 border-t-2 border-dashed border-black/20 dark:border-zinc-700 ${styles.text}`}>
          <span>{actionText}</span>
          <ArrowRight className="h-3.5 w-3.5 group-hover:translate-x-1 transition-transform" />
        </div>
      )}
    </Card>
  );
};
