import { CircleCheck, Clock, TrendingUp, TriangleAlert } from 'lucide-react';
import type { Metric, Period, PeriodOption } from '../types/dashboard';

export const periods: readonly PeriodOption[] = [
  { id: 'today', label: 'Today' },
  { id: '7-days', label: '7 Days' },
  { id: '30-days', label: '30 Days' },
];

/** Static KPI sets for each selectable period. Switching periods swaps this local lookup. */
export const metricsByPeriod: Record<Period, readonly Metric[]> = {
  today: [
    { id: 'active-workflows', label: 'Active workflows', value: '128', icon: CircleCheck },
    { id: 'success-rate', label: 'Success rate', value: '92%', icon: TrendingUp },
    { id: 'pending-approvals', label: 'Pending approvals', value: '18', icon: Clock },
    { id: 'failed-tasks', label: 'Failed tasks', value: '07', icon: TriangleAlert },
  ],
  '7-days': [
    { id: 'active-workflows', label: 'Active workflows', value: '412', icon: CircleCheck },
    { id: 'success-rate', label: 'Success rate', value: '94%', icon: TrendingUp },
    { id: 'pending-approvals', label: 'Pending approvals', value: '26', icon: Clock },
    { id: 'failed-tasks', label: 'Failed tasks', value: '12', icon: TriangleAlert },
  ],
  '30-days': [
    { id: 'active-workflows', label: 'Active workflows', value: '1,284', icon: CircleCheck },
    { id: 'success-rate', label: 'Success rate', value: '91%', icon: TrendingUp },
    { id: 'pending-approvals', label: 'Pending approvals', value: '43', icon: Clock },
    { id: 'failed-tasks', label: 'Failed tasks', value: '21', icon: TriangleAlert },
  ],
};

export const metrics = metricsByPeriod.today;
