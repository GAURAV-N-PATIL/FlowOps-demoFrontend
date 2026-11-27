import { useState, type KeyboardEvent } from 'react';
import { Clock } from 'lucide-react';
import { useDemo } from '../../contexts/DemoContext';
import type { Approval, ApprovalState } from '../../types/panels';
import { Modal } from '../overlays/Modal';
import { Button } from '../ui/Button';
import { StatusBadge } from '../ui/StatusBadge';
import { DashboardPanel } from './DashboardPanel';

const stateLabels: Record<ApprovalState, string> = {
  pending: 'Pending',
  approved: 'Approved',
  rejected: 'Rejected',
};

function ApprovalStateTag({ state }: { state: ApprovalState }) {
  return (
    <span className="approval-state" data-state={state}>
      {stateLabels[state]}
    </span>
  );
}

function Waiting({ value }: { value: string }) {
  return (
    <span className="wait">
      <Clock aria-hidden="true" />
      {value}
    </span>
  );
}

interface ApprovalsContentProps {
  approvals: readonly Approval[];
  expanded?: boolean;
  selectedId: string | null;
  onSelect: (id: string) => void;
}

/**
 * Five-column table from tablet width up; stacked cards on phones. Both come from the same data and
 * CSS shows one of them, so a five-column table is never squeezed onto a small screen.
 */
function ApprovalsContent({ approvals, expanded = false, selectedId, onSelect }: ApprovalsContentProps) {
  const handleRowKeyDown = (event: KeyboardEvent<HTMLElement>, id: string) => {
    if (event.key !== 'Enter' && event.key !== ' ') return;
    event.preventDefault();
    onSelect(id);
  };

  return (
    <div className="approvals" data-expanded={expanded ? 'true' : undefined}>
      <table className="approvals-table">
        <caption className="sr-only">Pending approvals. Select a request to open its demo details.</caption>
        <colgroup>
          <col style={{ width: '29%' }} />
          <col style={{ width: '19%' }} />
          <col style={{ width: '19%' }} />
          <col style={{ width: '17%' }} />
          <col style={{ width: '16%' }} />
        </colgroup>
        <thead>
          <tr>
            <th scope="col">Request</th>
            <th scope="col">Department</th>
            <th scope="col">Owner</th>
            <th scope="col">Risk level</th>
            <th scope="col">Waiting</th>
          </tr>
        </thead>
        <tbody>
          {approvals.map((approval) => (
            <tr
              key={approval.id}
              data-state={approval.state}
              data-selected={approval.id === selectedId ? 'true' : undefined}
              onClick={() => onSelect(approval.id)}
            >
              <th scope="row">
                <button
                  type="button"
                  className="approval-open"
                  onClick={(event) => {
                    event.stopPropagation();
                    onSelect(approval.id);
                  }}
                >
                  {approval.request}
                </button>
                {approval.state !== 'pending' && <ApprovalStateTag state={approval.state} />}
              </th>
              <td>{approval.department}</td>
              <td>{approval.owner}</td>
              <td>
                <StatusBadge status={approval.risk} shape="tag" srPrefix="Risk level:" />
              </td>
              <td>
                <Waiting value={approval.waiting} />
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <ul role="list" className="approval-cards">
        {approvals.map((approval) => (
          <li key={approval.id}>
            <button
              type="button"
              className="approval-card"
              data-state={approval.state}
              onClick={() => onSelect(approval.id)}
              onKeyDown={(event) => handleRowKeyDown(event, approval.id)}
            >
              <span className="approval-card__head">
                <span className="approval-card__title">{approval.request}</span>
                <StatusBadge status={approval.risk} shape="tag" srPrefix="Risk level:" />
              </span>
              <span className="approval-card__facts">
                <span>
                  <span className="approval-card__fact-label">Department</span>
                  <span className="approval-card__fact-value">{approval.department}</span>
                </span>
                <span>
                  <span className="approval-card__fact-label">Owner</span>
                  <span className="approval-card__fact-value">{approval.owner}</span>
                </span>
                <span>
                  <span className="approval-card__fact-label">Waiting</span>
                  <span className="approval-card__fact-value">
                    <Waiting value={approval.waiting} />
                  </span>
                </span>
              </span>
              {approval.state !== 'pending' && <ApprovalStateTag state={approval.state} />}
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function PendingApprovalsPanel() {
  const { approvals, decideApproval } = useDemo();
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const selected = approvals.find((approval) => approval.id === selectedId) ?? null;

  const decide = (state: 'approved' | 'rejected') => {
    if (!selected) return;
    decideApproval(selected.id, state);
    setSelectedId(null);
  };

  return (
    <>
      <DashboardPanel
        id="panel-approvals"
        title="Pending approvals"
        className="panel--approvals"
        expandedView={
          <ApprovalsContent
            approvals={approvals}
            expanded
            selectedId={selectedId}
            onSelect={setSelectedId}
          />
        }
      >
        <ApprovalsContent approvals={approvals} selectedId={selectedId} onSelect={setSelectedId} />
      </DashboardPanel>

      <Modal
        open={selected !== null}
        onClose={() => setSelectedId(null)}
        title={selected?.request ?? 'Approval details'}
        description="Approval details are sample data. Decisions only change this browser tab."
        body={
          selected && (
            <div className="detail">
              <dl className="detail__grid">
                <div>
                  <dt>Department</dt>
                  <dd>{selected.department}</dd>
                </div>
                <div>
                  <dt>Owner</dt>
                  <dd>{selected.owner}</dd>
                </div>
                <div>
                  <dt>Risk level</dt>
                  <dd>
                    <StatusBadge status={selected.risk} shape="tag" srPrefix="Risk level:" />
                  </dd>
                </div>
                <div>
                  <dt>Waiting</dt>
                  <dd>
                    <Waiting value={selected.waiting} />
                  </dd>
                </div>
                <div>
                  <dt>Demo status</dt>
                  <dd>
                    <ApprovalStateTag state={selected.state} />
                  </dd>
                </div>
              </dl>
              <p className="detail__note">No approver, notification or external system is connected.</p>
            </div>
          )
        }
      >
        {selected?.state === 'pending' ? (
          <>
            <Button variant="secondary" onClick={() => decide('rejected')}>
              Reject (demo)
            </Button>
            <Button onClick={() => decide('approved')}>Approve (demo)</Button>
          </>
        ) : (
          <Button variant="secondary" onClick={() => setSelectedId(null)}>
            Close
          </Button>
        )}
      </Modal>
    </>
  );
}
