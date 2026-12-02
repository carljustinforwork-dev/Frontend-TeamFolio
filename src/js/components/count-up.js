import { animate } from 'motion';

export function animateCounts(root = document) {
  root.querySelectorAll('[data-count-up]').forEach((count) => {
    const target = Number(count.dataset.countUp);
    if (!Number.isFinite(target)) return;
    const suffix = count.dataset.countUpSuffix ?? '';
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      count.textContent = `${target}${suffix}`;
      return;
    }
    animate(0, target, {
      duration: 2,
      ease: 'circOut',
      onUpdate: (latest) => { count.textContent = `${Math.round(latest)}${suffix}`; },
    });
  });
}
