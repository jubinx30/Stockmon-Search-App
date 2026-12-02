import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Search,
  Clock,
  TrendingUp,
  ChevronRight,
  Phone,
} from 'lucide-react';
import { NotificationBell } from '../components/NotificationBell';
import { SectionHeading } from '../components/SectionHeading';
import { HOME_STATS, HELP_CARDS } from '../data/home';
import './HomePage.css';

const HELP_ICONS = {
  search: Search,
  clock: Clock,
  trending: TrendingUp,
};

/**
 * Home screen featuring the navy hero, overlapping stats card,
 * horizontal service highlights, founder quote, and 24/7 call link.
 */
export function HomePage() {
  return (
    <div>
      <section className="home-hero">
        <div aria-hidden="true" className="home-hero__circle-top" />
        <div aria-hidden="true" className="home-hero__circle-bottom" />

        <header className="home-hero__header">
          <div className="home-hero__brand">
            <div className="home-hero__logo" aria-hidden="true">
              S
            </div>
            <div className="home-hero__brand-text">
              <span className="home-hero__welcome">Welcome to</span>
              <span className="home-hero__name">Stockmon Search</span>
            </div>
          </div>
          <NotificationBell variant="dark" />
        </header>

        <div className="home-hero__copy">
          <span className="home-hero__pill">
            <span className="home-hero__pill-dot" aria-hidden="true" />
            Nursing leadership · Higher ed
          </span>
          <h1 className="home-hero__title">
            Placing nursing leaders{' '}
            <span className="home-hero__highlight">nationwide</span> in higher
            education
          </h1>
          <p className="home-hero__subtext">
            Deans, program chairs and faculty — sourced from a network of
            17,000+ nurse educators.
          </p>
        </div>

        <div className="home-hero__actions">
          <Link to="/contact" className="home-hero__btn-primary">
            Start a search
            <ArrowRight size={18} strokeWidth={2.2} aria-hidden="true" />
          </Link>
          <Link to="/services" className="home-hero__btn-secondary">
            Services
          </Link>
        </div>
      </section>

      <div className="home-stats-wrap">
        <div className="home-stats-card">
          {HOME_STATS.map((stat) => (
            <div key={stat.value} className="home-stats-card__item">
              <span className="home-stats-card__val">{stat.value}</span>
              <span className="home-stats-card__lbl">{stat.label}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="home-section-head">
        <SectionHeading
          as="h2"
          title="How we can help"
          actionLabel="See all"
          actionTo="/services"
        />
      </div>

      <div className="home-help-row no-scrollbar">
        {HELP_CARDS.map((card) => {
          const Icon = HELP_ICONS[card.iconName];
          return (
            <Link
              key={card.id}
              to={card.to}
              className="home-help-card"
              style={{ backgroundColor: card.cardBg }}
            >
              <div
                className="home-help-card__icon"
                style={{ backgroundColor: card.iconBg }}
              >
                <Icon size={22} strokeWidth={1.9} aria-hidden="true" />
              </div>
              <span className="home-help-card__title">{card.title}</span>
              <span className="home-help-card__body">{card.body}</span>
            </Link>
          );
        })}
      </div>

      <div className="home-quote-wrap">
        <div className="home-quote-card">
          <svg
            width="30"
            height="24"
            viewBox="0 0 28 22"
            fill="#F2B544"
            aria-hidden="true"
          >
            <path d="M0 22V12C0 5 4 1 11 0l1 3C8 4 6 7 6 10h5v12H0zm16 0V12c0-7 4-11 11-12l1 3c-4 1-6 4-6 7h5v12H16z" />
          </svg>
          <p className="home-quote-card__text">
            Our unique healthcare industry knowledge and networking capability
            allow us to consistently place nursing leaders and executives within
            colleges and universities nationwide.
          </p>
          <Link to="/team" className="home-quote-card__author">
            <div className="home-quote-card__avatar" aria-hidden="true">
              BS
            </div>
            <div className="home-quote-card__info">
              <span className="home-quote-card__name">Brooks Stockmon</span>
              <span className="home-quote-card__role">
                Founder &amp; owner · 19+ years recruiting
              </span>
            </div>
            <ChevronRight
              size={18}
              strokeWidth={2}
              color="#7A8496"
              aria-hidden="true"
            />
          </Link>
        </div>
      </div>

      <div className="home-call-wrap">
        <a href="tel:716-491-2237" className="home-call-card">
          <div className="home-call-card__icon">
            <Phone size={20} strokeWidth={1.9} aria-hidden="true" />
          </div>
          <div className="home-call-card__text">
            <span className="home-call-card__title">
              Questions? Call us today
            </span>
            <span className="home-call-card__sub">
              (716) 491-2237 · available 24/7
            </span>
          </div>
        </a>
      </div>
    </div>
  );
}
