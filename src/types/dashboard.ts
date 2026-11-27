import type { LucideIcon } from 'lucide-react';

export type Period = 'today' | '7-days' | '30-days';

export interface PeriodOption {
  id: Period;
  label: string;
}

export interface NavItem {
  id: string;
  label: string;
  to: string;
  icon: LucideIcon;
  /** Small count badge on the item (the reference shows 03 on the AI item). */
  badge?: string;
}

export type MetricId = 'active-workflows' | 'success-rate' | 'pending-approvals' | 'failed-tasks';

export interface Metric {
  id: MetricId;
  label: string;
  /** Kept as a string so "07" keeps its leading zero. */
  value: string;
  icon: LucideIcon;
}
