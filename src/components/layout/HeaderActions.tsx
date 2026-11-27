import { useState } from 'react';
import { Bell, ChevronDown, CircleHelp, LogOut, Settings2, UserRound } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useDemo } from '../../contexts/DemoContext';
import { demoNotifications } from '../../data/notifications';
import { previewPath } from '../../data/navigation';
import { CountBadge } from '../ui/CountBadge';
import { IconButton } from '../ui/IconButton';
import { Popover } from '../ui/Popover';
import { Tooltip } from '../ui/Tooltip';

const notificationCount = (count: number) => String(count).padStart(2, '0');

export function NotificationLink() {
  const { notify } = useDemo();
  const [unreadIds, setUnreadIds] = useState<ReadonlySet<string>>(
    () => new Set(demoNotifications.map((item) => item.id)),
  );

  const markRead = (id: string) => {
    if (!unreadIds.has(id)) return;
    setUnreadIds((current) => {
      const next = new Set(current);
      next.delete(id);
      return next;
    });
    notify('Notification marked read (demo only).', 'success');
  };

  const markAllRead = () => {
    if (unreadIds.size === 0) return;
    setUnreadIds(new Set());
    notify('All demo notifications marked read.', 'success');
  };

  return (
    <Popover
      label="Notifications"
      trigger={({ open, toggle, controlsId }) => (
        <Tooltip label="Notifications" side="bottom">
          <IconButton
            label={unreadIds.size > 0 ? `Notifications, ${unreadIds.size} unread` : 'Notifications, no unread items'}
            aria-haspopup="dialog"
            aria-expanded={open}
            aria-controls={controlsId}
            onClick={toggle}
          >
            <Bell aria-hidden="true" />
            {unreadIds.size > 0 && <CountBadge>{notificationCount(unreadIds.size)}</CountBadge>}
          </IconButton>
        </Tooltip>
      )}
    >
      <div className="popover__head">
        <div>
          <p className="popover__title">Notifications</p>
          <p className="popover__subtitle">{unreadIds.size} unread sample updates</p>
        </div>
        {unreadIds.size > 0 && (
          <button type="button" className="popover__action" onClick={markAllRead}>
            Mark all read
          </button>
        )}
      </div>
      <ul role="list" className="notification-list">
        {demoNotifications.map((item) => {
          const unread = unreadIds.has(item.id);
          return (
            <li key={item.id}>
              <button
                type="button"
                className="notification"
                data-unread={unread ? 'true' : undefined}
                aria-label={unread ? `Mark "${item.title}" as read` : item.title}
                onClick={() => markRead(item.id)}
              >
                <span className="notification__dot" aria-hidden="true" />
                <span className="notification__body">
                  <span className="notification__title">{item.title}</span>
                  <span className="notification__detail">{item.detail}</span>
                  <span className="notification__time">{item.time}</span>
                </span>
              </button>
            </li>
          );
        })}
      </ul>
      <Link to={previewPath('notifications')} className="popover__link">
        View all notifications
      </Link>
    </Popover>
  );
}

export function HelpLink() {
  return (
    <Popover
      label="Help"
      trigger={({ open, toggle, controlsId }) => (
        <Tooltip label="Help" side="bottom">
          <IconButton
            label="Help and demo notes"
            aria-haspopup="dialog"
            aria-expanded={open}
            aria-controls={controlsId}
            onClick={toggle}
          >
            <CircleHelp aria-hidden="true" />
          </IconButton>
        </Tooltip>
      )}
    >
      <div className="popover__head">
        <div>
          <p className="popover__title">Help & demo notes</p>
          <p className="popover__subtitle">Frontend demo · Sample data</p>
        </div>
      </div>
      <p className="popover__copy">
        FlowOps is a frontend-only showcase. Search, approvals, recommendations and workflow creation
        all run locally and reset when the page reloads.
      </p>
      <div className="popover__links">
        <Link to={previewPath('help')} className="popover__link">
          Open help preview
        </Link>
        <Link to={previewPath('workflows')} className="popover__link">
          Browse workflow preview
        </Link>
      </div>
    </Popover>
  );
}

const profileLinks = [
  { id: 'profile', label: 'View profile', icon: UserRound },
  { id: 'settings', label: 'Preferences', icon: Settings2 },
  { id: 'sign-out', label: 'Sign out (demo)', icon: LogOut },
] as const;

export function ProfileLink() {
  return (
    <Popover
      label="Profile menu"
      trigger={({ open, toggle, controlsId }) => (
        <button
          type="button"
          className="pill profile"
          aria-label="Profile: Liam Anderson, Operations Manager"
          aria-haspopup="dialog"
          aria-expanded={open}
          aria-controls={controlsId}
          onClick={toggle}
        >
          <span className="profile__avatar" aria-hidden="true">
            LA
          </span>
          <span className="profile__text">
            <span className="profile__name">Liam Anderson</span>
            <span className="profile__role">Operations Manager</span>
          </span>
          <ChevronDown className="profile__chevron" aria-hidden="true" />
        </button>
      )}
    >
      <div className="popover__profile">
        <span className="profile__avatar" aria-hidden="true">
          LA
        </span>
        <div>
          <p className="popover__title">Liam Anderson</p>
          <p className="popover__subtitle">Operations Manager · Sample profile</p>
        </div>
      </div>
      <ul role="list" className="popover__menu">
        {profileLinks.map((item) => {
          const Icon = item.icon;
          return (
            <li key={item.id}>
              <Link to={previewPath(item.id)} className="popover__menu-link">
                <Icon aria-hidden="true" />
                {item.label}
              </Link>
            </li>
          );
        })}
      </ul>
      <p className="popover__note">No real account, sign-in or preferences are connected.</p>
    </Popover>
  );
}
