import { Bell } from 'lucide-react';
import { useNotifications } from '../context/useNotifications';
import './NotificationBell.css';

/**
 * 44px round notification trigger button with unread count badge.
 */
export function NotificationBell({ variant = 'light' }) {
  const { isOpen, toggleOpen, unreadCount, hasUnread } = useNotifications();
  const label = hasUnread ? `Notifications, ${unreadCount} unread` : 'Notifications';

  return (
    <button
      type="button"
      onClick={toggleOpen}
      aria-label={label}
      aria-expanded={isOpen}
      className={`notif-bell notif-bell--${variant}`}
    >
      <Bell size={21} strokeWidth={1.9} aria-hidden="true" />
      {hasUnread && <span className="notif-bell__badge">{unreadCount}</span>}
    </button>
  );
}
