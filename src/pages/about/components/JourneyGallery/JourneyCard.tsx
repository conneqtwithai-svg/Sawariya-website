import React from 'react';
import styles from './JourneyCard.module.css';

interface JourneyCardProps {
  year: string;
  title: string;
  description: string;
  image: string;
}

export const JourneyCard: React.FC<JourneyCardProps> = ({ year, title, description, image }) => {
  return (
    <div className={styles.card}>
      <div className={styles.imageBox}>
        <img src={image} alt={title} className={styles.image} />
      </div>
      <div className={styles.content}>
        <span className={styles.year}>{year}</span>
        <h3 className={styles.title}>{title}</h3>
        <p className={styles.description}>{description}</p>
      </div>
    </div>
  );
};
