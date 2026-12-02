import { NavLink } from 'react-router-dom';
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
 * Floating bottom tab navigation with active navy pill + label.
 */
export function TabBar() {
  return (
    <>
      <div aria-hidden="true" className="tab-bar-scrim" />
      <nav aria-label="Main" className="tab-bar">
      {TABS.map(({ to, label, Icon }) => (
        <NavLink
          key={to}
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
