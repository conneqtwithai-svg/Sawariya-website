import React from 'react';
import styles from './HeroPortal.module.css';

export const GlassDepth: React.FC = () => {
  return (
    <>
      <div className={styles.thickness} />
      <div className={styles.depth} />
    </>
  );
};
