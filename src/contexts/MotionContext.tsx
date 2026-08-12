import React, { createContext, useContext, useMemo } from 'react';

interface MotionContextType {
  isReducedMotion: boolean;
  prefersReducedMotion: boolean;
}

const MotionContext = createContext<MotionContextType | undefined>(undefined);

export const MotionProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const prefersReducedMotion = useMemo(() => {
    if (typeof window === 'undefined') return false;
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  }, []);

  const value = useMemo(() => ({
    isReducedMotion: prefersReducedMotion,
    prefersReducedMotion
  }), [prefersReducedMotion]);

  return (
    <MotionContext.Provider value={value}>
      {children}
    </MotionContext.Provider>
  );
};

export const useMotionContext = () => {
  const context = useContext(MotionContext);
  if (!context) throw new Error('useMotionContext must be used within a MotionProvider');
  return context;
};
