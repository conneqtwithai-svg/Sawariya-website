import React from 'react';
import { motion } from 'framer-motion';
import styles from './Partners.module.css';

import AIRTEL from '../../../../assets/images/AIRTEL.svg';
import RAILTEL from '../../../../assets/images/RAILTEL.svg';
import BACL from '../../../../assets/images/BACL.svg';

const partners = [
  { name: 'Airtel Payments Bank Ltd.', logo: AIRTEL },
  { name: 'RailTel Corporation of India Ltd.', logo: RAILTEL },
  { name: 'Bajaj Auto Credit Ltd.', logo: BACL }
];

export const Partners: React.FC = () => {
  return (
    <section className={styles.section}>
      <div className={styles.container}>
        <header className={styles.header}>
          <h2 className={styles.title}>OUR JOURNEY PARTNERS</h2>
          <p className={styles.subtitle}>Organizations that contributed to our enterprise growth.</p>
        </header>

        <div className={styles.logoGrid}>
          {partners.map((partner, index) => (
            <motion.div
              key={partner.name}
              className={styles.logoItem}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
            >
              <div className={styles.logoWrapper}>
                <img src={partner.logo} alt={partner.name} className={styles.logoImg} />
              </div>
              <span className={styles.companyName}>{partner.name}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
