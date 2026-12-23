'use client';

import React from 'react';

interface CardProps {
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
  hoverable?: boolean;
  variant?: 'flat' | 'sunken';
}

export const Card: React.FC<CardProps> = ({ 
  children, 
  className = '', 
  onClick, 
  hoverable = false,
  variant = 'flat'
}) => {
  const baseStyle = variant === 'sunken' 
    ? 'bg-[#F4F2EA] dark:bg-[#09090b] border-2 border-black dark:border-zinc-700 shadow-[inset_2px_2px_0px_0px_rgba(0,0,0,0.08)] dark:shadow-[inset_2px_2px_0px_0px_rgba(0,0,0,0.6)]' 
    : 'bg-white dark:bg-[#18181b] border-2 border-black dark:border-zinc-700 shadow-[4px_4px_0px_0px_#000000]';

  return (
    <div
      onClick={onClick}
      className={`${baseStyle} p-5 transition-all ${
        hoverable ? 'hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[6px_6px_0px_0px_#000000] hover:border-[#FDE047] dark:hover:border-amber-400 cursor-pointer' : ''
      } ${className}`}
    >
      {children}
    </div>
  );
};
