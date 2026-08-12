import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Logo from '../../assets/images/SSEWHITE.svg';
import styles from './Loader.module.css';

interface LoaderProps {
  isLoading: boolean;
}

const Loader: React.FC<LoaderProps> = ({ isLoading }) => {
  return (
    <AnimatePresence>
      {isLoading && (
        <motion.div
          className={styles.loaderOverlay}
          initial={{ opacity: 1 }}
          exit={{
            opacity: 0,
            transition: { duration: 0.8, ease: [0.23, 1, 0.32, 1] }
          }}
        >
          <div className={styles.loaderContent}>
            <motion.div
              className={styles.logoWrapper}
              initial={{ opacity: 0, scale: 0.85, filter: 'blur(8px)' }}
              animate={{
                opacity: 1,
                scale: 1,
                filter: 'blur(0px)',
                transition: { duration: 1, ease: [0.23, 1, 0.32, 1] }
              }}
              exit={{
                opacity: 0,
                scale: 1.1,
                filter: 'blur(10px)',
                transition: { duration: 0.6, ease: [0.23, 1, 0.32, 1] }
              }}
            >
              <img
                src={Logo}
                alt="Shri Sawariya Enterprises"
                className={styles.loaderLogo}
              />
              <div className={styles.glowEffect} />
            </motion.div>

            <motion.div
              className={styles.indicatorWrapper}
              initial={{ opacity: 0 }}
              animate={{
                opacity: 1,
                transition: { delay: 0.5, duration: 0.5 }
              }}
            >
              <div className={styles.loadingBar}>
                <motion.div
                  className={styles.loadingProgress}
                  animate={{
                    x: ['-100%', '100%']
                  }}
                  transition={{
                    duration: 1.5,
                    repeat: Infinity,
                    ease: "easeInOut"
                  }}
                />
              </div>
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default Loader;
