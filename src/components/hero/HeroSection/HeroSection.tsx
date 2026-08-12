import React from 'react';
import styles from './HeroSection.module.css';

interface HeroSectionProps {
  children: React.ReactNode;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ children }) => {
  return (
    <section className={styles.section}>
      {children}
    </section>
  );
};

HeroSection.displayName = 'HeroSection';
