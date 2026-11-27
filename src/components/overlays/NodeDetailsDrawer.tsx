import { formatCount } from '../../utils/format';
import type { WorkflowNode } from '../../types/workflow';
import { previewPath } from '../../data/navigation';
import { nodeIcons } from '../workflow-map/nodeIcons';
import { StatusBadge } from '../ui/StatusBadge';
import { Button, ButtonLink } from '../ui/Button';
import { Drawer } from './Drawer';

interface NodeDetailsDrawerProps {
  node: WorkflowNode | null;
  onClose: () => void;
}

/** Local details for the selected workflow node. Nothing here is saved or sent anywhere. */
export function NodeDetailsDrawer({ node, onClose }: NodeDetailsDrawerProps) {
  const Icon = node ? nodeIcons[node.icon] : null;

  return (
    <Drawer
      open={node !== null}
      onClose={onClose}
      title={node?.title ?? 'Workflow step'}
      leading={
        Icon && (
          <span className="drawer__icon" aria-hidden="true">
            <Icon />
          </span>
        )
      }
    >
      {node && (
        <>
          <div className="drawer__summary">
            <span className="drawer__count">{formatCount(node.count)}</span>
            <div className="drawer__summary-text">
              <span className="drawer__detail">{node.detail}</span>
              <StatusBadge status={node.status} />
            </div>
          </div>
          <p className="drawer__description">{node.description}</p>
          <ul role="list" className="drawer__list">
            {node.details.map((line) => (
              <li key={line}>{line}</li>
            ))}
          </ul>
          <p className="drawer__note">Sample data for this frontend demo.</p>
          <div className="drawer__footer">
            <ButtonLink to={previewPath('workflows')} variant="secondary">
              Open workflow preview
            </ButtonLink>
            <Button onClick={onClose}>Close</Button>
          </div>
        </>
      )}
    </Drawer>
  );
}
