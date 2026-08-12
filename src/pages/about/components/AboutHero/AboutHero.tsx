import React from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import styles from './AboutHero.module.css';
import { ParticleNetwork } from "../particle-network/ParticleNetwork";

export const AboutHero: React.FC = () => {
  const { scrollY } = useScroll();
  const y1 = useTransform(scrollY, [0, 500], [0, 150]);
  const opacity = useTransform(scrollY, [0, 400], [1, 0]);

  return (
    <section className={styles.hero}>
      <div className={styles.background}>
        <ParticleNetwork />
      </div>

      <div className={styles.container}>
        <motion.div
          className={styles.content}
          initial={{ opacity: 0, x: -60 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
          style={{ y: y1, opacity }}
        >
          <motion.span
            className={styles.eyebrow}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            ABOUT US
          </motion.span>
          <h1 className={styles.title}>
            SHRI SAWARIYA<br />ENTERPRISES
          </h1>
          <h2 className={styles.subtitleTitle}>
            Engineering Tomorrow's<br />Digital Enterprises
          </h2>
          <p className={styles.subtitle}>
            Creating AI-powered software, enterprise platforms and automation that transform businesses.
          </p>
        </motion.div>

        <motion.div
          className={styles.visualWrapper}
          initial={{ opacity: 0, x: 60 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
        >
          <div className={styles.cardContainer}>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
