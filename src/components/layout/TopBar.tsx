import { useDemo } from '../../contexts/DemoContext';
import { FlowOpsBrand } from './FlowOpsBrand';
import { GlobalSearch } from './GlobalSearch';
import { HelpLink, NotificationLink, ProfileLink } from './HeaderActions';
import { PeriodSelector } from './PeriodSelector';

/** One horizontal band on desktop: brand, search, period, utilities. Wraps below 1280px. */
export function TopBar() {
  const { period, setPeriod, query, setQuery } = useDemo();

  return (
    <header className="topbar">
      <FlowOpsBrand />
      <div className="topbar__filters">
        <div className="topbar__search">
          <GlobalSearch value={query} onChange={setQuery} />
        </div>
        <PeriodSelector value={period} onChange={setPeriod} />
      </div>
      <div className="topbar__actions">
        <NotificationLink />
        <HelpLink />
        <ProfileLink />
      </div>
    </header>
  );
}
