import type { CSSProperties } from 'react';
import { List, X } from 'lucide-react';
import { priorityKeyItems } from '../../data/workflows';
import { formatCount } from '../../utils/format';

export const PRIORITY_KEY_ID = 'priority-key';

interface PriorityKeyProps {
  open: boolean;
  /** Position inside the map canvas (percentages). */
  style: CSSProperties;
}

/** Floating glass key: stacked sheets, the front one lists the four priority levels. */
export function PriorityKey({ open, style }: PriorityKeyProps) {
  return (
    <div id={PRIORITY_KEY_ID} className="priority-key" role="group" aria-label="Priority key" hidden={!open} style={style}>
      <span className="priority-key__sheet priority-key__sheet--back2" aria-hidden="true" />
      <span className="priority-key__sheet priority-key__sheet--back1" aria-hidden="true" />
      <ul role="list" className="priority-key__sheet priority-key__sheet--front">
        {priorityKeyItems.map((item) => (
          <li key={item.id} className="priority-key__row">
            <span className="priority-key__badge" data-tone={item.tone}>
              {formatCount(item.count)}
            </span>
            <span className="priority-key__label">{item.label}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

interface PriorityKeyToggleProps {
  open: boolean;
  onToggle: () => void;
  style: CSSProperties;
}

/** The round button on the highlighted card: hides or shows the key. */
export function PriorityKeyToggle({ open, onToggle, style }: PriorityKeyToggleProps) {
  return (
    <button
      type="button"
      className="priority-key-toggle"
      aria-expanded={open}
      aria-controls={PRIORITY_KEY_ID}
      aria-label={open ? 'Hide priority key' : 'Show priority key'}
      style={style}
      onClick={onToggle}
    >
      {open ? <X aria-hidden="true" /> : <List aria-hidden="true" />}
    </button>
  );
}
