import gsap from 'gsap';

export const hoverScale = (element: HTMLElement, scale: number = 1.05) => {
  const enter = () => gsap.to(element, { scale, duration: 0.3, ease: 'power2.out' });
  const leave = () => gsap.to(element, { scale: 1, duration: 0.3, ease: 'power2.out' });

  element.addEventListener('mouseenter', enter);
  element.addEventListener('mouseleave', leave);

  return () => {
    element.removeEventListener('mouseenter', enter);
    element.removeEventListener('mouseleave', leave);
  };
};

export const hoverGlow = (element: HTMLElement, color: string = 'var(--accent-glow)') => {
  const enter = () => gsap.to(element, { boxShadow: `0 0 20px ${color}`, duration: 0.3 });
  const leave = () => gsap.to(element, { boxShadow: 'none', duration: 0.3 });

  element.addEventListener('mouseenter', enter);
  element.addEventListener('mouseleave', leave);

  return () => {
    element.removeEventListener('mouseenter', enter);
    element.removeEventListener('mouseleave', leave);
  };
};
