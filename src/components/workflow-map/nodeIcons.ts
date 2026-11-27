import { Brain, CalendarDays, Play, ShieldCheck, UserCheck, UserPlus, type LucideIcon } from 'lucide-react';
import type { WorkflowNodeIcon } from '../../types/workflow';

export const nodeIcons: Record<WorkflowNodeIcon, LucideIcon> = {
  'user-plus': UserPlus,
  brain: Brain,
  'shield-check': ShieldCheck,
  'user-check': UserCheck,
  calendar: CalendarDays,
  play: Play,
};
