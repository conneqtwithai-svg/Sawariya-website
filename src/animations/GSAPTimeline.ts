import gsap from 'gsap';
import ScrollTrigger from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export const createTimeline = (options?: gsap.TimelineVars) => {
  return gsap.timeline(options);
};

export const createScrollTimeline = (trigger: string | Element, options?: gsap.TimelineVars) => {
  return gsap.timeline({
    scrollTrigger: {
      trigger,
      start: 'top bottom',
      end: 'bottom top',
      scrub: true,
      ...(options?.scrollTrigger ?? {}),
    },
    ...options,
  });
};