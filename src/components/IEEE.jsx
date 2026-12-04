import { useState } from 'react';
import {
  Award,
  Calendar,
  ExternalLink,
  Globe,
  Users,
  X,
} from 'lucide-react';
import {
  ieeeSectionMeta,
  ieeeMembershipRoles,
  ieeeEventsWorkshops,
} from '../data/ieeeActivities';
import { useModalBehavior } from '../hooks/usePortfolioHelpers';
import SectionTitle from './SectionTitle';
import SmartImage from './SmartImage';

const subsectionTabs = [
  { id: 'all', label: 'All Subsections' },
  { id: 'roles', label: 'A. Membership & Roles' },
  { id: 'events', label: 'C. Events & Workshops' },
  
];

function IeeeDetailModal({ activity, onClose }) {
  useModalBehavior(Boolean(activity), onClose);
  if (!activity) return null;

  const photo = activity.image || activity.photos?.[0] || '';

  return (
    <div
      className="modal-backdrop"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={activity.title}
    >
      <div className="modal-card modal-card--wide" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <div className="modal-header-info">
            <span className="tag-pill tag-pill--accent">{activity.subsectionLabel}</span>
            <h3 className="modal-title">{activity.title}</h3>
            {activity.subtitle && <p className="modal-subtitle">{activity.subtitle}</p>}
          </div>
          <button
            type="button"
            className="modal-close-btn"
            onClick={onClose}
            aria-label="Close IEEE activity modal"
          >
            <X size={20} />
          </button>
        </div>

        {photo && (
          <div className="modal-media-stage">
            <SmartImage
              src={photo}
              alt={activity.title}
              placeholderTitle={activity.title}
              placeholderHint={`Add photo at public${photo}`}
              className="modal-smart-image"
            />
          </div>
        )}

        <div className="modal-details-body">
          {activity.description && <p className="modal-description">{activity.description}</p>}

          {activity.details?.length > 0 && (
            <ul className="clean-bullet-list">
              {activity.details.map((line, i) => (
                <li key={i}>{line}</li>
              ))}
            </ul>
          )}

          {activity.tags?.length > 0 && (
            <div className="tech-tags-row">
              {activity.tags.map((tag) => (
                <span key={tag} className="tech-tag">
                  {tag}
                </span>
              ))}
            </div>
          )}
        </div>

        {activity.link && (
          <div className="modal-footer-actions">
            <a
              href={activity.link}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary"
            >
              <ExternalLink size={16} /> Open Supporting Link
            </a>
          </div>
        )}
      </div>
    </div>
  );
}

export default function IEEE() {
  const [activeTab, setActiveTab] = useState('all');
  const [selectedActivity, setSelectedActivity] = useState(null);

  const showSection = (key) => activeTab === 'all' || activeTab === key;

  return (
    <section id="ieee" className="section ieee-section">
      <div className="container">
        <div className="ieee-banner reveal">
          <SectionTitle
            eyebrow="06 / Community & Leadership"
            title={ieeeSectionMeta.title}
            subtitle={ieeeSectionMeta.subtitle}
          />
          <div className="ieee-banner-pill">
            <Globe size={16} />
            <span>IEEE Membership, Leadership & Event Participation</span>
          </div>
        </div>

        <div className="filter-bar reveal" role="tablist" aria-label="IEEE subsections">
          {subsectionTabs.map((tab) => (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={activeTab === tab.id}
              className={`filter-btn ${activeTab === tab.id ? 'is-active' : ''}`}
              onClick={() => setActiveTab(tab.id)}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="ieee-subsections-stack">
          {/* A. IEEE Membership & Roles */}
          {showSection('roles') && (
            <div className="ieee-block reveal">
              <div className="ieee-block-header">
                <Award size={19} />
                <h3>A. IEEE Membership &amp; Roles</h3>
              </div>
              <div className="timeline timeline--compact">
                {ieeeMembershipRoles.map((role) => (
                  <article
                    key={role.id}
                    className="timeline-item"
                    onClick={() =>
                      setSelectedActivity({
                        subsectionLabel: 'A. IEEE Membership & Roles',
                        title: role.title,
                        subtitle: `${role.organization} · ${role.period}`,
                        description: role.description,
                        details: role.responsibilities,
                        image: role.image,
                        link: role.documentLink,
                      })
                    }
                  >
                    <div className="timeline-marker" aria-hidden="true">
                      <Users size={15} />
                    </div>
                    <div className="surface-card timeline-card is-interactive-card">
                      <div className="timeline-card-top">
                        <div>
                          <span className="tag-pill tag-pill--accent">{role.status}</span>
                          <h4 className="timeline-title">{role.title}</h4>
                          <p className="timeline-org">{role.organization}</p>
                        </div>
                        <span className="meta-chip">
                          <Calendar size={14} /> {role.period}
                        </span>
                      </div>
                      <p className="timeline-summary">{role.description}</p>
                      <ul className="clean-bullet-list">
                        {role.responsibilities.map((item, idx) => (
                          <li key={idx}>{item}</li>
                        ))}
                      </ul>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          )}

          {/* C. IEEE Events & Workshops */}
          {showSection('events') && (
            <div className="ieee-block reveal">
              <div className="ieee-block-header">
                <Calendar size={19} />
                <h3>B. IEEE Events &amp; Workshops</h3>
              </div>
              <div className="cards-grid-2">
                {ieeeEventsWorkshops.map((ev) => (
                  <article
                    key={ev.id}
                    className={`surface-card ieee-card is-interactive-card ${
                      ev.isPlaceholder ? 'is-placeholder-card' : ''
                    }`}
                    onClick={() =>
                      setSelectedActivity({
                        subsectionLabel: 'C. IEEE Events & Workshops',
                        title: ev.title,
                        subtitle: `${ev.role} · ${ev.date}`,
                        description: ev.description,
                        photos: ev.photos,
                        link: ev.registrationLink,
                      })
                    }
                  >
                    <SmartImage
                      src={ev.photos?.[0] || ''}
                      alt={ev.title}
                      placeholderTitle={ev.title}
                      placeholderHint={
                        ev.photos?.[0] ? `Add event photo at public${ev.photos[0]}` : ''
                      }
                      icon={Calendar}
                      aspectRatio="16 / 9"
                    />
                    <div className="ieee-card-body">
                      <div className="card-top-meta">
                        <span className="tag-pill tag-pill--accent">{ev.role}</span>
                        <span className="meta-chip">{ev.date}</span>
                      </div>
                      <h4 className="card-title">{ev.title}</h4>
                      <p className="card-description">{ev.description}</p>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          )}

          
        </div>
      </div>

      <IeeeDetailModal activity={selectedActivity} onClose={() => setSelectedActivity(null)} />
    </section>
  );
}
