import {
  ChartNoAxesCombined,
  ClipboardCheck,
  LayoutDashboard,
  ListChecks,
  LogOut,
  Settings2,
  Sparkles,
  Workflow,
} from 'lucide-react';
import type { NavItem } from '../types/dashboard';

/** Destinations that are visible in the UI but not built as separate pages in this demo. */
export const previewLabels = {
  workflows: 'Workflows',
  tasks: 'Tasks',
  approvals: 'Approvals',
  'ai-assistant': 'AI assistant',
  insights: 'Insights',
  settings: 'Settings',
  'sign-out': 'Sign out',
  notifications: 'Notifications',
  help: 'Help',
  profile: 'Profile',
} as const;

export type PreviewSlug = keyof typeof previewLabels;

export const isPreviewSlug = (value: string): value is PreviewSlug => value in previewLabels;

export const previewPath = (slug: PreviewSlug): string => `/preview/${slug}`;

/** Rail order follows the reference: dashboard, workflows, tasks, approvals, AI, reports, settings, exit. */
export const navItems: readonly NavItem[] = [
  { id: 'dashboard', label: 'Dashboard', to: '/', icon: LayoutDashboard },
  { id: 'workflows', label: 'Workflows', to: previewPath('workflows'), icon: Workflow },
  { id: 'tasks', label: 'Tasks', to: previewPath('tasks'), icon: ListChecks },
  { id: 'approvals', label: 'Approvals', to: previewPath('approvals'), icon: ClipboardCheck },
  { id: 'ai-assistant', label: 'AI assistant', to: previewPath('ai-assistant'), icon: Sparkles, badge: '03' },
  { id: 'insights', label: 'Insights', to: previewPath('insights'), icon: ChartNoAxesCombined },
  { id: 'settings', label: 'Settings', to: previewPath('settings'), icon: Settings2 },
  { id: 'sign-out', label: 'Sign out (demo)', to: previewPath('sign-out'), icon: LogOut },
];

/** Accessible name for a nav control, including its count badge when it has one. */
export const navAriaLabel = (item: NavItem): string =>
  item.badge ? `${item.label}, ${Number(item.badge)} new` : item.label;
