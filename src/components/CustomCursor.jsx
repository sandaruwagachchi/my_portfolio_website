import { useEffect, useRef, useState } from 'react';

const LERP = 0.2;

function isEnabled() {
  if (typeof window === 'undefined') return false;
  return (
    window.matchMedia('(hover: hover) and (pointer: fine)').matches &&
    !window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );
}

/** Which cursor state the element under the pointer asks for. */
function stateFor(target) {
  if (!(target instanceof Element)) return 'default';
  if (target.closest('input, textarea, select, [contenteditable="true"]')) return 'text';
  const tagged = target.closest('[data-cursor]');
  if (tagged) return tagged.getAttribute('data-cursor');
  if (target.closest('a, button, summary, label, [role="button"]')) return 'link';
  return 'default';
}

/**
 * A dot that tracks the mouse exactly and a gradient ring that follows with
 * a smooth lerp. Transform-only updates from one rAF loop; pointer-events: none.
 */
export default function CustomCursor() {
  const [enabled] = useState(isEnabled);
  const rootRef = useRef(null);
  const dotRef = useRef(null);
  const ringRef = useRef(null);

  useEffect(() => {
    if (!enabled) return undefined;
    const root = rootRef.current;
    const dot = dotRef.current;
    const ring = ringRef.current;
    document.documentElement.classList.add('has-custom-cursor');

    let mx = -100;
    let my = -100;
    let rx = mx;
    let ry = my;
    let raf = 0;
    let visible = false;

    const loop = () => {
      rx += (mx - rx) * LERP;
      ry += (my - ry) * LERP;
      ring.style.transform = `translate3d(${rx.toFixed(1)}px, ${ry.toFixed(1)}px, 0)`;
      raf = Math.abs(mx - rx) + Math.abs(my - ry) > 0.1 ? requestAnimationFrame(loop) : 0;
    };

    const onMove = (e) => {
      if (e.pointerType !== 'mouse') return;
      mx = e.clientX;
      my = e.clientY;
      dot.style.transform = `translate3d(${mx}px, ${my}px, 0)`;
      if (!visible) {
        visible = true;
        rx = mx;
        ry = my;
        root.classList.add('is-visible');
      }
      if (!raf) raf = requestAnimationFrame(loop);
    };

    const onOver = (e) => {
      root.dataset.state = stateFor(e.target);
    };
    const onDown = () => root.classList.add('is-down');
    const onUp = () => root.classList.remove('is-down');
    const onLeave = () => {
      visible = false;
      root.classList.remove('is-visible');
    };

    window.addEventListener('pointermove', onMove, { passive: true });
    document.addEventListener('pointerover', onOver, { passive: true });
    window.addEventListener('pointerdown', onDown, { passive: true });
    window.addEventListener('pointerup', onUp, { passive: true });
    document.documentElement.addEventListener('pointerleave', onLeave);

    return () => {
      cancelAnimationFrame(raf);
      document.documentElement.classList.remove('has-custom-cursor');
      window.removeEventListener('pointermove', onMove);
      document.removeEventListener('pointerover', onOver);
      window.removeEventListener('pointerdown', onDown);
      window.removeEventListener('pointerup', onUp);
      document.documentElement.removeEventListener('pointerleave', onLeave);
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <div ref={rootRef} className="cursor" data-state="default" aria-hidden="true">
      <div ref={ringRef} className="cursor-ring">
        <div className="cursor-ring-inner">
          <span className="cursor-label">View</span>
          <svg className="cursor-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M12 4v12" />
            <path d="m6 11 6 6 6-6" />
            <path d="M5 20h14" />
          </svg>
        </div>
      </div>
      <div ref={dotRef} className="cursor-dot" />
    </div>
  );
}
