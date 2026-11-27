import { useParams } from 'react-router-dom';
import { FlowOpsMark } from '../components/layout/FlowOpsMark';
import { ButtonLink } from '../components/ui/Button';
import { GlassPanel } from '../components/ui/GlassPanel';
import { isPreviewSlug, previewLabels } from '../data/navigation';
import { NotFoundPage } from './NotFoundPage';

/**
 * Branded destination for visible navigation items that are outside this prototype's scope.
 * Known slugs get the preview; unknown slugs fall through to the custom 404.
 */
export function PreviewPage() {
  const { feature = '' } = useParams();

  if (!isPreviewSlug(feature)) return <NotFoundPage />;

  const title = previewLabels[feature];

  return (
    <main id="main-content" tabIndex={-1} className="preview">
      <GlassPanel as="section" className="preview__card" aria-labelledby="preview-title">
        <FlowOpsMark size={44} />
        <p className="preview__eyebrow">Feature preview</p>
        <h1 id="preview-title" className="preview__title">
          {title}
        </h1>
        <p className="preview__copy">
          This destination is part of the FlowOps interface preview. Its full functionality is not
          connected in this frontend-only demo.
        </p>
        <p className="preview__copy">
          The dashboard is the working showcase: search, period KPIs, approvals, recommendations and
          workflow details all respond with local sample data.
        </p>
        <div className="preview__actions">
          <ButtonLink to="/">Back to Automation Center</ButtonLink>
        </div>
        <p className="preview__note">Frontend demo · Sample data</p>
      </GlassPanel>
    </main>
  );
}
