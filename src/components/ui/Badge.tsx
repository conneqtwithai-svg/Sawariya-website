import React from 'react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: 'primary' | 'outline' | 'glass';
}

export const Badge: React.FC<BadgeProps> = ({
  children,
  className,
  variant = 'primary',
  ...props
}) => {
  return (
    <span
      className={cn(
        'inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold tracking-wider uppercase',
        {
          'bg-[var(--accent)] text-[var(--bg-primary)]': variant === 'primary',
          'border border-[var(--accent-border)] text-[var(--accent)]': variant === 'outline',
          'bg-[var(--glass)] border border-[var(--glass-border)] text-[var(--text-secondary)]': variant === 'glass',
        },
        className
      )}
      {...props}
    >
      {children}
    </span>
  );
};
