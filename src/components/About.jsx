{/*import { GraduationCap, MapPin, Target, User } from 'lucide-react';
import { personalData } from '../data/personalData';
import SectionTitle from './SectionTitle';
import SmartImage from './SmartImage';

export default function About() {
  return (
    <section id="about" className="section">
      <div className="container">
        <SectionTitle
          eyebrow="01 / Profile"
          title="About Me"
          subtitle="Academic foundation, engineering curiosity, and long-term career focus."
        />

        <div className="about-grid">
          {/*<div className="about-visual reveal">
            <div className="about-photo-card">
              <SmartImage
                src={personalData.profileImage}
                alt={personalData.name}
                placeholderTitle="Merlin Vanetta V"
                placeholderHint="Replace with public/images/profile/profile.jpg"
                icon={User}
                className="about-photo"
              />
              <div className="about-badge-footer">
                <div className="about-badge-row">
                  <GraduationCap size={16} />
                  <span>{personalData.college}</span>
                </div>
                <div className="about-badge-row">
                  <MapPin size={16} />
                  <span>{personalData.location}</span>
                </div>
              </div>
            </div>
          </div>

          <div className="about-card surface-card reveal">
            <div className="about-text-stack">
              {personalData.aboutParagraphs.map((paragraph, index) => (
                <p key={index} className="about-paragraph">
                  {paragraph}
                </p>
              ))}
            </div>

            <div className="objective-box">
              <div className="objective-header">
                <Target size={18} />
                <h3>Career Objective</h3>
              </div>
              <p>{personalData.careerObjective}</p>
            </div>

            <div className="about-highlights-grid">
              {personalData.aboutHighlights.map((item) => (
                <div key={item.label} className="highlight-stat">
                  <span className="highlight-label">{item.label}</span>
                  <strong className="highlight-value">{item.value}</strong>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}*/}


import { Target } from 'lucide-react';
import { personalData } from '../data/personalData';
import SectionTitle from './SectionTitle';

export default function About() {
  return (
    <section id="about" className="section">
      <div className="container">
        <SectionTitle
          eyebrow="01 / Profile"
          title="About Me"
          subtitle="Academic foundation, engineering curiosity, and long-term career focus."
        />

        <div className="about-wide-layout">
          <div className="about-card surface-card reveal">
            <div className="about-content-grid">
              <div className="about-text-stack">
                {personalData.aboutParagraphs.map((paragraph, index) => (
                  <p key={index} className="about-paragraph">
                    {paragraph}
                  </p>
                ))}
              </div>

              <div className="objective-box">
                <div className="objective-header">
                  <Target size={18} />
                  <h3>Career Objective</h3>
                </div>
                <p>{personalData.careerObjective}</p>
              </div>
            </div>

            <div className="about-highlights-grid">
              {personalData.aboutHighlights.map((item) => (
                <div key={item.label} className="highlight-stat">
                  <span className="highlight-label">{item.label}</span>
                  <strong className="highlight-value">{item.value}</strong>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

