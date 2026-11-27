import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from 'react';
import { approvals as seedApprovals, recommendations } from '../data/panels';
import type { Period } from '../types/dashboard';
import type { ToastMessage, ToastTone } from '../types/demo';
import type { Approval, ApprovalState } from '../types/panels';

interface DemoContextValue {
  /** Selected KPI period. The top bar owns the control; every consumer reads the same value. */
  period: Period;
  setPeriod: (period: Period) => void;
  /** Global search text so the field and its result popover stay in sync. */
  query: string;
  setQuery: (query: string) => void;
  /** In-memory approval rows; decisions reset on reload. */
  approvals: readonly Approval[];
  decideApproval: (id: string, state: Exclude<ApprovalState, 'pending'>) => void;
  /** Recommendations marked reviewed during this page session. */
  reviewedRecommendations: ReadonlySet<string>;
  markRecommendationReviewed: (id: string) => void;
  /** Node selection is shared so search can open a step's details. */
  selectedNodeId: string | null;
  selectNode: (id: string | null) => void;
  toasts: readonly ToastMessage[];
  notify: (message: string, tone?: ToastTone) => void;
  dismissToast: (id: number) => void;
}

const DemoContext = createContext<DemoContextValue | null>(null);

const TOAST_DURATION = 5200;
const TOAST_EXIT_DURATION = 190;

/** Holds the small amount of demo state that more than one dashboard zone needs. */
export function DemoProvider({ children }: { children: ReactNode }) {
  const [period, setPeriod] = useState<Period>('today');
  const [query, setQuery] = useState('');
  const [approvals, setApprovals] = useState<readonly Approval[]>(seedApprovals);
  const [reviewedRecommendations, setReviewedRecommendations] = useState<ReadonlySet<string>>(() => new Set());
  const [selectedNodeId, setSelectedNodeId] = useState<string | null>(null);
  const [toasts, setToasts] = useState<readonly ToastMessage[]>([]);

  const nextToastId = useRef(0);
  const toastTimers = useRef(new Map<number, number>());
  const toastExitTimers = useRef(new Map<number, number>());

  const dismissToast = useCallback((id: number) => {
    const timer = toastTimers.current.get(id);
    if (timer !== undefined) {
      window.clearTimeout(timer);
      toastTimers.current.delete(id);
    }
    if (toastExitTimers.current.has(id)) return;

    // Mark for exit first so the viewport can animate out; remove after the short animation.
    setToasts((current) =>
      current.map((toast) => (toast.id === id ? { ...toast, closing: true } : toast)),
    );
    const exitTimer = window.setTimeout(() => {
      toastExitTimers.current.delete(id);
      setToasts((current) => current.filter((toast) => toast.id !== id));
    }, TOAST_EXIT_DURATION);
    toastExitTimers.current.set(id, exitTimer);
  }, []);

  const notify = useCallback(
    (message: string, tone: ToastTone = 'info') => {
      const id = ++nextToastId.current;
      setToasts((current) => [...current.filter((toast) => !toast.closing).slice(-3), { id, message, tone }]);
      const timer = window.setTimeout(() => dismissToast(id), TOAST_DURATION);
      toastTimers.current.set(id, timer);
    },
    [dismissToast],
  );

  useEffect(() => {
    const timers = toastTimers.current;
    const exitTimers = toastExitTimers.current;
    return () => {
      timers.forEach((timer) => window.clearTimeout(timer));
      exitTimers.forEach((timer) => window.clearTimeout(timer));
      timers.clear();
      exitTimers.clear();
    };
  }, []);

  const decideApproval = useCallback(
    (id: string, state: Exclude<ApprovalState, 'pending'>) => {
      const target = approvals.find((approval) => approval.id === id);
      setApprovals((current) =>
        current.map((approval) => (approval.id === id ? { ...approval, state } : approval)),
      );
      if (target) {
        notify(`${target.request} ${state === 'approved' ? 'approved' : 'rejected'} (demo only, not saved).`, 'success');
      }
    },
    [approvals, notify],
  );

  const markRecommendationReviewed = useCallback(
    (id: string) => {
      const target = recommendations.find((item) => item.id === id);
      setReviewedRecommendations((current) => {
        if (current.has(id)) return current;
        const next = new Set(current);
        next.add(id);
        return next;
      });
      if (target) notify('Recommendation marked reviewed (demo only).', 'success');
    },
    [notify],
  );

  const selectNode = useCallback((id: string | null) => setSelectedNodeId(id), []);

  const value = useMemo<DemoContextValue>(
    () => ({
      period,
      setPeriod,
      query,
      setQuery,
      approvals,
      decideApproval,
      reviewedRecommendations,
      markRecommendationReviewed,
      selectedNodeId,
      selectNode,
      toasts,
      notify,
      dismissToast,
    }),
    [
      period,
      query,
      approvals,
      decideApproval,
      reviewedRecommendations,
      markRecommendationReviewed,
      selectedNodeId,
      selectNode,
      toasts,
      notify,
      dismissToast,
    ],
  );

  return <DemoContext.Provider value={value}>{children}</DemoContext.Provider>;
}

export function useDemo(): DemoContextValue {
  const context = useContext(DemoContext);
  if (!context) throw new Error('FlowOps: useDemo must be used inside DemoProvider.');
  return context;
}
