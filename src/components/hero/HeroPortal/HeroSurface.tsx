import React from 'react';
import styles from './HeroPortal.module.css';
import { PortalVideo } from './PortalVideo';

/**
 * HeroSurface
 * Provides the glass base and video background for the cinematic portal.
 */
export const HeroSurface: React.FC = () => {
  return (
    <div className={styles.surface}>
      <PortalVideo />
    </div>
  );
};
