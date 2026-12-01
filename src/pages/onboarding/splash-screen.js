import { initializeScreen } from '../../js/main.js';
import { animate } from 'motion';

initializeScreen('splash-screen');

const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

if (!reduceMotion) {
  animate(
    '.box',
    { rotate: 90 },
    { type: 'spring', repeat: Infinity, repeatDelay: 0.2 }
  );
}
