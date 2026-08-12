import React from 'react';
import styles from './TrustedMarquee.module.css';

const marqueeItems = [
  "WEB DEVELOPMENT",
  "MOBILE APPS",
  "AI CHATBOTS",
  "FIELD COLLECTION",
  "ENTERPRISE SOFTWARE",
  "CUSTOM DASHBOARDS",
  "AI AUTOMATION",
  "SAAS DEVELOPMENT",
  "CUSTOM SOFTWARE",
  "VIBE CODING",
  "AI AGENTS"
];

export const TrustedMarquee: React.FC = () => {
  // Combine items into a single string for repeating
  const content = marqueeItems.map((item, index) => (
    <React.Fragment key={index}>
      <span className={styles.item}>{item}</span>
      <span className={styles.separator}>|</span>
    </React.Fragment>
  ));

  return (
    <div className={styles.container}>
      <div className={styles.marqueeTrack}>
        <div className={styles.contentGroup}>
          {content}
        </div>
        <div className={styles.contentGroup}>
          {content}
        </div>
        {/* Triple for safety in large screens */}
        <div className={styles.contentGroup}>
          {content}
        </div>
        <div className={styles.contentGroup}>
          {content}
        </div>
      </div>
    </div>
  );
};

export default TrustedMarquee;
