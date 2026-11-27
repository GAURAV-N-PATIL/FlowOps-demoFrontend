import { useEffect, useId, useRef, useState, type ReactNode } from 'react';
import { useLocation } from 'react-router-dom';
import { cn } from '../../utils/cn';

export interface PopoverTriggerProps {
  open: boolean;
  toggle: () => void;
  controlsId: string;
}

interface PopoverProps {
  /** Accessible name for the popover dialog. */
  label: string;
  /** Which edge of the trigger the panel lines up with. */
  align?: 'start' | 'end';
  className?: string;
  trigger: (props: PopoverTriggerProps) => ReactNode;
  children: ReactNode;
}

/**
 * Small anchored popover for the header utilities. Escape and outside clicks close it and focus
 * returns to the trigger; navigating also closes it so it never hangs over a new page.
 */
export function Popover({ label, align = 'end', className, trigger, children }: PopoverProps) {
  const [open, setOpen] = useState(false);
  const anchorRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLDivElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const controlsId = useId();
  const location = useLocation();
  const routeKey = useRef(location.key);

  useEffect(() => {
    if (routeKey.current === location.key) return;
    routeKey.current = location.key;
    setOpen(false);
  }, [location.key]);

  useEffect(() => {
    if (!open) return;

    const frame = window.requestAnimationFrame(() => {
      const panel = panelRef.current;
      if (!panel) return;
      const first = panel.querySelector<HTMLElement>(
        'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
      );
      (first ?? panel).focus();
    });

    const onPointerDown = (event: PointerEvent) => {
      if (!anchorRef.current?.contains(event.target as Node)) setOpen(false);
    };

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return;
      event.stopPropagation();
      setOpen(false);
      triggerRef.current?.querySelector<HTMLElement>('button, a')?.focus();
    };

    document.addEventListener('pointerdown', onPointerDown);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      window.cancelAnimationFrame(frame);
      document.removeEventListener('pointerdown', onPointerDown);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [open]);

  return (
    <div ref={anchorRef} className="popover-anchor">
      <div ref={triggerRef}>
        {trigger({ open, toggle: () => setOpen((value) => !value), controlsId })}
      </div>
      {open && (
        <div
          ref={panelRef}
          id={controlsId}
          role="dialog"
          aria-label={label}
          tabIndex={-1}
          className={cn('popover', align === 'end' ? 'popover--end' : 'popover--start', className)}
        >
          {children}
        </div>
      )}
    </div>
  );
}
