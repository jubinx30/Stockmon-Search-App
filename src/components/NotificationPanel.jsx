import { useEffect } from 'react';
import { FileText } from 'lucide-react';
import { useNotifications } from '../context/useNotifications';
import './NotificationPanel.css';

/**
 * Notification dialog panel with dimmed backdrop, Escape-to-close, and mark-all-read.
 */
export function NotificationPanel() {
  const { isOpen, close, markAllRead, items } = useNotifications();

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        close();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, close]);

  if (!isOpen) return null;

  return (
    <div className="notif-overlay">
      <button
        type="button"
        className="notif-backdrop"
        aria-label="Close notifications"
        onClick={close}
      />
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Notifications"
        className="notif-dialog"
      >
        <div className="notif-dialog__header">
          <h2 className="notif-dialog__title">Notifications</h2>
          <button
            type="button"
            onClick={markAllRead}
            className="notif-dialog__mark-read"
          >
            Mark all read
          </button>
        </div>

        {items.map((item) => (
          <div key={item.id} className="notif-item">
            <div
              className="notif-item__icon"
              style={{ backgroundColor: item.tintBg, color: item.tintColor }}
            >
              <FileText size={18} strokeWidth={2} aria-hidden="true" />
            </div>
            <div className="notif-item__content">
              <span className="notif-item__title">{item.title}</span>
              <span className="notif-item__body">{item.body}</span>
              <span className="notif-item__time">{item.time}</span>
            </div>
            {item.unread && (
              <span className="notif-item__dot" aria-label="Unread" />
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
