import React, { useRef } from 'react';
import {
  motion,
  useSpring,
  useMotionValue,
  useTransform,
  useReducedMotion,
  useScroll,
  type Variants,
} from 'framer-motion';
import styles from './Mission.module.css';
import logo from '../../assets/images/logo.png';

const Marquee: React.FC = () => {
  const marqueeText = "OUR MISSION • OUR MISSION • OUR MISSION • OUR MISSION • OUR MISSION • ";
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.div
      className={styles.marqueeContainer}
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      transition={{ duration: 1 }}
      viewport={{ once: true }}
    >
      <motion.div
        className={styles.marqueeTrack}
        animate={shouldReduceMotion ? { x: "-50%" } : { x: ["-50%", "0%"] }}
        transition={{
          duration: 20,
          repeat: Infinity,
          ease: "linear"
        }}
      >
        <span className={styles.marqueeText}>{marqueeText}</span>
        <span className={styles.marqueeText}>{marqueeText}</span>
      </motion.div>
    </motion.div>
  );
};

const DigitalArchitecture: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  // Subtle parallax effect
  const yParallax = useTransform(scrollYProgress, [0, 1], [20, -20]);

  // Animation variants for the architectural lines
  const pathVariants: Variants = {
    hidden: { pathLength: 0, opacity: 0 },
    visible: (i: number) => ({
      pathLength: 1,
      opacity: 1,
      transition: {
        pathLength: { delay: 0.5 + i * 0.15, duration: 2, ease: "easeOut" },
        opacity: { delay: 0.5 + i * 0.15, duration: 0.4 }
      }
    })
  };

  // Animation variants for the intersection points
  const pointVariants: Variants = {
    hidden: { scale: 0, opacity: 0 },
    visible: (i: number) => ({
      scale: 1,
      opacity: 1,
      transition: { delay: 2.5 + i * 0.1, duration: 0.5, ease: "backOut" }
    })
  };

  return (
    <motion.div
      ref={containerRef}
      className={styles.architectureContainer}
      style={{ y: yParallax, x: "-50%" }}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-50px" }}
    >
      <svg width="440" height="140" viewBox="0 0 440 140" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ overflow: 'visible' }}>
        {/* Breathing Animation Group for Lines */}
        <motion.g
          animate={{ opacity: [0.7, 1, 0.7] }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        >
          {/* Main Architectural Lines - Neon Blue rgba(45, 107, 255, 0.75) */}
          <motion.path
            d="M40 110H400"
            stroke="rgba(45, 107, 255, 0.75)"
            strokeWidth="1.7"
            variants={pathVariants}
            custom={0}
            style={{ filter: 'drop-shadow(0 0 4px rgba(45, 107, 255, 0.35)) drop-shadow(0 0 10px rgba(45, 107, 255, 0.12))' }}
          />
          <motion.path
            d="M100 110V40"
            stroke="rgba(45, 107, 255, 0.75)"
            strokeWidth="1.7"
            variants={pathVariants}
            custom={1}
            style={{ filter: 'drop-shadow(0 0 4px rgba(45, 107, 255, 0.35)) drop-shadow(0 0 10px rgba(45, 107, 255, 0.12))' }}
          />
          <motion.path
            d="M340 110V70"
            stroke="rgba(45, 107, 255, 0.75)"
            strokeWidth="1.7"
            variants={pathVariants}
            custom={2}
            style={{ filter: 'drop-shadow(0 0 4px rgba(45, 107, 255, 0.35)) drop-shadow(0 0 10px rgba(45, 107, 255, 0.12))' }}
          />
          <motion.path
            d="M100 50H220L250 20H360"
            stroke="rgba(45, 107, 255, 0.75)"
            strokeWidth="1.7"
            variants={pathVariants}
            custom={3}
            style={{ filter: 'drop-shadow(0 0 4px rgba(45, 107, 255, 0.35)) drop-shadow(0 0 10px rgba(45, 107, 255, 0.12))' }}
          />

          {/* Architectural Modules & Secondary Details - rgba(45, 107, 255, 0.4) */}
          <motion.path
            d="M140 110V90H300V110"
            stroke="rgba(45, 107, 255, 0.4)"
            strokeWidth="1.5"
            variants={pathVariants}
            custom={4}
            style={{ filter: 'drop-shadow(0 0 4px rgba(45, 107, 255, 0.2))' }}
          />
          <motion.rect
            x="170" y="60" width="100" height="30"
            stroke="rgba(45, 107, 255, 0.4)"
            strokeWidth="1.5"
            variants={pathVariants}
            custom={5}
            style={{ filter: 'drop-shadow(0 0 4px rgba(45, 107, 255, 0.2))' }}
          />
          <motion.path
            d="M250 20V50"
            stroke="rgba(45, 107, 255, 0.4)"
            strokeWidth="1.5"
            variants={pathVariants}
            custom={6}
            style={{ filter: 'drop-shadow(0 0 4px rgba(45, 107, 255, 0.2))' }}
          />

          {/* Electric Blue Accents - #2D6BFF */}
          <motion.path
            d="M340 70H380V90"
            stroke="#2D6BFF"
            strokeOpacity="0.8"
            strokeWidth="1.7"
            variants={pathVariants}
            custom={7}
            style={{ filter: 'drop-shadow(0 0 8px rgba(45, 107, 255, 0.4))' }}
          />
          <motion.path
            d="M100 40L70 10"
            stroke="#2D6BFF"
            strokeOpacity="0.8"
            strokeWidth="1.7"
            variants={pathVariants}
            custom={8}
            style={{ filter: 'drop-shadow(0 0 8px rgba(45, 107, 255, 0.4))' }}
          />
        </motion.g>

        {/* Intersection Points / Nodes */}
        {/* Electric blue: #2D6BFF, Soft violet: #6C4CFF, Warm orange: #FF7A2F, Soft gold: #FFB800 */}
        <motion.circle cx="40" cy="110" r="3" fill="#2D6BFF" variants={pointVariants} custom={0} style={{ filter: 'drop-shadow(0 0 4px #2D6BFF)' }} />
        <motion.circle cx="400" cy="110" r="3" fill="#6C4CFF" variants={pointVariants} custom={1} style={{ filter: 'drop-shadow(0 0 4px #6C4CFF)' }} />
        <motion.circle cx="100" cy="110" r="4" fill="#2D6BFF" variants={pointVariants} custom={2} style={{ filter: 'drop-shadow(0 0 6px #2D6BFF)' }} />
        <motion.circle cx="340" cy="110" r="4" fill="#FF7A2F" variants={pointVariants} custom={3} style={{ filter: 'drop-shadow(0 0 6px #FF7A2F)' }} />
        <motion.circle cx="100" cy="40" r="3" fill="#FFB800" variants={pointVariants} custom={4} style={{ filter: 'drop-shadow(0 0 4px #FFB800)' }} />
        <motion.circle cx="250" cy="20" r="4" fill="#2D6BFF" variants={pointVariants} custom={5} style={{ filter: 'drop-shadow(0 0 6px #2D6BFF)' }} />
        <motion.circle cx="360" cy="20" r="3" fill="#6C4CFF" variants={pointVariants} custom={6} style={{ filter: 'drop-shadow(0 0 4px #6C4CFF)' }} />
        <motion.circle cx="380" cy="90" r="3" fill="#FF7A2F" variants={pointVariants} custom={7} style={{ filter: 'drop-shadow(0 0 4px #FF7A2F)' }} />
        <motion.circle cx="70" cy="10" r="3" fill="#FFB800" variants={pointVariants} custom={8} style={{ filter: 'drop-shadow(0 0 4px #FFB800)' }} />
        <motion.circle cx="220" cy="50" r="3" fill="#6C4CFF" variants={pointVariants} custom={9} style={{ filter: 'drop-shadow(0 0 4px #6C4CFF)' }} />
      </svg>
    </motion.div>
  );
};

