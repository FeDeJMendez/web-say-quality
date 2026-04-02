import { Variants, Transition } from 'framer-motion';

export const standardTransition: Transition = {
    duration: 0.8,
    ease: [0.16, 1, 0.3, 1],
};

export const fadeUp: Variants = {
    initial: { opacity: 0, y: 30 },
    whileInView: { opacity: 1, y: 0 },
};

export const fadeLeft: Variants = {
    initial: { opacity: 0, x: -40 },
    whileInView: { opacity: 1, x: 0 },
};

export const fadeRight: Variants = {
    initial: { opacity: 0, x: 40 },
    whileInView: { opacity: 1, x: 0 },
};

export const viewportConfig = {
    once: true,
    amount: 0.2, // Trigger when 20% of the element is visible
};
