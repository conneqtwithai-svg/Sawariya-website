import React from 'react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

interface DividerProps extends React.HTMLAttributes<HTMLDivElement> {
  orientation?: 'horizontal' | 'vertical';
  glow?: boolean;
}

export const Divider: React.FC<DividerProps> = ({
  className,
  orientation = 'horizontal',
  glow = false,
  ...props
}) => {
  return (
    <div
      className={cn(
        'bg-[var(--glass-border)]',
        orientation === 'horizontal' ? 'h-[1px] w-full' : 'h-full w-[1px]',
        glow && 'shadow-[0_0_10px_var(--accent-glow)] bg-[var(--accent-border)]',
        className
      )}
      {...props}
    />
  );
};
