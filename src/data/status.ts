import type { BadgeStatus, WorkflowStatus } from '../types/workflow';

export type BadgeTone = 'lime' | 'green' | 'amber' | 'red' | 'cyan';

/** Text is always shown with the dot, so status never relies on color alone. */
export const badgeMeta: Record<BadgeStatus, { label: string; tone: BadgeTone }> = {
  running: { label: 'Running', tone: 'lime' },
  optimized: { label: 'Optimized', tone: 'green' },
  'at-risk': { label: 'At risk', tone: 'amber' },
  delayed: { label: 'Delayed', tone: 'red' },
  warning: { label: 'Warning', tone: 'red' },
  high: { label: 'High', tone: 'red' },
  medium: { label: 'Medium', tone: 'amber' },
  low: { label: 'Low', tone: 'cyan' },
};

/** Order of the legend above the workflow map. */
export const legendStatuses: readonly WorkflowStatus[] = ['running', 'optimized', 'at-risk', 'delayed'];
