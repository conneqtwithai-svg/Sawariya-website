import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Navbar } from '../../components/navigation/Navbar';
import { Footer } from '../../components/footer/Footer';
import styles from './NotFound.module.css';

const NotFound: React.FC = () => {
  return (
    <div className={styles.page}>
      <Navbar />

      <div className={styles.visualContainer}>
        <div className={styles.grid} />
        <div className={styles.glow} />
      </div>

      <main className={styles.content}>
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className={styles.errorCode}
        >
          404
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.8 }}
          className={styles.title}
        >
          Signal Lost.
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4, duration: 0.8 }}
          className={styles.subtitle}
        >
          The digital path you're looking for doesn't exist.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.8 }}
          className={styles.actions}
        >
          <Link to="/" className={styles.primaryBtn}>
            Return Home
          </Link>
          <a href="/#contact" className={styles.secondaryBtn}>
            Contact Us
          </a>
        </motion.div>
      </main>

      <Footer />
    </div>
  );
};

export default NotFound;
