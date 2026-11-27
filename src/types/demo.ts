export type ToastTone = 'success' | 'info';

export interface ToastMessage {
  id: number;
  message: string;
  tone: ToastTone;
  /** Set briefly while the exit animation runs, just before the toast is removed. */
  closing?: boolean;
}

export type SearchResultKind = 'Workflow step' | 'Active workflow' | 'Approval' | 'Recommendation';

export interface SearchResult {
  id: string;
  kind: SearchResultKind;
  title: string;
  meta: string;
  /** Element id to scroll to on the dashboard. */
  targetId: string;
  /** Set for workflow nodes so search can open the matching details drawer. */
  nodeId?: string;
}
