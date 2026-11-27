import { activeWorkflows } from '../../data/panels';
import { StatusBadge } from '../ui/StatusBadge';
import { DashboardPanel } from './DashboardPanel';
import { ProgressSegments } from './ProgressSegments';

function ActiveWorkflowList({ expanded = false }: { expanded?: boolean }) {
  return (
    <ul role="list" className="workflow-list" data-expanded={expanded ? 'true' : undefined}>
      {activeWorkflows.map((workflow) => (
        <li key={workflow.id} className="workflow-row">
          <div className="workflow-row__head">
            <span className="workflow-row__name">{workflow.name}</span>
            <StatusBadge status={workflow.status} />
            <span className="workflow-row__percent">{workflow.progress}%</span>
          </div>
          <ProgressSegments value={workflow.progress} label={`${workflow.name} progress`} />
          {expanded && <p className="workflow-row__detail">{workflow.detail}</p>}
        </li>
      ))}
    </ul>
  );
}

export function ActiveWorkflowPanel() {
  return (
    <DashboardPanel
      id="panel-active"
      title="Active Workflow"
      className="panel--active"
      expandedView={<ActiveWorkflowList expanded />}
    >
      <ActiveWorkflowList />
    </DashboardPanel>
  );
}
