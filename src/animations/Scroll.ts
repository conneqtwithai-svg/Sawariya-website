import gsap from 'gsap';
import ScrollTrigger from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export const initScrollAnimations = () => {
  // Global scroll-based initialization logic
  ScrollTrigger.refresh();
};

export const createParallax = (element: string | Element, strength: number = 100) => {
  return gsap.to(element, {
    y: strength,
    ease: 'none',
    scrollTrigger: {
      trigger: element,
      scrub: true,
      start: 'top bottom',
      end: 'bottom top',
    },
  });
};
