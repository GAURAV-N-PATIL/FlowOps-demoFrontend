import { Lightbulb, TrendingDown, TriangleAlert, type LucideIcon } from 'lucide-react';
import { badgeMeta } from '../../data/status';
import { recommendations } from '../../data/panels';
import type { RecommendationIcon } from '../../types/panels';
import { StatusBadge } from '../ui/StatusBadge';
import { DashboardPanel } from './DashboardPanel';

const recommendationIcons: Record<RecommendationIcon, LucideIcon> = {
  alert: TriangleAlert,
  lightbulb: Lightbulb,
  'trend-down': TrendingDown,
};

function RecommendationList({ expanded = false }: { expanded?: boolean }) {
  return (
    <ul role="list" className="rec-list" data-expanded={expanded ? 'true' : undefined}>
      {recommendations.map((item) => {
        const Icon = recommendationIcons[item.icon];
        return (
          <li key={item.id}>
            <div className="rec-row" data-tone={badgeMeta[item.severity].tone}>
              <span className="rec-row__icon" aria-hidden="true">
                <Icon />
              </span>
              <span className="rec-row__body">
                <span className="rec-row__text">{item.text}</span>
                {expanded && <span className="rec-row__detail">{item.detail}</span>}
              </span>
              <StatusBadge status={item.severity} shape="tag" srPrefix="Severity:" />
            </div>
          </li>
        );
      })}
    </ul>
  );
}

export function AIRecommendationsPanel() {
  return (
    <DashboardPanel
      id="panel-recs"
      title="AI recommendations"
      className="panel--recs"
      expandedView={<RecommendationList expanded />}
    >
      <RecommendationList />
    </DashboardPanel>
  );
}
