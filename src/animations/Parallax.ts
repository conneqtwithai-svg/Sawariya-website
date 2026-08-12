import gsap from 'gsap';
import ScrollTrigger from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

/**
 * Creates a parallax effect on an element.
 * @param target - The element to animate.
 * @param speed - The speed of the parallax (positive for following scroll, negative for opposite).
 * @param direction - 'y' (vertical) or 'x' (horizontal).
 */
export const createParallax = (
  target: string | HTMLElement,
  speed: number = 0.5,
  direction: 'x' | 'y' = 'y'
) => {
  const movement = speed * 100;

  return gsap.to(target, {
    [direction]: movement,
    ease: 'none',
    scrollTrigger: {
      trigger: target,
      start: 'top bottom',
      end: 'bottom top',
      scrub: true,
    },
  });
};
