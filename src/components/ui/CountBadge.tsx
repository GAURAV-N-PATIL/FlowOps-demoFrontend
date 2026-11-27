import type { ReactNode } from 'react';

/** Small violet count on an icon control. Decorative: the parent's aria-label already includes the count. */
export function CountBadge({ children }: { children: ReactNode }) {
  return (
    <span className="count-badge" aria-hidden="true">
      {children}
    </span>
  );
}
