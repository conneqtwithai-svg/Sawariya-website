import React from 'react';
import { motion } from "framer-motion";
import type { HTMLMotionProps } from "framer-motion";
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

interface HeadingProps extends Omit<HTMLMotionProps<'h1'>, 'children'> {
  as?: 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6';
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl' | '2xl' | 'display';
  children: React.ReactNode;
}

export const Heading: React.FC<HeadingProps> = ({
  children,
  className,
  as: Component = 'h2',
  size = 'md',
  ...props
}) => {
  const sizes = {
    xs: 'text-[var(--text-lg)]',
    sm: 'text-[var(--text-xl)]',
    md: 'text-[var(--text-2xl)]',
    lg: 'text-[var(--text-3xl)]',
    xl: 'text-[var(--text-4xl)]',
    '2xl': 'text-[var(--text-5xl)]',
    display: 'text-[var(--text-display)]',
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8, ease: [0.215, 0.61, 0.355, 1] }}
    >
      <Component
        className={cn(
          'font-heading font-bold leading-tight tracking-tight',
          sizes[size],
          className
        )}
        {...props}
      >
        {children}
      </Component>
    </motion.div>
  );
};
