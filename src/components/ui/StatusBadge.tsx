import { badgeMeta } from '../../data/status';
import type { BadgeStatus } from '../../types/workflow';
import { cn } from '../../utils/cn';

interface StatusBadgeProps {
  status: BadgeStatus;
  id?: string;
  className?: string;
  /** "pill" has a dot (workflow status); "tag" is a plain rounded label (risk and severity). */
  shape?: 'pill' | 'tag';
  /** Visually hidden text read before the label, for example "Risk level:". */
  srPrefix?: string;
}

/** Compact tinted label. The status text is always rendered; color is never the only signal. */
export function StatusBadge({ status, id, className, shape = 'pill', srPrefix }: StatusBadgeProps) {
  const meta = badgeMeta[status];
  return (
    <span id={id} className={cn('status-badge', className)} data-tone={meta.tone} data-shape={shape}>
      {srPrefix && <span className="sr-only">{srPrefix} </span>}
      {meta.label}
    </span>
  );
}
