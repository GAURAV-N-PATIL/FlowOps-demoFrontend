import { FlowOpsMark } from '../components/layout/FlowOpsMark';
import { ButtonLink } from '../components/ui/Button';
import { GlassPanel } from '../components/ui/GlassPanel';

/** Branded catch-all for URLs that are not part of the demo at all. */
export function NotFoundPage() {
  return (
    <main id="main-content" tabIndex={-1} className="preview">
      <GlassPanel as="section" className="preview__card" aria-labelledby="not-found-title">
        <FlowOpsMark size={44} />
        <p className="preview__eyebrow">404 · Unknown route</p>
        <h1 id="not-found-title" className="preview__title">
          This route isn't in the demo
        </h1>
        <p className="preview__copy">
          The address you opened does not match a FlowOps page. Nothing was requested from a server;
          this is a frontend-only route check.
        </p>
        <div className="preview__actions">
          <ButtonLink to="/">Back to Automation Center</ButtonLink>
          <ButtonLink to="/preview/workflows" variant="secondary">
            Browse a feature preview
          </ButtonLink>
        </div>
        <p className="preview__note">Frontend demo · Sample data</p>
      </GlassPanel>
    </main>
  );
}
