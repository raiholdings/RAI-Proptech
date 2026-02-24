import React from 'react';
import { cn } from '@/src/lib/utils';

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  hoverable?: boolean;
}

export const Card = ({ className, children, hoverable, ...props }: CardProps) => {
  return (
    <div
      className={cn(
        'rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-all',
        hoverable && 'hover:shadow-md hover:border-brand-200 cursor-pointer',
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
};
