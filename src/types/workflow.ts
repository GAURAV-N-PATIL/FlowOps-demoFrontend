export type WorkflowStatus = 'running' | 'optimized' | 'at-risk' | 'delayed' | 'warning';

/** Severity labels reused by the lower dashboard panels. */
export type SeverityLevel = 'high' | 'medium' | 'low';

export type BadgeStatus = WorkflowStatus | SeverityLevel;

export type WorkflowNodeIcon = 'user-plus' | 'brain' | 'shield-check' | 'user-check' | 'calendar' | 'play';

/** Visual treatment of a node card. */
export type NodeVariant = 'default' | 'classification' | 'highlight' | 'terminal';

export interface WorkflowNode {
  id: string;
  title: string;
  count: number;
  /** Short text shown next to the count, for example "Auto-sorted". */
  detail: string;
  status: WorkflowStatus;
  icon: WorkflowNodeIcon;
  variant: NodeVariant;
  /** The reference shows no status chip under the first node. */
  showStatusChip: boolean;
  description: string;
  /** Mock detail lines for the details drawer. */
  details: readonly string[];
}

export type PriorityTone = 'high' | 'medium' | 'low' | 'review';

export interface PriorityKeyItem {
  id: string;
  label: string;
  count: number;
  tone: PriorityTone;
}
