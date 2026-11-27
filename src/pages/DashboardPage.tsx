import { DashboardIntro } from '../components/dashboard/DashboardIntro';
import { MetricsCluster } from '../components/dashboard/MetricsCluster';

export function DashboardPage() {
  return (
    <main id="main-content" tabIndex={-1} className="dashboard">
      <div className="dashboard-hero">
        <DashboardIntro />
        <MetricsCluster />
      </div>
    </main>
  );
}
