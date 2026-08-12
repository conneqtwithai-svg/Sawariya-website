import React, { useEffect, useState } from 'react';
import { motion, useSpring, useTransform, animate } from 'framer-motion';
import styles from './Impact.module.css';

interface CounterProps {
  number: string;
  label: string;
  index: number;
}

const Counter: React.FC<CounterProps> = ({ number, label, index }) => {
  const [count, setCount] = useState(0);

  // Check if it's a numeric value for counting
  const isNumeric = !isNaN(parseInt(number)) && !number.includes('-');
  const targetNumber = isNumeric ? parseInt(number.replace('+', '')) : 0;

  return (
    <motion.div
      className={styles.card}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{
        opacity: 1,
        y: 0,
      }}
      onViewportEnter={() => {
        if (isNumeric) {
          animate(0, targetNumber, {
            duration: 2,
            ease: "easeOut",
            onUpdate: (latest) => setCount(Math.floor(latest))
          });
        }
      }}
      transition={{ duration: 0.8, delay: index * 0.1 }}
      viewport={{ once: true }}
    >
      <div className={styles.number}>
        {isNumeric ? `${count}${number.includes('+') ? '+' : ''}` : number}
      </div>
      <div className={styles.label}>{label}</div>
    </motion.div>
  );
};

export const Impact: React.FC = () => {
  const stats = [
    { number: "2024", label: "Foundation of Enterprise Journey" },
    { number: "3+", label: "Enterprise Partnerships" },
    { number: "6+", label: "Core Technology Services" },
    { number: "AI-FIRST", label: "Digital Transformation Focus" }
  ];

  return (
    <section className={styles.section}>
      <div className={styles.container}>
        <header className={styles.header}>
          <h2 className={styles.title}>OUR IMPACT</h2>
        </header>
        <div className={styles.grid}>
          {stats.map((stat, index) => (
            <Counter
              key={index}
              number={stat.number}
              label={stat.label}
              index={index}
            />
          ))}
        </div>
      </div>
    </section>
  );
};
