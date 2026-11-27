import { useId, useState, type ReactNode } from 'react';
import { cn } from '../../utils/cn';
import { Modal } from '../overlays/Modal';
import { Button } from '../ui/Button';
import { GlassPanel } from '../ui/GlassPanel';
import { PanelExpandButton } from '../ui/PanelExpandButton';

interface DashboardPanelProps {
  title: string;
  /** Stable element id so search results can scroll to the panel. */
  id?: string;
  className?: string;
  /** What the expand button shows in a larger dialog. Only rendered while the dialog is open. */
  expandedView: ReactNode;
  children: ReactNode;
}

/** Shared frame for the three lower panels: glass surface, title, expand button and expanded dialog. */
export function DashboardPanel({ title, id, className, expandedView, children }: DashboardPanelProps) {
  const headingId = useId();
  const [expanded, setExpanded] = useState(false);

  return (
    <>
      <GlassPanel as="section" id={id} className={cn('panel', className)} aria-labelledby={headingId}>
        <div className="panel__header">
          <h2 id={headingId} className="panel__title">
            {title}
          </h2>
          <PanelExpandButton panelTitle={title} onClick={() => setExpanded(true)} />
        </div>
        <div className="panel__body">{children}</div>
      </GlassPanel>
      <Modal open={expanded} onClose={() => setExpanded(false)} title={title} size="wide" body={expanded ? expandedView : null}>
        <Button variant="secondary" onClick={() => setExpanded(false)}>
          Close
        </Button>
      </Modal>
    </>
  );
}
