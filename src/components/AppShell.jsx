import { useEffect, useRef, useState } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { DeviceWrapper } from './DeviceWrapper';
import { Header } from './Header';
import { TabBar } from './TabBar';
import { NotificationPanel } from './NotificationPanel';
import './AppShell.css';

const ROUTE_ORDER = ['/', '/services', '/process', '/team', '/contact'];

/**
 * Mobile-first shell containing header, scrollable page outlet,
 * floating bottom tab bar, and global notification dialog inside DeviceWrapper.
 */
export function AppShell() {
  const { pathname } = useLocation();
  const scrollRef = useRef(null);
  const prevPathRef = useRef(pathname);
  const [slideDir, setSlideDir] = useState('none');
  const isHome = pathname === '/';

  useEffect(() => {
    const prevIdx = ROUTE_ORDER.indexOf(prevPathRef.current);
    const nextIdx = ROUTE_ORDER.indexOf(pathname);
    if (prevPathRef.current !== pathname) {
      if (prevIdx !== -1 && nextIdx !== -1) {
        setSlideDir(nextIdx > prevIdx ? 'forward' : 'backward');
      } else {
        setSlideDir('forward');
      }
      prevPathRef.current = pathname;
    }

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
          <div key={pathname} className={`page-slide page-slide--${slideDir}`}>
            <Outlet />
          </div>
        </main>
        <TabBar />
        <NotificationPanel />
      </div>
    </DeviceWrapper>
  );
}
