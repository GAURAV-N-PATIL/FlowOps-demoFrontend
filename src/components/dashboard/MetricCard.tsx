import type { Metric } from '../../types/dashboard';
import { GlassPanel } from '../ui/GlassPanel';

export function MetricCard({ metric }: { metric: Metric }) {
  const Icon = metric.icon;

  return (
    <GlassPanel as="li" className="metric-card">
      <div className="metric-card__head">
        <span className="metric-card__icon" aria-hidden="true">
          <Icon />
        </span>
        <span className="metric-card__label">{metric.label}</span>
      </div>
      <span className="metric-card__value">{metric.value}</span>
    </GlassPanel>
  );
}
