import { useState, type CSSProperties } from 'react';
import { useDemo } from '../../contexts/DemoContext';
import { workflowNodes } from '../../data/workflows';
import { useScrollEdges } from '../../hooks/useScrollEdges';
import { NodeDetailsDrawer } from '../overlays/NodeDetailsDrawer';
import { StatusBadge } from '../ui/StatusBadge';
import { ConnectorLayer } from './ConnectorLayer';
import {
  ART_HEIGHT,
  ART_ORB,
  ART_WIDTH,
  KEY_BOX,
  MAP_HEIGHT,
  MAP_WIDTH,
  connectorPath,
  nodeBox,
  percent,
} from './geometry';
import { PriorityKey, PriorityKeyToggle } from './PriorityKey';
import { WorkflowNodeCard } from './WorkflowNodeCard';

const boxes = workflowNodes.map((_, index) => nodeBox(index));
const connectorPaths = boxes.slice(0, -1).map((box, index) => connectorPath(box, boxes[index + 1]!));

// The round toggle sits where the other cards have their orb.
const TOGGLE_SIZE = 40;
const toggleStyle: CSSProperties = {
  left: percent(ART_ORB.cx - TOGGLE_SIZE / 2, ART_WIDTH),
  top: percent(ART_ORB.cy - TOGGLE_SIZE / 2, ART_HEIGHT),
  width: percent(TOGGLE_SIZE, ART_WIDTH),
};

/**
 * The AI workflow map: six cards in a zig-zag, S-curve connectors behind them, the floating priority
 * key above the highlighted card, and a local details drawer. Below ~1280px the canvas keeps its size
 * and scrolls sideways instead of squeezing the cards.
 */
export function WorkflowMap() {
  const { selectedNodeId, selectNode } = useDemo();
  const [keyOpen, setKeyOpen] = useState(true);
  const { ref: scrollerRef, scrollable, atStart, atEnd } = useScrollEdges<HTMLDivElement>();

  const selected = workflowNodes.find((node) => node.id === selectedNodeId) ?? null;
  const highlightIndex = workflowNodes.findIndex((node) => node.variant === 'highlight');
  const highlightBox = highlightIndex >= 0 ? boxes[highlightIndex] : undefined;

  const keyStyle: CSSProperties | undefined = highlightBox && {
    left: percent(highlightBox.x + KEY_BOX.offsetX, MAP_WIDTH),
    top: percent(highlightBox.y + KEY_BOX.overlap - KEY_BOX.height, MAP_HEIGHT),
    width: percent(KEY_BOX.width, MAP_WIDTH),
    height: percent(KEY_BOX.height, MAP_HEIGHT),
  };

  return (
    <div
      className="workflow-map"
      data-scrollable={scrollable ? 'true' : undefined}
      data-fade-start={scrollable && !atStart ? 'true' : undefined}
      data-fade-end={scrollable && !atEnd ? 'true' : undefined}
    >
      <div ref={scrollerRef} className="workflow-map__scroller">
        <div className="workflow-map__canvas" style={{ aspectRatio: `${MAP_WIDTH} / ${MAP_HEIGHT}` }}>
          <ConnectorLayer paths={connectorPaths} />
          {keyStyle && <PriorityKey open={keyOpen} style={keyStyle} />}
          <ol role="list" className="workflow-map__nodes" aria-label="Workflow steps">
            {workflowNodes.map((node, index) => {
              const box = boxes[index]!;
              const chipId = `${node.id}-status`;
              return (
                <li
                  key={node.id}
                  className="workflow-node"
                  style={{
                    left: percent(box.x, MAP_WIDTH),
                    top: percent(box.y, MAP_HEIGHT),
                    width: percent(box.w, MAP_WIDTH),
                  }}
                >
                  <WorkflowNodeCard
                    node={node}
                    selected={node.id === selectedNodeId}
                    onSelect={selectNode}
                    describedBy={node.showStatusChip ? chipId : undefined}
                  />
                  {node.variant === 'highlight' && (
                    <PriorityKeyToggle open={keyOpen} onToggle={() => setKeyOpen((value) => !value)} style={toggleStyle} />
                  )}
                  {node.showStatusChip && <StatusBadge id={chipId} status={node.status} className="workflow-node__chip" />}
                </li>
              );
            })}
          </ol>
        </div>
      </div>
      <p className="workflow-map__hint">Swipe sideways to see every step</p>
      <NodeDetailsDrawer node={selected} onClose={() => selectNode(null)} />
    </div>
  );
}
