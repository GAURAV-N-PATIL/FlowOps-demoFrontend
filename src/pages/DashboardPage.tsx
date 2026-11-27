import { useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { DashboardIntro } from '../components/dashboard/DashboardIntro';
import { MetricsCluster } from '../components/dashboard/MetricsCluster';
import { SectionHeading } from '../components/dashboard/SectionHeading';
import { WorkflowStatusLegend } from '../components/dashboard/WorkflowStatusLegend';
import { AIRecommendationsPanel } from '../components/panels/AIRecommendationsPanel';
import { ActiveWorkflowPanel } from '../components/panels/ActiveWorkflowPanel';
import { PendingApprovalsPanel } from '../components/panels/PendingApprovalsPanel';
import { WorkflowMap } from '../components/workflow-map/WorkflowMap';
import { useReducedMotion } from '../hooks/useReducedMotion';

gsap.registerPlugin(useGSAP);

interface DashboardLocationState {
  targetId?: string;
}

export function DashboardPage() {
  const location = useLocation();
  const reducedMotion = useReducedMotion();
  const rootRef = useRef<HTMLElement>(null);
  const targetId = (location.state as DashboardLocationState | null)?.targetId;

  /**
   * One scoped entrance timeline for the dashboard content. Connector paths use pathLength=1, so
   * stroke-dasharray/offset can draw them without measuring each path. useGSAP reverts the context
   * on unmount and StrictMode replay, which prevents duplicated timelines or stranded inline styles.
   */
  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add('(prefers-reduced-motion: no-preference)', () => {
        const scope = rootRef.current;
        if (!scope) return;

        const intro = scope.querySelector('.intro');
        const metrics = scope.querySelectorAll('.metric-card');
        const createButton = scope.querySelector('.metrics-cluster .btn');
        const workflowHead = scope.querySelector('.workflow-section__head');
        const nodes = scope.querySelectorAll('.workflow-node');
        const connectorLines = scope.querySelectorAll<SVGPathElement>('.connector__line');
        const connectorGlows = scope.querySelectorAll<SVGPathElement>('.connector__glow');
        const priorityKey = scope.querySelector('.priority-key');
        const panels = scope.querySelectorAll('.panel');

        gsap.set(connectorLines, { strokeDasharray: 1, strokeDashoffset: 1 });
        gsap.set(connectorGlows, { autoAlpha: 0 });

        const tl = gsap.timeline({ defaults: { ease: 'power2.out' } });

        if (intro) {
          tl.from(intro, { autoAlpha: 0, y: 16, duration: 0.5 });
        }
        if (metrics.length > 0) {
          tl.from(metrics, { autoAlpha: 0, y: 14, duration: 0.36, stagger: 0.05 }, '-=0.32');
        }
        if (createButton) {
          tl.from(createButton, { autoAlpha: 0, y: 10, duration: 0.32 }, '-=0.22');
        }
        if (workflowHead) {
          tl.from(workflowHead, { autoAlpha: 0, y: 8, duration: 0.36 }, '-=0.18');
        }
        if (nodes.length > 0) {
          tl.from(nodes, { autoAlpha: 0, y: 14, duration: 0.38, stagger: 0.06 }, '-=0.15');
        }
        if (connectorLines.length > 0) {
          tl.to(connectorLines, { strokeDashoffset: 0, duration: 0.5, stagger: 0.035, ease: 'power2.inOut' }, '>');
        }
        if (connectorGlows.length > 0) {
          tl.to(connectorGlows, { autoAlpha: 1, duration: 0.32, stagger: 0.035 }, '<');
        }
        if (priorityKey) {
          tl.from(priorityKey, { autoAlpha: 0, y: 8, duration: 0.34 }, '<0.1');
        }
        if (panels.length > 0) {
          tl.from(panels, { autoAlpha: 0, y: 14, duration: 0.38, stagger: 0.05 }, '-=0.65');
        }

        return () => {
          tl.kill();
        };
      });

      return () => mm.revert();
    },
    { scope: rootRef },
  );

  // Search results can send us here with a section to reveal once the dashboard has mounted.
  useEffect(() => {
    if (!targetId) return;
    const frame = window.requestAnimationFrame(() => {
      document
        .getElementById(targetId)
        ?.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth', block: 'center' });
    });
    return () => window.cancelAnimationFrame(frame);
  }, [targetId, reducedMotion]);

  return (
    <main ref={rootRef} id="main-content" tabIndex={-1} className="dashboard">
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
