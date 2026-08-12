import { useState, useEffect } from 'react';

export const useScroll = () => {
  const [scrollData, setScrollData] = useState({
    y: 0,
    x: 0,
    direction: 'none' as 'up' | 'down' | 'none',
    progress: 0,
  });

  useEffect(() => {
    let lastY = window.scrollY;

    const handleScroll = () => {
      const currentY = window.scrollY;
      const currentX = window.scrollX;
      const height = document.documentElement.scrollHeight - window.innerHeight;
      const progress = currentY / height;

      const direction = currentY > lastY ? 'down' : currentY < lastY ? 'up' : 'none';

      setScrollData({
        y: currentY,
        x: currentX,
        direction,
        progress,
      });

      lastY = currentY;
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return scrollData;
};
