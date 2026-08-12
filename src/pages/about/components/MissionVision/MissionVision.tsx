import React from 'react';
import { motion } from 'framer-motion';
import { Target, Eye, ShieldCheck } from 'lucide-react';
import styles from './MissionVision.module.css';

export const MissionVision: React.FC = () => {
  return (
    <section className={styles.section}>
      <div className={styles.container}>
        <div className={styles.grid}>
          <motion.div
            className={styles.card}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <div className={styles.icon}><Target size={40} /></div>
            <h3 className={styles.title}>MISSION</h3>
            <p className={styles.text}>
              Building intelligent software that empowers businesses through automation and innovation.
            </p>
          </motion.div>

          <motion.div
            className={styles.card}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            viewport={{ once: true }}
          >
            <div className={styles.icon}><Eye size={40} /></div>
            <h3 className={styles.title}>VISION</h3>
            <p className={styles.text}>
              To become India's leading AI-first enterprise technology company.
            </p>
          </motion.div>

          <motion.div
            className={styles.card}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
          >
            <div className={styles.icon}><ShieldCheck size={40} /></div>
            <h3 className={styles.title}>VALUES</h3>
            <ul className={styles.valueList}>
              <li className={styles.valueItem}>Innovation</li>
              <li className={styles.valueItem}>Trust</li>
              <li className={styles.valueItem}>Quality</li>
              <li className={styles.valueItem}>Execution</li>
              <li className={styles.valueItem}>Long-Term Partnerships</li>
            </ul>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
