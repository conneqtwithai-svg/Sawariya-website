import React from 'react';
import { motion } from 'framer-motion';
import styles from './HeroPortal.module.css';
import { HeroSurface } from './HeroSurface';
import { HeroContent } from './HeroContent';
import { GlassBorder } from './GlassBorder';
import { GlassReflection } from './GlassReflection';
import { GlassDepth } from './GlassDepth';

/**
 * HeroPortal
 * A cinematic glass portal containing the hero video.
 * All text overlays have been removed to focus on the visual experience.
 */
export const HeroPortal: React.FC = () => {
  return (
    <section className={styles.container}>
      <motion.div
        className={styles.wrapper}
        initial={{ opacity: 0, y: 40, scale: 0.94 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{
          duration: 1.8,
          ease: [0.16, 1, 0.3, 1],
        }}
      >
        <HeroSurface />
        <HeroContent />

        {/* Layered Architectural Details */}
        <GlassDepth />
        <GlassReflection />
        <GlassBorder />
      </motion.div>
    </section>
  );
};

HeroPortal.displayName = 'HeroPortal';
