import React from 'react';
import { motion, type Variants } from 'framer-motion';
import styles from './HeroContent.module.css';

/**
 * HeroContent
 * Premium typography and call-to-action overlay for the Hero section.
 * Aligned to the left side of the cinematic portal.
 */
export const HeroContent: React.FC = () => {
  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.12,
        delayChildren: 0,
      },
    },
  };

  const lineVariants: Variants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 1,
        ease: [0.16, 1, 0.3, 1], // easeOutExpo
      },
    },
  };

  const fadeUpVariants: Variants = {
    hidden: { opacity: 0, y: 30 },
    visible: (delay: number) => ({
      opacity: 1,
      y: 0,
      transition: {
        duration: 1,
        delay,
        ease: [0.16, 1, 0.3, 1],
      },
    }),
  };

  const handleScroll = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className={styles.container}>
      {/* Main Heading */}
      <motion.div
        className={styles.heading}
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        <motion.span variants={lineVariants} className={styles.line}>
          WE BUILD
        </motion.span>
        <motion.span
          variants={lineVariants}
          className={`${styles.line} ${styles.gradient}`}
        >
          INTELLIGENT
        </motion.span>
        <motion.span variants={lineVariants} className={styles.line}>
          DIGITAL
        </motion.span>
        <motion.span variants={lineVariants} className={styles.line}>
          EXPERIENCES
        </motion.span>
      </motion.div>

      {/* Description */}
      <motion.p
        className={styles.description}
        variants={fadeUpVariants}
        custom={0.4}
        initial="hidden"
        animate="visible"
      >
        We create AI-powered SaaS platforms, cinematic websites,
        intelligent automation systems, and enterprise software
        engineered for modern businesses.
      </motion.p>

      {/* Buttons */}
      <motion.div
        className={styles.buttonGroup}
        variants={fadeUpVariants}
        custom={0.6}
        initial="hidden"
        animate="visible"
      >
        <motion.button
          className={styles.primaryButton}
          whileHover={{ scale: 1.04 }}
          whileTap={{ scale: 0.98 }}
          transition={{ type: 'spring', stiffness: 400, damping: 10 }}
          onClick={() => handleScroll('contact')}
        >
          Start Your Project
        </motion.button>
        <motion.button
          className={styles.secondaryButton}
          whileHover={{ backgroundColor: 'rgba(255, 255, 255, 0.08)' }}
          whileTap={{ scale: 0.98 }}
          onClick={() => handleScroll('portfolio')}
        >
          View Portfolio
        </motion.button>
      </motion.div>
    </div>
  );
};
