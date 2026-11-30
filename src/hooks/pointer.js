/**
 * Window-level pointer position, normalised to -1…1 (y up).
 * Read every frame by the hero tilt and spotlight without re-rendering React.
 */
export const pointer = { x: 0, y: 0, clientX: -9999, clientY: -9999 };

let listening = false;

export function trackPointer() {
  if (listening || typeof window === 'undefined') return;
  listening = true;
  window.addEventListener(
    'pointermove',
    (e) => {
      if (e.pointerType !== 'mouse') return;
      pointer.clientX = e.clientX;
      pointer.clientY = e.clientY;
      pointer.x = (e.clientX / window.innerWidth) * 2 - 1;
      pointer.y = -((e.clientY / window.innerHeight) * 2 - 1);
    },
    { passive: true }
  );
}

/** Mouse-driven tilt only for fine pointers with motion allowed. */
export function canTilt() {
  if (typeof window === 'undefined') return false;
  return (
    window.matchMedia('(hover: hover) and (pointer: fine)').matches &&
    !window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );
}
