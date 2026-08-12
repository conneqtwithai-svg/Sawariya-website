import gsap from 'gsap';

export const initMagneticEffect = (element: HTMLElement, strength: number = 0.5) => {
  const moveElement = (e: MouseEvent) => {
    const { left, top, width, height } = element.getBoundingClientRect();
    const centerX = left + width / 2;
    const centerY = top + height / 2;

    const deltaX = e.clientX - centerX;
    const deltaY = e.clientY - centerY;

    gsap.to(element, {
      x: deltaX * strength,
      y: deltaY * strength,
      duration: 0.3,
      ease: 'power2.out',
    });
  };

  const resetElement = () => {
    gsap.to(element, {
      x: 0,
      y: 0,
      duration: 0.5,
      ease: 'elastic.out(1, 0.3)',
    });
  };

  element.addEventListener('mousemove', moveElement);
  element.addEventListener('mouseleave', resetElement);

  return () => {
    element.removeEventListener('mousemove', moveElement);
    element.removeEventListener('mouseleave', resetElement);
  };
};
