import type { ActiveWorkflow, Approval, Recommendation } from '../types/panels';

/** Sample data for the three lower panels. Deterministic, in memory only. */
export const activeWorkflows: readonly ActiveWorkflow[] = [
  {
    id: 'customer-onboarding',
    name: 'Customer onboarding',
    status: 'running',
    progress: 65,
    detail: 'Step 3 of 5: identity checks.',
  },
  {
    id: 'invoice-generation',
    name: 'Invoice generation',
    status: 'running',
    progress: 42,
    detail: 'Step 2 of 5: matching line items.',
  },
  {
    id: 'support-ticket-routing',
    name: 'Support ticket routing',
    status: 'warning',
    progress: 80,
    detail: 'Step 4 of 5: 3 tickets need a manual check.',
  },
];

export const approvals: readonly Approval[] = [
  { id: 'refund-approval', request: 'Refund approval', department: 'Finance', owner: 'Maria Lee', risk: 'medium', waiting: '2h 14m', state: 'pending' },
  { id: 'contract-validation', request: 'Contract validation', department: 'Legal', owner: 'Daniel Kim', risk: 'high', waiting: '4h 32m', state: 'pending' },
  { id: 'price-change-request', request: 'Price change request', department: 'Sales', owner: 'Emily Carter', risk: 'low', waiting: '38m', state: 'pending' },
  { id: 'budget-allocation', request: 'Budget allocation', department: 'Operations', owner: 'James Wilson', risk: 'high', waiting: '3h 15m', state: 'pending' },
];

export const recommendations: readonly Recommendation[] = [
  {
    id: 'billing-slowdown',
    text: 'Billing workflow is taking 24% longer than usual',
    severity: 'high',
    icon: 'alert',
    detail:
      'Average run time rose from 3m 10s to 3m 57s over the last 24 hours. Most of the extra time is spent matching invoice line items.',
  },
  {
    id: 'auto-route-tickets',
    text: '12 support tickets can be auto-routed to the priority queue',
    severity: 'medium',
    icon: 'lightbulb',
    detail:
      'All 12 open tickets match the rules of the priority queue. Routing them automatically would save about 40 minutes of manual sorting.',
  },
  {
    id: 'validation-errors',
    text: 'Document validation flow has repeat errors in step 3',
    severity: 'low',
    icon: 'trend-down',
    detail:
      'The same validation error shows up in step 3 on 9 of the last 40 runs. A small rule update would likely remove most repeats.',
  },
];
