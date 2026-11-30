import { useEffect, useState } from 'react';

const EVENT = 'app:toast';

// eslint-disable-next-line react-refresh/only-export-components
export function showToast(message) {
  window.dispatchEvent(new CustomEvent(EVENT, { detail: message }));
}

/** A single polite live region; the latest message shows for a few seconds. */
export default function Toast() {
  const [toast, setToast] = useState(null);

  useEffect(() => {
    let timer;
    const onToast = (e) => {
      setToast({ id: Date.now(), message: e.detail });
      clearTimeout(timer);
      timer = setTimeout(() => setToast(null), 3200);
    };
    window.addEventListener(EVENT, onToast);
    return () => {
      window.removeEventListener(EVENT, onToast);
      clearTimeout(timer);
    };
  }, []);

  return (
    <div className="toast-region" role="status" aria-live="polite">
      {toast && (
        <div key={toast.id} className="toast">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M20 6 9 17l-5-5" />
          </svg>
          {toast.message}
        </div>
      )}
    </div>
  );
}
