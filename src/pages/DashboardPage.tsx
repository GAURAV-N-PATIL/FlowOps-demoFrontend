import { DashboardIntro } from '../components/dashboard/DashboardIntro';

export function DashboardPage() {
  return (
    <main id="main-content" tabIndex={-1} className="dashboard">
      <div className="dashboard-hero">
        <DashboardIntro />
      </div>
    </main>
  );
}
