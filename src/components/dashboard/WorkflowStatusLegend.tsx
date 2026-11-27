import { legendStatuses } from '../../data/status';
import { StatusBadge } from '../ui/StatusBadge';

/** Key for the status chips under the workflow cards. Dot color plus text, never color alone. */
export function WorkflowStatusLegend() {
  return (
    <ul role="list" aria-label="Status key" className="status-legend">
      {legendStatuses.map((status) => (
        <li key={status}>
          <StatusBadge status={status} />
        </li>
      ))}
    </ul>
  );
}
