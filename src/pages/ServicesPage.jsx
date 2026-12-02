import { useState } from 'react';
import { Link } from 'react-router-dom';
import { UserCheck } from 'lucide-react';
import { SectionHeading } from '../components/SectionHeading';
import { AccordionItem } from '../components/AccordionItem';
import { StatCard } from '../components/StatCard';
import { ROLE_CHIPS, PARTNER_MODELS, SERVICE_STATS } from '../data/services';
import './ServicesPage.css';

/**
 * Services screen with role chips, single-open partnership accordion,
 * passive-market callout, stat tiles, and navigation CTAs.
 */
export function ServicesPage() {
  const [activeRole, setActiveRole] = useState(ROLE_CHIPS[0]);
  const [openId, setOpenId] = useState(PARTNER_MODELS[0].id);

  const handleToggle = (id) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <div>
      <div className="services-intro">
        <SectionHeading
          as="h1"
          eyebrow="Our services"
          title="Search built for academic nursing"
          subtitle="Nursing leaders and faculty for public, private, non-profit and for-profit institutions nationwide."
        />
      </div>

      <div className="services-chips no-scrollbar" role="group" aria-label="Roles we place">
        {ROLE_CHIPS.map((chip) => {
          const isActive = activeRole === chip;
          return (
            <button
              key={chip}
              type="button"
              aria-pressed={isActive}
              onClick={() => setActiveRole(chip)}
              className={`services-chip${isActive ? ' services-chip--primary' : ''}`}
            >
              {chip}
            </button>
          );
        })}
      </div>

      <div className="services-accordion">
        <SectionHeading
          as="h2"
          title="Ways to partner"
          className="services-accordion__heading"
        />
        {PARTNER_MODELS.map((model, index) => (
          <AccordionItem
            key={model.id}
            num={index + 1}
            title={model.title}
            tag={model.tag}
            body={model.body}
            isOpen={openId === model.id}
            onToggle={() => handleToggle(model.id)}
          />
        ))}
      </div>

      <div className="services-callout-wrap">
        <div className="services-callout">
          <div aria-hidden="true" className="services-callout__circle" />
          <div className="services-callout__icon">
            <UserCheck size={22} strokeWidth={1.9} aria-hidden="true" />
          </div>
          <h3 className="services-callout__title">We don’t post jobs</h3>
          <p className="services-callout__body">
            We work only in the passive candidate market — discerning, employed
            educators open to growth, reached through our network rather than
            ads.
          </p>
        </div>
      </div>

      <div className="services-stats">
        {SERVICE_STATS.map((stat) => (
          <StatCard key={stat.value} value={stat.value} label={stat.label} />
        ))}
      </div>

      <div className="services-actions">
        <Link to="/process" className="services-actions__secondary">
          Our process
        </Link>
        <Link to="/contact" className="services-actions__primary">
          Request a consultation
        </Link>
      </div>
    </div>
  );
}
