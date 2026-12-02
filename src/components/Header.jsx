import { Link } from 'react-router-dom';
import { NotificationBell } from './NotificationBell';
import './Header.css';

/**
 * Top bar shown on all secondary screens with brand mark and notification bell.
 */
export function Header() {
  return (
    <header className="app-header">
      <Link to="/" className="app-header__brand">
        <span className="app-header__logo" aria-hidden="true">
          S
        </span>
        <span className="app-header__title">Stockmon Search</span>
      </Link>
      <NotificationBell variant="light" />
    </header>
  );
}
