import { useState, type ReactNode } from 'react';

interface TooltipProps {
  label: string;
  side?: 'right' | 'bottom';
  children: ReactNode;
}

/**
 * Hover + keyboard-focus tooltip for icon-only controls. The control already carries the same
 * accessible name, so the bubble is aria-hidden. Escape dismisses it until the pointer or focus leaves.
 */
export function Tooltip({ label, side = 'bottom', children }: TooltipProps) {
  const [dismissed, setDismissed] = useState(false);

  return (
    <span
      className="tooltip-host"
      data-dismissed={dismissed ? 'true' : undefined}
      onKeyDown={(event) => {
        if (event.key === 'Escape') setDismissed(true);
      }}
      onMouseLeave={() => setDismissed(false)}
      onBlur={() => setDismissed(false)}
    >
      {children}
      <span className="tooltip" data-side={side} aria-hidden="true">
        {label}
      </span>
    </span>
  );
}
