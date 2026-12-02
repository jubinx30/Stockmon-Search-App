import { useState, useCallback, useMemo } from 'react';
import { INITIAL_NOTIFICATIONS } from '../data/notifications';
import { NotificationsContext } from './useNotifications';

/**
 * Global provider for notification drawer state and unread status across routes.
 */
export function NotificationsProvider({ children }) {
  const [isOpen, setIsOpen] = useState(false);
  const [allRead, setAllRead] = useState(false);

  const toggleOpen = useCallback(() => {
    setIsOpen((prev) => !prev);
  }, []);

  const close = useCallback(() => {
    setIsOpen(false);
  }, []);

  const markAllRead = useCallback(() => {
    setAllRead(true);
  }, []);

  const value = useMemo(() => {
    const items = INITIAL_NOTIFICATIONS.map((item) => ({
      ...item,
      unread: !allRead,
    }));
    const unreadCount = allRead ? 0 : items.length;
    return {
      isOpen,
      toggleOpen,
      close,
      markAllRead,
      unreadCount,
      hasUnread: unreadCount > 0,
      items,
    };
  }, [isOpen, allRead, toggleOpen, close, markAllRead]);

  return (
    <NotificationsContext.Provider value={value}>
      {children}
    </NotificationsContext.Provider>
  );
}
