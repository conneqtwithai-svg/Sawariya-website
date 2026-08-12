import gsap from 'gsap';

export const initCursor = (cursorRef: React.RefObject<HTMLDivElement>) => {
  if (!cursorRef.current) return;

  const moveCursor = (e: MouseEvent) => {
    gsap.to(cursorRef.current, {
      x: e.clientX,
      y: e.clientY,
      duration: 0.2,
      ease: 'power2.out',
    });
  };

  window.addEventListener('mousemove', moveCursor);
  return () => window.removeEventListener('mousemove', moveCursor);
};

export const updateCursorState = (cursorRef: React.RefObject<HTMLDivElement>, state: 'hover' | 'active' | 'default') => {
  if (!cursorRef.current) return;

  const timeline = gsap.timeline();

  switch (state) {
    case 'hover':
      timeline.to(cursorRef.current, { scale: 2, duration: 0.3 });
      break;
    case 'active':
      timeline.to(cursorRef.current, { scale: 1.5, duration: 0.1 });
      break;
    default:
      timeline.to(cursorRef.current, { scale: 1, duration: 0.3 });
  }
};
