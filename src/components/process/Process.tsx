import React, { useRef } from 'react';
import { motion, useScroll, useTransform, useSpring } from 'framer-motion';
import styles from './Process.module.css';
import strategyImage from '../../components/process/strategy.png';
import designImage from '../../components/process/design.png';
import developmentImage from '../../components/process/development.png';
import testingImage from'../../components/process/testing.png';
interface ProcessStep {
  number: string;
  title: string;
  description: string;
  image: string;
}

const steps: ProcessStep[] = [
  {
    number: "01",
    title: "Discovery",
    description: "We dive deep into your brand, goals, and audience to uncover the unique opportunities that will define our strategy and creative direction.",
    image: "https://images.unsplash.com/photo-1559028012-481c04fa702d?auto=format&fit=crop&q=80&w=1000"
  },
  {
    number: "02",
    title: "Strategy",
    description: "Mapping out the technical architecture and user journeys that ensure your product isn't just beautiful, but engineered for maximum performance and conversion.",
    image: strategyImage,
  },
  {
    number: "03",
    title: "Design",
    description: "Crafting high-fidelity, cinematic interfaces that blend aesthetic excellence with intuitive UX, creating a premium digital presence for your brand.",
    image: designImage,
  },
  {
    number: "04",
    title: "Development",
    description: "Translating designs into pixel-perfect, scalable code using modern technologies like React, Framer Motion, and robust cloud infrastructures.",
    image: developmentImage,
  },
  {
    number: "05",
    title: "Testing",
    description: "Rigorous quality assurance and performance optimization across all devices and browsers, ensuring a flawless experience for every user.",
    image: testingImage,
  },
  {
    number: "06",
    title: "Launch",
    description: "Seamless deployment followed by continuous monitoring and optimization to ensure your platform remains at the cutting edge of digital innovation.",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=1000"
  }
];

const ProcessCard: React.FC<{ step: ProcessStep; index: number }> = ({ step, index }) => {
  const containerRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "start start"]
  });

  // Main Card Animations: Slide upward from bottom to sticky position
  const y = useTransform(scrollYProgress, [0, 1], [800, 0]);
  const opacity = useTransform(scrollYProgress, [0, 0.3, 1], [0, 1, 1]);
  const scale = useTransform(scrollYProgress, [0.7, 1], [0.95, 1]);

  // Smooth easing using physics-based Spring for a premium feel
  const smoothY = useSpring(y, { stiffness: 70, damping: 25 });
  const smoothScale = useSpring(scale, { stiffness: 70, damping: 25 });

  // Floating Media Card Animations: Attached to parent but with micro-motion
  const mediaOpacity = useTransform(scrollYProgress, [0.5, 0.8], [0, 1]);
  const mediaScale = useTransform(scrollYProgress, [0.6, 1], [0.85, 1]);
  const mediaYOffset = useTransform(scrollYProgress, [0.6, 1], [60, 0]);
  const mediaRotate = useTransform(scrollYProgress, [0.6, 1], [2, 0]);

  // Shadow increase on active for visual depth during slide
  const mediaShadow = useTransform(
    scrollYProgress,
    [0.6, 1],
    ["0 10px 30px rgba(0,0,0,0.05)", "0 30px 70px rgba(0,0,0,0.2)"]
  );

  return (
    <div
      ref={containerRef}
      className={styles.cardWrapper}
      style={{
          top: "8vh",
          zIndex: index + 1
      }}
    >
      <motion.div
        className={styles.card}
        style={{
          scale: smoothScale,
          opacity,
          y: smoothY,
          translateZ: 0, // Force GPU acceleration
        }}
      >
        <div className={styles.cardContent}>
          <span className={styles.cardNumber}>{step.number}</span>
          <h3 className={styles.cardHeading}>{step.title}</h3>
          <p className={styles.cardDescription}>{step.description}</p>
        </div>

        {/* Floating Media Card */}
        <motion.div
          className={styles.mediaCard}
          style={{
            opacity: mediaOpacity,
            scale: mediaScale,
            y: mediaYOffset,
            rotate: mediaRotate,
            boxShadow: mediaShadow,
            zIndex: index + 2
          }}
        >
          <div className={styles.imageArea}>
            <img src={step.image} alt={step.title} className={styles.image} />
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
};

export const Process: React.FC = () => {
  return (
    <section className={styles.section} id="process">
      <div className={styles.container}>
        <header className={styles.header}>
          <motion.span
            className={styles.label}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 0.5, y: 0 }}
            transition={{ duration: 0.6, ease: [0.23, 1, 0.32, 1] }}
          >
            Our Methodology
          </motion.span>
          <motion.h2
            className={styles.title}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1, ease: [0.23, 1, 0.32, 1] }}
          >
            The Process
          </motion.h2>
        </header>

        <div className={styles.stackContainer}>
          {steps.map((step, index) => (
            <ProcessCard
              key={step.number}
              step={step}
              index={index}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Process;
