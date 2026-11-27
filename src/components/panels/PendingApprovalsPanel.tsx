import { Clock } from 'lucide-react';
import { useDemo } from '../../contexts/DemoContext';
import type { Approval } from '../../types/panels';
import { StatusBadge } from '../ui/StatusBadge';
import { DashboardPanel } from './DashboardPanel';

function Waiting({ value }: { value: string }) {
  return (
    <span className="wait">
      <Clock aria-hidden="true" />
      {value}
    </span>
  );
}

function ApprovalsContent({ approvals, expanded = false }: { approvals: readonly Approval[]; expanded?: boolean }) {
  return (
    <div className="approvals" data-expanded={expanded ? 'true' : undefined}>
      <table className="approvals-table">
        <caption className="sr-only">Pending approvals.</caption>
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
            <tr key={approval.id}>
              <th scope="row">{approval.request}</th>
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
            <div className="approval-card">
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
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function PendingApprovalsPanel() {
  const { approvals } = useDemo();

  return (
    <DashboardPanel
      id="panel-approvals"
      title="Pending approvals"
      className="panel--approvals"
      expandedView={<ApprovalsContent approvals={approvals} expanded />}
    >
      <ApprovalsContent approvals={approvals} />
    </DashboardPanel>
  );
}
