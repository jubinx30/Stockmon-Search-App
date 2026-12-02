import { useEffect, useRef } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { Header } from './Header';
import { TabBar } from './TabBar';
import { NotificationPanel } from './NotificationPanel';
import './AppShell.css';

/**
 * Mobile-first 390x844 phone shell containing header, scrollable page outlet,
 * floating bottom tab bar, and global notification dialog.
 */
export function AppShell() {
  const { pathname } = useLocation();
  const scrollRef = useRef(null);
  const isHome = pathname === '/';

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = 0;
    }
  }, [pathname]);

  return (
    <div className="app-viewport">
      <div className="phone-frame">
        {!isHome && <Header />}
        <main
          ref={scrollRef}
          className={`scroll-container no-scrollbar${
            isHome ? '' : ' scroll-container--with-header'
          }`}
        >
          <Outlet />
        </main>
        <TabBar />
        <NotificationPanel />
      </div>
    </div>
  );
}
