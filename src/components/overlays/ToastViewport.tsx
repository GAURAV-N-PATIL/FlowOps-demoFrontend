import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { CheckCircle2, Info, X } from 'lucide-react';
import { useDemo } from '../../contexts/DemoContext';

/** Reusable toast queue. Messages are announced politely, auto-dismiss and can be closed by hand. */
export function ToastViewport() {
  const { toasts, dismissToast } = useDemo();
  const [host, setHost] = useState<HTMLElement | null>(null);

  useEffect(() => {
    setHost(document.getElementById('overlay-root'));
  }, []);

  if (!host || toasts.length === 0) return null;

  return createPortal(
    <section className="toast-viewport" aria-label="Demo notifications" aria-live="polite">
      {toasts.map((toast) => {
        const Icon = toast.tone === 'success' ? CheckCircle2 : Info;
        return (
          <div
            key={toast.id}
            className="toast"
            data-tone={toast.tone}
            data-closing={toast.closing ? 'true' : undefined}
          >
            <span className="toast__icon" aria-hidden="true">
              <Icon />
            </span>
            <p className="toast__text">{toast.message}</p>
            <button
              type="button"
              className="toast__close"
              aria-label="Dismiss demo notification"
              onClick={() => dismissToast(toast.id)}
            >
              <X aria-hidden="true" />
            </button>
          </div>
        );
      })}
    </section>,
    host,
  );
}
