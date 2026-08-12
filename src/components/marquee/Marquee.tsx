import React from 'react';
import styles from './Marquee.module.css';

const MarqueeStrip = ({
  text,
  className,
  speed = "25s"
}: {
  text: string;
  className: string;
  speed?: string;
}) => {
  // Triple the text to ensure it covers the screen and loops seamlessly
  const content = `${text} • ${text} • ${text} • `;

  return (
    <div className={className}>
      <div className={styles.marqueeContent} style={{ animationDuration: speed }}>
        <span className={styles.text}>{content}</span>
        <span className={styles.text}>{content}</span>
      </div>
    </div>
  );
};

export const Marquee: React.FC = () => {
  const firstStripText = "SHRI SAWARIYA ENTERPRISES • BUILDING THE FUTURE OF BUSINESS WITH AI";
  const secondStripText = "AI AUTOMATION • VIBE CODING • WEB & APP DEVELOPMENT • AI CHATBOTS • SAAS PLATFORMS • ERP SOLUTIONS • FIELD COLLECTION SERVICES";

  return (
    <section className={styles.container}>
      <div className={styles.marqueeWrapper}>
        <MarqueeStrip
          text={firstStripText}
          className={styles.stripOne}
          speed="25s"
        />
      </div>
      <div className={styles.marqueeWrapper}>
        <MarqueeStrip
          text={secondStripText}
          className={styles.stripTwo}
          speed="25s"
        />
      </div>
    </section>
  );
};

Marquee.displayName = 'Marquee';
