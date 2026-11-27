import { navAriaLabel, navItems } from '../../data/navigation';
import { CountBadge } from '../ui/CountBadge';
import { IconNavLink } from '../ui/IconButton';

/**
 * Secondary destinations that already live in the profile popover are left out of the phone bar so
 * six primary destinations keep comfortable 44px touch targets.
 */
const mobileNavItems = navItems.filter((item) => item.id !== 'settings' && item.id !== 'sign-out');

/** Bottom navigation for phones: the primary destinations as icon-only controls. */
export function MobileNavigation() {
  return (
    <nav aria-label="Primary (mobile)" className="mobile-nav glass md:hidden">
      <ul role="list" className="mobile-nav__list">
        {mobileNavItems.map((item) => {
          const Icon = item.icon;
          return (
            <li key={item.id} className="mobile-nav__item">
              <IconNavLink to={item.to} end={item.to === '/'} label={navAriaLabel(item)}>
                <Icon aria-hidden="true" />
                {item.badge && <CountBadge>{item.badge}</CountBadge>}
              </IconNavLink>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
