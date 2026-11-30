import { useEffect } from 'react';
import { inView } from 'framer-motion/dom';
import { animate } from 'framer-motion/dom/mini';

const EASE = [0.22, 1, 0.36, 1];

/**
 * Fades/slides `.reveal` elements in once with Framer Motion as they enter the
 * viewport. An optional `--reveal-delay` (ms) on the element staggers groups.
 * With prefers-reduced-motion, elements are shown immediately.
 */
export function useReveal() {
  useEffect(() => {
    const elements = [...document.querySelectorAll('.reveal:not(.is-visible)')];
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (reduce || !('IntersectionObserver' in window)) {
      elements.forEach((el) => el.classList.add('is-visible'));
      return undefined;
    }

    const stops = elements.map((el) =>
      inView(
        el,
        () => {
          const delay = parseFloat(getComputedStyle(el).getPropertyValue('--reveal-delay')) || 0;
          animate(
            el,
            { opacity: [0, 1], transform: ['translateY(22px)', 'translateY(0)'] },
            { duration: 0.7, delay: delay / 1000, ease: EASE }
          ).then(
            () => {
              // Hand control back to CSS so hover transforms keep working.
              el.classList.add('is-visible');
              el.style.removeProperty('opacity');
              el.style.removeProperty('transform');
            }
          );
        },
        { margin: '0px 0px -8% 0px', amount: 0.1 }
      )
    );

    return () => stops.forEach((stop) => stop());
  }, []);
}
