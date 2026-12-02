import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Mail } from 'lucide-react';
import { SectionHeading } from '../components/SectionHeading';
import { TEAM_MEMBERS } from '../data/team';
import './TeamPage.css';

/**
 * Team screen presenting each recruiter with expandable bio and optional email link.
 */
export function TeamPage() {
  const [openId, setOpenId] = useState(null);

  const toggleBio = (id) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <div>
      <div className="team-intro">
        <SectionHeading
          as="h1"
          eyebrow="About us"
          title="100% focused on nursing leadership"
          subtitle="Over 15 years of academic nursing search gives us insight into how colleges nationwide are structured and led."
        />
      </div>

      <div className="team-list">
        <SectionHeading as="h2" title="Meet the team" />
        {TEAM_MEMBERS.map((member) => {
          const isOpen = openId === member.id;
          return (
            <article key={member.id} className="team-card">
              <div className="team-card__top">
                <div
                  className="team-card__avatar"
                  style={{
                    backgroundColor: member.avatarBg,
                    color: member.avatarFg,
                  }}
                  aria-hidden="true"
                >
                  {member.initials}
                </div>
                <div className="team-card__meta">
                  <span className="team-card__name">{member.name}</span>
                  <span className="team-card__role">{member.role}</span>
                  <span className="team-card__creds">{member.creds}</span>
                </div>
              </div>

              <p className="team-card__bio">
                {isOpen ? member.full : member.short}
              </p>

              <div className="team-card__actions">
                <button
                  type="button"
                  onClick={() => toggleBio(member.id)}
                  aria-expanded={isOpen}
                  className="team-card__toggle"
                >
                  {isOpen ? 'Show less' : 'Read bio'}
                </button>
                {member.email && (
                  <a
                    href={`mailto:${member.email}`}
                    className="team-card__email"
                  >
                    <Mail size={18} strokeWidth={1.9} aria-hidden="true" />
                    Email
                  </a>
                )}
              </div>
            </article>
          );
        })}
      </div>

      <div className="team-network-wrap">
        <div className="team-network">
          <div aria-hidden="true" className="team-network__circle" />
          <span className="team-network__num">17,000+</span>
          <h3 className="team-network__title">
            nurse educators in our network
          </h3>
          <p className="team-network__body">
            Talk to Brooks about a leadership or faculty search, or your own
            next step in academic nursing.
          </p>
          <Link to="/contact" className="team-network__cta">
            Get in touch
          </Link>
        </div>
      </div>
    </div>
  );
}
