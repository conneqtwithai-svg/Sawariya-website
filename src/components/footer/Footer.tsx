import React from 'react';
import { motion, type Variants } from 'framer-motion';
import {
  Linkedin,
  Github,
  Instagram,
  Mail
} from 'lucide-react';
import styles from './Footer.module.css';
import SSELogo from "../../assets/images/SSEWHITE.svg";

export const Footer: React.FC = () => {
  const displayYear = 2026;

  const containerVariants: Variants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        ease: [0.23, 1, 0.32, 1],
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 10 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5 }
    }
  };

  return (
    <footer className={styles.footer}>
      <div className={styles.background} />

      <div className={styles.container}>
        <div className={styles.divider}>
          <div className={styles.dividerLight} />
        </div>

        <motion.div
          className={styles.mainGrid}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={containerVariants}
        >
          {/* Left: Logo & Description */}
          <motion.div className={styles.brandCol} variants={itemVariants}>
            <img
              src={SSELogo}
              alt="Shri Sawariya Enterprises"
              className={styles.logo}
            />
            <p className={styles.brandDesc}>
              Building AI-powered software,<br />
              Enterprise SaaS and intelligent automation.
            </p>
          </motion.div>

          {/* Center Column 1: Company */}
          <motion.div className={styles.linkCol} variants={itemVariants}>
            <h4 className={styles.colHeading}>Company</h4>
            <div className={styles.linkList}>
              <a href="/about" className={styles.footerLink}>About</a>
              <a href="#portfolio" className={styles.footerLink}>Portfolio</a>
              <a href="#services" className={styles.footerLink}>Services</a>
              <a href="#contact" className={styles.footerLink}>Contact</a>
            </div>
          </motion.div>

          {/* Center Column 2: Solutions */}
          <motion.div className={styles.linkCol} variants={itemVariants}>
            <h4 className={styles.colHeading}>Solutions</h4>
            <div className={styles.linkList}>
              <a href="#" className={styles.footerLink}>AI Automation</a>
              <a href="#" className={styles.footerLink}>Enterprise SaaS</a>
              <a href="#" className={styles.footerLink}>Web & Mobile</a>
              <a href="#" className={styles.footerLink}>Custom Software</a>
            </div>
          </motion.div>

          {/* Center Column 3: Resources */}
          <motion.div className={styles.linkCol} variants={itemVariants}>
            <h4 className={styles.colHeading}>Resources</h4>
            <div className={styles.linkList}>
              <a href="/privacy" className={styles.footerLink}>Privacy Policy</a>
              <a href="/terms" className={styles.footerLink}>Terms</a>
              <a href="/cookies" className={styles.footerLink}>Cookies</a>
              <a href="#" className={styles.footerLink}>Support</a>
            </div>
          </motion.div>

          {/* Right: Social Icons */}
          <motion.div className={styles.socialCol} variants={itemVariants}>
            <a href="#" className={styles.socialIcon} aria-label="LinkedIn">
              <Linkedin size={18} />
            </a>
            <a href="#" className={styles.socialIcon} aria-label="GitHub">
              <Github size={18} />
            </a>
            <a href="#" className={styles.socialIcon} aria-label="Instagram">
              <Instagram size={18} />
            </a>
            <a href="mailto:contact@sse.ai" className={styles.socialIcon} aria-label="Email">
              <Mail size={18} />
            </a>
          </motion.div>
        </motion.div>

        {/* Bottom Bar */}
        <motion.div
          className={styles.bottomBar}
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.5, duration: 1 }}
          viewport={{ once: true }}
        >
          <div className={styles.bottomLeft}>
            © {displayYear} Shri Sawariya Enterprises
          </div>
          <div className={styles.bottomCenter}>
            Built with Precision.
          </div>
          <div className={styles.bottomRight}>
            Made in India 🇮🇳
          </div>
        </motion.div>
      </div>
    </footer>
  );
};
