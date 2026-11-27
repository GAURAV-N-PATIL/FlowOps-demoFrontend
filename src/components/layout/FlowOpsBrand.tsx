import { Link } from 'react-router-dom';
import { FlowOpsMark } from './FlowOpsMark';

export function FlowOpsBrand() {
  return (
    <Link to="/" className="brand" aria-label="FlowOps, go to dashboard">
      <FlowOpsMark size={36} />
      <span className="brand__word">FlowOps</span>
    </Link>
  );
}
