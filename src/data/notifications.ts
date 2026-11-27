export interface DemoNotification {
  id: string;
  title: string;
  detail: string;
  time: string;
}

/** Sample notifications for the header popover. Read state is in memory only. */
export const demoNotifications: readonly DemoNotification[] = [
  {
    id: 'billing-slowdown',
    title: 'Billing workflow slowed down',
    detail: 'Average run time is 24% above the usual baseline.',
    time: '8m ago',
  },
  {
    id: 'approvals-waiting',
    title: '5 approvals need a human',
    detail: 'Contract validation has been waiting the longest.',
    time: '32m ago',
  },
  {
    id: 'weekly-report',
    title: 'Weekly automation report is ready',
    detail: 'Sample report for the frontend demo.',
    time: '2h ago',
  },
];
