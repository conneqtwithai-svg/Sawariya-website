import React from 'react';
import { motion } from 'framer-motion';
import styles from './CTA.module.css';

export const CTA: React.FC = () => {
  return (
    <section className={styles.ctaSection}>
      <motion.div
        className={styles.ctaWrapper}
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
      >
        <h3 className={styles.ctaHeading}>Ready to Build Something Exceptional?</h3>
        <button className={styles.ctaButton}>
          Start Your Project →
        </button>
      </motion.div>
    </section>
  );
};

export default CTA;
