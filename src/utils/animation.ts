import type { Variants } from 'framer-motion';

export const splitText = (text: string) => {
  return text.split('').map((char) => (char === ' ' ? '\u00A0' : char));
};

export const getDelay = (index: number, baseDelay: number = 0.05) => {
  return index * baseDelay;
};

export const combineVariants = (...variants: Variants[]): Variants => {
  return variants.reduce((acc, variant) => ({ ...acc, ...variant }), {});
};
