import { Briefcase, Clock } from 'lucide-react';
import { experienceList } from '../data/experience';
import SectionTitle from './SectionTitle';

export default function Experience() {
  return (
    <section id="experience" className="section section--alt">
      <div className="container">
        <SectionTitle
          eyebrow="04 / Industry Exposure"
          title="Experience & Internships"
          subtitle="Hands-on engineering internships in full-stack web development and machine learning."
        />

        <div className="timeline">
          {experienceList.map((exp) => (
            <article key={exp.id} className="timeline-item reveal">
              <div className="timeline-marker" aria-hidden="true">
                <Briefcase size={16} />
              </div>

              <div className="surface-card timeline-card">
                <div className="timeline-card-top">
                  <div>
                    <span className="tag-pill tag-pill--accent">{exp.type}</span>
                    <h3 className="timeline-title">{exp.role}</h3>
                    <p className="timeline-org">{exp.company}</p>
                  </div>

                  <div className="timeline-meta-right">
                    <span className="meta-chip">
                      <Clock size={14} /> {exp.duration}
                    </span>
                    <span className="meta-chip">{exp.period}</span>
                  </div>
                </div>

                <p className="timeline-summary">{exp.summary}</p>

                {exp.highlights?.length > 0 && (
                  <ul className="clean-bullet-list">
                    {exp.highlights.map((item, idx) => (
                      <li key={idx}>{item}</li>
                    ))}
                  </ul>
                )}

                <div className="tech-tags-row">
                  {exp.technologies.map((tech) => (
                    <span key={tech} className="tech-tag">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
