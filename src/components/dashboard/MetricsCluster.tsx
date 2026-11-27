import { useDemo } from '../../contexts/DemoContext';
import { metricsByPeriod } from '../../data/metrics';
import { CreateWorkflowButton } from './CreateWorkflowButton';
import { MetricCard } from './MetricCard';

export function MetricsCluster() {
  const { period } = useDemo();
  const metrics = metricsByPeriod[period];

  return (
    <div className="metrics-cluster">
      <ul role="list" aria-label={`Key metrics for ${period.replace('-', ' ')}`} className="metrics-cluster__cards">
        {metrics.map((metric) => (
          <MetricCard key={metric.id} metric={metric} />
        ))}
      </ul>
      <CreateWorkflowButton />
    </div>
  );
}
