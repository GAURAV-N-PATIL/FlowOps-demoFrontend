import { Link } from 'react-router-dom';
import { FlowOpsMark } from './FlowOpsMark';

interface FlowOpsBrandProps {
  /** Smaller mark, no wordmark. */
  compact?: boolean;
}

export function FlowOpsBrand({ compact = false }: FlowOpsBrandProps) {
  return (
    <Link to="/" className="brand" aria-label="FlowOps, go to dashboard">
      <FlowOpsMark size={compact ? 30 : 36} />
      {!compact && <span className="brand__word">FlowOps</span>}
    </Link>
  );
}
