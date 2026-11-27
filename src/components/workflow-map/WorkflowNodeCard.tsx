import type { WorkflowNode } from '../../types/workflow';
import { formatCount } from '../../utils/format';
import { NodeCardArt } from './NodeCardArt';
import { nodeIcons } from './nodeIcons';

interface WorkflowNodeCardProps {
  node: WorkflowNode;
  selected: boolean;
  onSelect: (id: string) => void;
  /** Id of the status chip under the card, so the status is read with the card. */
  describedBy?: string;
}

/**
 * One workflow step. The silhouette is an inline SVG; the text, icon and numbers are real HTML on top,
 * sized in container units so they scale with the card.
 */
export function WorkflowNodeCard({ node, selected, onSelect, describedBy }: WorkflowNodeCardProps) {
  const Icon = nodeIcons[node.icon];

  return (
    <button
      type="button"
      className="node-card"
      data-variant={node.variant}
      data-selected={selected ? 'true' : undefined}
      aria-haspopup="dialog"
      aria-describedby={describedBy}
      onClick={() => onSelect(node.id)}
    >
      <NodeCardArt variant={node.variant} showOrb={node.variant !== 'highlight'} />
      <span className="node-card__icon" aria-hidden="true">
        <Icon />
      </span>
      <span className="node-card__title">{node.title}</span>
      <span className="node-card__count">{formatCount(node.count)}</span>
      <span className="node-card__detail">{node.detail}</span>
    </button>
  );
}
