import React from 'react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

interface SectionProps extends React.HTMLAttributes<HTMLElement> {
  as?: React.ElementType;
  padding?: 'none' | 'sm' | 'md' | 'lg';
}

export const Section: React.FC<SectionProps> = ({
  children,
  className,
  as: Component = 'section',
  padding = 'md',
  ...props
}) => {
  return (
    <Component
      className={cn(
        'relative w-full',
        {
          'py-0': padding === 'none',
          'py-8 md:py-16': padding === 'sm',
          'py-16 md:py-[var(--section-padding)]': padding === 'md',
          'py-24 md:py-48': padding === 'lg',
        },
        className
      )}
      {...props}
    >
      {children}
    </Component>
  );
};
