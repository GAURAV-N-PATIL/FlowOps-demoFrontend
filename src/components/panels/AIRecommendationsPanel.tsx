import { useState } from 'react';
import { Check, Lightbulb, TrendingDown, TriangleAlert, type LucideIcon } from 'lucide-react';
import { useDemo } from '../../contexts/DemoContext';
import { badgeMeta } from '../../data/status';
import { recommendations } from '../../data/panels';
import type { Recommendation, RecommendationIcon } from '../../types/panels';
import { Modal } from '../overlays/Modal';
import { Button } from '../ui/Button';
import { StatusBadge } from '../ui/StatusBadge';
import { DashboardPanel } from './DashboardPanel';

const recommendationIcons: Record<RecommendationIcon, LucideIcon> = {
  alert: TriangleAlert,
  lightbulb: Lightbulb,
  'trend-down': TrendingDown,
};

interface RecommendationListProps {
  expanded?: boolean;
  selectedId: string | null;
  onSelect: (id: string) => void;
  reviewed: ReadonlySet<string>;
}

function RecommendationList({ expanded = false, selectedId, onSelect, reviewed }: RecommendationListProps) {
  return (
    <ul role="list" className="rec-list" data-expanded={expanded ? 'true' : undefined}>
      {recommendations.map((item) => {
        const Icon = recommendationIcons[item.icon];
        const isReviewed = reviewed.has(item.id);
        return (
          <li key={item.id}>
            <button
              type="button"
              className="rec-row"
              data-tone={badgeMeta[item.severity].tone}
              data-reviewed={isReviewed ? 'true' : undefined}
              data-selected={item.id === selectedId ? 'true' : undefined}
              onClick={() => onSelect(item.id)}
            >
              <span className="rec-row__icon" aria-hidden="true">
                <Icon />
              </span>
              <span className="rec-row__body">
                <span className="rec-row__text">{item.text}</span>
                {expanded && <span className="rec-row__detail">{item.detail}</span>}
                {isReviewed && (
                  <span className="reviewed-tag">
                    <Check aria-hidden="true" />
                    Reviewed (demo)
                  </span>
                )}
              </span>
              <StatusBadge status={item.severity} shape="tag" srPrefix="Severity:" />
            </button>
          </li>
        );
      })}
    </ul>
  );
}

export function AIRecommendationsPanel() {
  const { reviewedRecommendations, markRecommendationReviewed } = useDemo();
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const selected: Recommendation | null = recommendations.find((item) => item.id === selectedId) ?? null;
  const selectedReviewed = selected ? reviewedRecommendations.has(selected.id) : false;

  const markReviewed = () => {
    if (!selected) return;
    markRecommendationReviewed(selected.id);
    setSelectedId(null);
  };

  return (
    <>
      <DashboardPanel
        id="panel-recs"
        title="AI recommendations"
        className="panel--recs"
        expandedView={
          <RecommendationList
            expanded
            selectedId={selectedId}
            onSelect={setSelectedId}
            reviewed={reviewedRecommendations}
          />
        }
      >
        <RecommendationList selectedId={selectedId} onSelect={setSelectedId} reviewed={reviewedRecommendations} />
      </DashboardPanel>

      <Modal
        open={selected !== null}
        onClose={() => setSelectedId(null)}
        title="AI recommendation"
        description="Sample recommendation for the frontend demo. No AI service is connected."
        body={
          selected && (
            <div className="detail">
              <div className="detail__headline">
                <span className="detail__headline-text">{selected.text}</span>
                <StatusBadge status={selected.severity} shape="tag" srPrefix="Severity:" />
              </div>
              <p className="detail__copy">{selected.detail}</p>
              {selectedReviewed ? (
                <p className="reviewed-tag">
                  <Check aria-hidden="true" />
                  Marked reviewed (demo only)
                </p>
              ) : (
                <p className="detail__note">Marking reviewed only changes this browser tab.</p>
              )}
            </div>
          )
        }
      >
        {selected && !selectedReviewed ? (
          <>
            <Button variant="secondary" onClick={() => setSelectedId(null)}>
              Close
            </Button>
            <Button onClick={markReviewed}>Mark reviewed (demo)</Button>
          </>
        ) : (
          <Button variant="secondary" onClick={() => setSelectedId(null)}>
            Close
          </Button>
        )}
      </Modal>
    </>
  );
}
