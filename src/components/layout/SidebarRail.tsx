import { navAriaLabel, navItems } from '../../data/navigation';
import { CountBadge } from '../ui/CountBadge';
import { IconNavLink } from '../ui/IconButton';
import { Tooltip } from '../ui/Tooltip';

/** Left icon rail (tablet and desktop). Below 768px MobileNavigation takes over. */
export function SidebarRail() {
  return (
    <nav aria-label="Primary" className="rail">
      <ul role="list" className="rail__list">
        {navItems.map((item) => {
          const Icon = item.icon;
          return (
            <li key={item.id}>
              <Tooltip label={item.label} side="right">
                <IconNavLink to={item.to} end={item.to === '/'} label={navAriaLabel(item)} className="rail__btn">
                  <Icon aria-hidden="true" />
                  {item.badge && <CountBadge>{item.badge}</CountBadge>}
                </IconNavLink>
              </Tooltip>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
