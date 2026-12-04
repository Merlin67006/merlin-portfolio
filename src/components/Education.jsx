import { GraduationCap, Calendar, Award } from 'lucide-react';
import { educationList } from '../data/personalData';
import SectionTitle from './SectionTitle';

export default function Education() {
  return (
    <section id="education" className="section">
      <div className="container">
        <SectionTitle
          eyebrow="03 / Academic Journey"
          title="Education"
          subtitle="Academic background with dedicated slots for school milestones."
        />

        <div className="timeline">
          {educationList.map((edu) => (
            <article
              key={edu.id}
              className={`timeline-item reveal ${edu.isPlaceholder ? 'is-placeholder-card' : ''}`}
            >
              <div className="timeline-marker" aria-hidden="true">
                <GraduationCap size={16} />
              </div>

              <div className="surface-card timeline-card">
                <div className="timeline-card-top">
                  <div>
                    <span
                      className={`tag-pill ${
                        edu.isPlaceholder ? 'tag-pill--muted' : 'tag-pill--accent'
                      }`}
                    >
                      {edu.status}
                    </span>
                    <h3 className="timeline-title">{edu.degree}</h3>
                    <p className="timeline-org">{edu.institution}</p>
                  </div>

                  <div className="timeline-meta-right">
                    <span className="meta-chip">
                      <Calendar size={14} /> {edu.period}
                    </span>
                    <span className="meta-chip meta-chip--rose">
                      <Award size={14} /> {edu.score}
                    </span>
                  </div>
                </div>

                {edu.highlights?.length > 0 && (
                  <ul className="clean-bullet-list">
                    {edu.highlights.map((point, idx) => (
                      <li key={idx}>{point}</li>
                    ))}
                  </ul>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
