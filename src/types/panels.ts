import type { SeverityLevel, WorkflowStatus } from './workflow';

export interface ActiveWorkflow {
  id: string;
  name: string;
  status: Extract<WorkflowStatus, 'running' | 'warning'>;
  /** 0 to 100. Illustrative only. */
  progress: number;
  /** Extra line shown in the expanded view. */
  detail: string;
}

export type ApprovalState = 'pending' | 'approved' | 'rejected';

export interface Approval {
  id: string;
  request: string;
  department: string;
  owner: string;
  risk: SeverityLevel;
  /** Elapsed time, for example "2h 14m". */
  waiting: string;
  state: ApprovalState;
}

export type RecommendationIcon = 'alert' | 'lightbulb' | 'trend-down';

export interface Recommendation {
  id: string;
  text: string;
  severity: SeverityLevel;
  icon: RecommendationIcon;
  /** Longer explanation shown in the expanded view. */
  detail: string;
}
