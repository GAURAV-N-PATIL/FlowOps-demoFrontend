import { useEffect, useRef, type MouseEvent } from 'react';

/**
 * Keeps a native <dialog> in sync with an `open` flag. showModal() gives focus trapping, Escape to
 * close, an inert page behind it, and focus returns to the opener when it closes.
 */
export function useModalDialog(open: boolean, onClose: () => void) {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
  }, [open]);

  /** A click that lands on the <dialog> itself (not its panel) is a backdrop click. */
  const onBackdropClick = (event: MouseEvent<HTMLDialogElement>) => {
    if (event.target === event.currentTarget) onClose();
  };

  return { ref, onBackdropClick };
}
