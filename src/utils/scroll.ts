export const scrollTo = (target: string | number | HTMLElement, offset: number = 0) => {
  const element = typeof target === 'string' ? document.querySelector(target) : target;

  if (element instanceof HTMLElement) {
    const bodyRect = document.body.getBoundingClientRect().top;
    const elementRect = element.getBoundingClientRect().top;
    const elementPosition = elementRect - bodyRect;
    const offsetPosition = elementPosition - offset;

    window.scrollTo({
      top: offsetPosition,
      behavior: 'smooth'
    });
  } else if (typeof target === 'number') {
    window.scrollTo({
      top: target,
      behavior: 'smooth'
    });
  }
};

export const lockScroll = () => {
  document.body.style.overflow = 'hidden';
  document.body.style.paddingRight = 'var(--scrollbar-width)';
};

export const unlockScroll = () => {
  document.body.style.overflow = '';
  document.body.style.paddingRight = '';
};
