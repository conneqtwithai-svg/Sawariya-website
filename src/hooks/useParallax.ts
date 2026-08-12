import { useScroll, useTransform, useSpring, MotionValue } from 'framer-motion';

export const useParallax = (value: MotionValue<number>, distance: number) => {
  return useTransform(value, [0, 1], [-distance, distance]);
};

export const useScrollParallax = (distance: number = 100) => {
  const { scrollYProgress } = useScroll();
  const y = useTransform(scrollYProgress, [0, 1], [0, distance]);
  return useSpring(y, { stiffness: 100, damping: 30 });
};
