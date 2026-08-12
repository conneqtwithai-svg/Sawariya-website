import React from 'react';
import { motion } from 'framer-motion';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  isMagnetic?: boolean;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = 'primary', size = 'md', isMagnetic = false, ...props }, ref) => {
    const baseStyles = 'inline-flex items-center justify-center rounded-[var(--radius-md)] font-medium transition-colors focus-visible:outline-none disabled:pointer-events-none disabled:opacity-50';

    const variants = {
      primary: 'bg-[var(--accent)] text-[var(--bg-primary)] hover:bg-[var(--accent)]/90',
      secondary: 'bg-[var(--surface)] text-[var(--text-primary)] hover:bg-[var(--surface)]/80 border border-[var(--glass-border)]',
      outline: 'border border-[var(--accent-border)] text-[var(--text-primary)] hover:bg-[var(--accent)]/10',
      ghost: 'text-[var(--text-primary)] hover:bg-[var(--glass)]',
    };

    const sizes = {
      sm: 'h-9 px-3 text-xs',
      md: 'h-11 px-6 text-sm',
      lg: 'h-14 px-8 text-base uppercase tracking-wider',
    };

    const content = (
      <button
        ref={ref}
        className={cn(baseStyles, variants[variant], sizes[size], className)}
        {...props}
      />
    );

    if (isMagnetic) {
      return (
        <motion.div
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          style={{ display: 'inline-block' }}
        >
          {content}
        </motion.div>
      );
    }

    return content;
  }
);

Button.displayName = 'Button';
