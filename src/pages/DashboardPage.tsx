import { DashboardIntro } from '../components/dashboard/DashboardIntro';
import { MetricsCluster } from '../components/dashboard/MetricsCluster';
import { SectionHeading } from '../components/dashboard/SectionHeading';
import { WorkflowStatusLegend } from '../components/dashboard/WorkflowStatusLegend';
import { AIRecommendationsPanel } from '../components/panels/AIRecommendationsPanel';
import { ActiveWorkflowPanel } from '../components/panels/ActiveWorkflowPanel';
import { PendingApprovalsPanel } from '../components/panels/PendingApprovalsPanel';
import { WorkflowMap } from '../components/workflow-map/WorkflowMap';

export function DashboardPage() {
  return (
    <main id="main-content" tabIndex={-1} className="dashboard">
      <div className="dashboard-hero">
        <DashboardIntro />
        <MetricsCluster />
      </div>
      <section aria-labelledby="workflow-map-title" className="workflow-section">
        <div className="workflow-section__head">
          <SectionHeading id="workflow-map-title">AI Workflow Map</SectionHeading>
          <WorkflowStatusLegend />
        </div>
        <WorkflowMap />
      </section>
      <div className="panel-row">
        <ActiveWorkflowPanel />
        <PendingApprovalsPanel />
        <AIRecommendationsPanel />
      </div>
    </main>
  );
}