const FuturisticVisual: React.FC = () => {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const handleMouseMove = (e: React.MouseEvent) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    mouseX.set(x);
    mouseY.set(y);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  const springConfig = { stiffness: 150, damping: 20 };
  const rotateX = useSpring(useTransform(mouseY, [-250, 250], [10, -10]), springConfig);
  const rotateY = useSpring(useTransform(mouseX, [-250, 250], [-10, 10]), springConfig);
  const translateX = useSpring(useTransform(mouseX, [-250, 250], [-15, 15]), springConfig);
  const translateY = useSpring(useTransform(mouseY, [-250, 250], [-15, 15]), springConfig);
  const scale = useSpring(1, springConfig);

  return (
    <div
      className={styles.visualContainer}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onMouseEnter={() => scale.set(1.05)}
      onMouseUp={() => scale.set(1)}
    >
      <motion.div
        className={styles.logoShadow}
        style={{
          x: translateX,
          z: -100
        }}
        animate={{
          scale: [1, 1.1, 1],
          opacity: [0.15, 0.2, 0.15]
        }}
        transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
      />

      <motion.div
        className={styles.logoWrapper}
        style={{
          rotateX,
          rotateY,
          x: translateX,
          y: translateY,
          scale
        }}
        animate={{
          y: [0, -8, 0],
          rotateX: [0, 2, 0],
          rotateY: [0, -2, 0]
        }}
        transition={{
          y: { duration: 7, repeat: Infinity, ease: "easeInOut" },
          rotateX: { duration: 8, repeat: Infinity, ease: "easeInOut" },
          rotateY: { duration: 6, repeat: Infinity, ease: "easeInOut" }
        }}
      >
        <div className={styles.logoMotionContainer}>
          <div
            className={styles.logoImage}
            style={{
              maskImage: `url(${logo})`,
              WebkitMaskImage: `url(${logo})`
            }}
          />
          <div
            className={styles.logoHighlight}
            style={{
              maskImage: `url(${logo})`,
              WebkitMaskImage: `url(${logo})`
            }}
          />
        </div>
      </motion.div>
      <DigitalArchitecture />
    </div>
  );
};

