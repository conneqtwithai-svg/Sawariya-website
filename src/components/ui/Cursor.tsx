import React, { useEffect, useRef } from 'react';
import { motion, useSpring, useMotionValue } from 'framer-motion';
import { useCursorContext } from '../../contexts/CursorContext';

export const Cursor: React.FC = () => {
  const { cursorType, cursorText } = useCursorContext();
  const cursorRef = useRef<HTMLDivElement>(null);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springConfig = { damping: 25, stiffness: 150 };
  const springX = useSpring(mouseX, springConfig);
  const springY = useSpring(mouseY, springConfig);

  useEffect(() => {
    const moveCursor = (e: MouseEvent) => {
      mouseX.set(e.clientX - 16);
      mouseY.set(e.clientY - 16);
    };

    window.addEventListener('mousemove', moveCursor);
    return () => window.removeEventListener('mousemove', moveCursor);
  }, [mouseX, mouseY]);

  const variants = {
    default: {
      scale: 1,
      backgroundColor: 'var(--accent)',
    },
    hover: {
      scale: 2,
      backgroundColor: 'var(--accent)',
      mixBlendMode: 'difference' as const,
    },
    text: {
      scale: 3,
      backgroundColor: 'white',
      mixBlendMode: 'difference' as const,
    },
    pointer: {
      scale: 1.5,
      border: '1px solid var(--accent)',
      backgroundColor: 'transparent',
    },
    hidden: {
      scale: 0,
      opacity: 0,
    },
  };

  return (
    <motion.div
      ref={cursorRef}
      className="pointer-events-none fixed left-0 top-0 z-[9999] flex h-8 w-8 items-center justify-center rounded-full"
      style={{
        x: springX,
        y: springY,
      }}
      variants={variants}
      animate={cursorType}
      transition={{ type: 'spring', damping: 20, stiffness: 150, mass: 0.5 }}
    >
      {cursorText && (
        <span className="text-[4px] font-bold uppercase text-[var(--bg-primary)]">
          {cursorText}
        </span>
      )}
    </motion.div>
  );
};
