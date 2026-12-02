import { useEffect, useRef } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { DeviceWrapper } from './DeviceWrapper';
import { Header } from './Header';
import { TabBar } from './TabBar';
import { NotificationPanel } from './NotificationPanel';
import './AppShell.css';

/**
 * Mobile-first shell containing header, scrollable page outlet,
 * floating bottom tab bar, and global notification dialog inside DeviceWrapper.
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
    <DeviceWrapper>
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
    </DeviceWrapper>
  );
}