export const Mission: React.FC = () => {
  return (
    <section className={styles.section} id="mission">
      <Marquee />

      <motion.div
        className={styles.cardWrapper}
        initial={{ opacity: 0, y: 60, scale: 0.9 }}
        whileInView={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        viewport={{ once: true, margin: "-100px" }}
      >
        <div className={styles.card}>
          <div className={styles.leftSide}>
            <FuturisticVisual />
          </div>

          <div className={styles.rightSide}>
            <motion.h2
              className={styles.cardHeading}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              viewport={{ once: true }}
            >
              WE BUILD DIGITAL EXPERIENCES THAT MATTER
            </motion.h2>

            <div className={styles.missionText}>
              <motion.p
                className={styles.paragraph}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.4 }}
                viewport={{ once: true }}
              >
                We are at the forefront of <span className={styles.highlight}>innovation</span>, architecting sophisticated <span className={styles.highlight}>AI</span> solutions that redefine the digital landscape. Our purpose is to bridge the gap between complexity and elegance.
              </motion.p>

              <motion.p
                className={styles.paragraph}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.6 }}
                viewport={{ once: true }}
              >
                By engineering <span className={styles.highlight}>scalable software</span> and high-end <span className={styles.highlight}>premium UI/UX</span>, we ensure that every interaction is meaningful. We believe in the power of design to drive <span className={styles.highlight}>customer success</span>.
              </motion.p>

              <motion.p
                className={styles.paragraph}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.8 }}
                viewport={{ once: true }}
              >
                Our commitment to <span className={styles.highlight}>long-term partnerships</span> is built on a foundation of excellence and transparency. We don't just build products; we build the <span className={styles.highlight}>future</span> of your brand.
              </motion.p>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
};

export default Mission;
