export const $ = (id) => document.getElementById(id);

const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");

// True when the visitor asked their device for less motion.
export const prefersLessMotion = () => reducedMotion.matches;
