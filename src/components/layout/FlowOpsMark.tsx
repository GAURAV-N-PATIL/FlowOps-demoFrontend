import { useId } from 'react';

interface FlowOpsMarkProps {
  size?: number;
  className?: string;
}

/** Custom FlowOps mark: a ring broken into four orbit segments with a four-point spark in the middle. */
export function FlowOpsMark({ size = 34, className }: FlowOpsMarkProps) {
  const gradientId = `flowops-mark-${useId().replace(/:/g, '')}`;

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 32 32"
      fill="none"
      focusable="false"
      aria-hidden="true"
      className={className}
    >
      <defs>
        <linearGradient id={gradientId} x1="4" y1="3" x2="28" y2="29" gradientUnits="userSpaceOnUse">
          <stop offset="0" style={{ stopColor: 'rgb(var(--flow-violet-bright-rgb))' }} />
          <stop offset="1" style={{ stopColor: 'rgb(var(--flow-violet-rgb))' }} />
        </linearGradient>
      </defs>
      <g strokeWidth="3" strokeLinecap="round" style={{ stroke: `url(#${gradientId})` }}>
        <path d="M19.24 3.93A12.5 12.5 0 0 1 28.07 12.76" />
        <path d="M28.07 19.24A12.5 12.5 0 0 1 19.24 28.07" />
        <path d="M12.76 28.07A12.5 12.5 0 0 1 3.93 19.24" />
        <path d="M3.93 12.76A12.5 12.5 0 0 1 12.76 3.93" />
      </g>
      <path
        d="M16 10c.6 3.4 2.6 5.4 6 6-3.4.6-5.4 2.6-6 6-.6-3.4-2.6-5.4-6-6 3.4-.6 5.4-2.6 6-6Z"
        style={{ fill: 'rgb(var(--flow-violet-bright-rgb))' }}
      />
    </svg>
  );
}
