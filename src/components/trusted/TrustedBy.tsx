import React from 'react';
import { motion } from 'framer-motion';
import styles from './TrustedBy.module.css';

// Importing SVG logos from src/assets/images
import BACL from '../../assets/images/BACL.svg';
import RAILTEL from '../../assets/images/RAILTEL.svg';
import GEM from '../../assets/images/GEM.svg';
import AIRTEL from '../../assets/images/AIRTEL.svg';
import REDIT from '../../assets/images/REDIT.svg';
import HUBSPOT from '../../assets/images/HUBSPOT.svg';

const clientLogos = [
  { name: 'Bajaj Auto Credit Ltd', logo: BACL },
  { name: 'RailTel India Corporation', logo: RAILTEL },
  { name: 'GeM India', logo: GEM },
  { name: 'Airtel Payments Bank', logo: AIRTEL },
  { name: 'Reddit', logo: REDIT },
  { name: 'HubSpot', logo: HUBSPOT }
];

export const TrustedBy: React.FC = () => {
  return (
    <section className={styles.section}>
      <div className={styles.radialGlow} />

      <div className={styles.container}>
        <header className={styles.header}>
          <motion.span
            className={styles.eyebrow}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            TRUSTED BY
          </motion.span>
          <motion.h2
            className={styles.mainHeading}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            viewport={{ once: true }}
          >
            Industry Leaders Worldwide
          </motion.h2>
          <motion.p
            className={styles.subHeading}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
          >
            Organizations that trust Shri Sawariya Enterprises to build AI-powered digital products, enterprise software and automation systems.
          </motion.p>
        </header>

        <div className={styles.logoGrid}>
          {clientLogos.map((client, index) => (
            <motion.div
              key={client.name}
              className={styles.logoWrapper}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: index * 0.08 }}
              viewport={{ once: true }}
            >
              <div className={styles.logoIcon}>
                <img
                  src={client.logo}
                  alt={client.name}
                  className={styles.clientLogoImg}
                />
              </div>
              <span className={styles.companyName}>{client.name}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TrustedBy;
