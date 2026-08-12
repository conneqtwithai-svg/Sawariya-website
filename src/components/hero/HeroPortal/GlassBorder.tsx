import React from 'react';
import styles from './HeroPortal.module.css';

export const GlassBorder: React.FC = () => {
  return (
    <>
      <div className={styles.border} />
      <div className={styles.edgeHighlight} />
    </>
  );
};
