import { useEffect } from 'react';

/**
 * One delegated listener: as the mouse moves over any `.glow-card`, set
 * --mx/--my so its ::before glow follows the cursor (see index.css).
 */
export function useCardGlow() {
  useEffect(() => {
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return undefined;

    let frame = 0;
    const onMove = (e) => {
      const card = e.target instanceof Element ? e.target.closest('.glow-card') : null;
      if (!card) return;
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const r = card.getBoundingClientRect();
        card.style.setProperty('--mx', `${e.clientX - r.left}px`);
        card.style.setProperty('--my', `${e.clientY - r.top}px`);
      });
    };

    document.addEventListener('pointermove', onMove, { passive: true });
    return () => {
      document.removeEventListener('pointermove', onMove);
      cancelAnimationFrame(frame);
    };
  }, []);
}
