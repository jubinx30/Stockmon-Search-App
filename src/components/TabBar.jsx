import { useLayoutEffect, useRef, useState } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { Home, Briefcase, List, Users, MessageCircle } from 'lucide-react';
import './TabBar.css';

const TABS = [
  { to: '/', label: 'Home', Icon: Home },
  { to: '/services', label: 'Services', Icon: Briefcase },
  { to: '/process', label: 'Process', Icon: List },
  { to: '/team', label: 'Team', Icon: Users },
  { to: '/contact', label: 'Contact', Icon: MessageCircle },
];

/**
 * Floating bottom tab navigation with a sliding navy pill indicator.
 */
export function TabBar() {
  const { pathname } = useLocation();
  const navRef = useRef(null);
  const itemRefs = useRef({});
  const [slider, setSlider] = useState({ left: 0, width: 0, animate: false });
  const hasMeasuredRef = useRef(false);

  useLayoutEffect(() => {
    const updateSlider = (shouldAnimate) => {
      const activeEl = itemRefs.current[pathname] || itemRefs.current['/'];
      if (!activeEl) return;
      setSlider({
        left: activeEl.offsetLeft,
        width: activeEl.offsetWidth,
        animate: shouldAnimate,
      });
    };

    updateSlider(hasMeasuredRef.current);
    hasMeasuredRef.current = true;

    const navEl = navRef.current;
    if (!navEl || typeof ResizeObserver === 'undefined') return;
    const observer = new ResizeObserver(() => updateSlider(false));
    observer.observe(navEl);
    return () => observer.disconnect();
  }, [pathname]);

  return (
    <>
      <div aria-hidden="true" className="tab-bar-scrim" />
      <nav ref={navRef} aria-label="Main" className="tab-bar">
        <span
          aria-hidden="true"
          className={`tab-bar__slider${slider.animate ? ' tab-bar__slider--animate' : ''}`}
          style={{
            transform: `translateX(${slider.left}px)`,
            width: `${slider.width}px`,
            opacity: slider.width ? 1 : 0,
          }}
        />
        {TABS.map(({ to, label, Icon }) => (
          <NavLink
            key={to}
            ref={(el) => {
              itemRefs.current[to] = el;
            }}
            to={to}
            end={to === '/'}
            aria-label={label}
            className={({ isActive }) =>
              `tab-bar__item${isActive ? ' tab-bar__item--active' : ''}`
            }
          >
            {({ isActive }) => (
              <>
                <Icon
                  size={isActive ? 22 : 23}
                  strokeWidth={isActive ? 2 : 1.9}
                  aria-hidden="true"
                />
                {isActive && <span>{label}</span>}
              </>
            )}
          </NavLink>
        ))}
      </nav>
    </>
  );
}
