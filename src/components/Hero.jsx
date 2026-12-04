import { ArrowRight, Download, FileText, Github, Linkedin, Sparkles, User } from 'lucide-react';
import { personalData } from '../data/personalData';
import { useTypingEffect } from '../hooks/usePortfolioHelpers';
import { triggerFileDownload } from '../utils/media';
import SmartImage from './SmartImage';

export default function Hero({ resumeExists, onNotify }) {
  const typedText = useTypingEffect(personalData.typingPhrases);

  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleDownloadResume = () => {
    if (resumeExists) {
      triggerFileDownload(personalData.resume.filePath, personalData.resume.fileName);
    } else {
      scrollToSection('resume');
      if (onNotify) {
        onNotify(
          'Add your PDF at public/documents/resume.pdf to download your resume directly.'
        );
      }
    }
  };

  return (
    <section id="home" className="hero-section">
      <div className="hero-ambient" aria-hidden="true">
        <span className="hero-orb hero-orb--crimson" />
        <span className="hero-orb hero-orb--rose" />
        <span className="hero-grid-lines" />
      </div>

      <div className="container hero-grid">
        <div className="hero-content">
          <div className="hero-eyebrow-pill">
            <Sparkles size={14} />
            <span>{personalData.greeting}</span>
          </div>

          <h1 className="hero-title">{personalData.heroHeadline}</h1>

          <p className="hero-subtitle">{personalData.role}</p>

          <div className="hero-typing-line" aria-live="polite">
            <span className="typing-prefix">&gt;_</span>
            <span className="typing-text">{typedText}</span>
            <span className="typing-cursor" aria-hidden="true" />
          </div>

          <p className="hero-description">{personalData.shortIntro}</p>

          <div className="hero-cta-group">
            <button
              type="button"
              className="btn btn-primary"
              onClick={() => scrollToSection('projects')}
            >
              <span>View My Projects</span>
              <ArrowRight size={17} />
            </button>

            <button
              type="button"
              className="btn btn-secondary"
              onClick={() => scrollToSection('resume')}
            >
              <FileText size={16} />
              <span>View Resume</span>
            </button>

            <button
              type="button"
              className="btn btn-ghost"
              onClick={handleDownloadResume}
            >
              <Download size={16} />
              <span>Download Resume</span>
            </button>
          </div>

          <div className="hero-socials">
            <a
              href={personalData.github}
              target="_blank"
              rel="noopener noreferrer"
              className="social-icon-link"
              aria-label="GitHub Profile"
            >
              <Github size={19} />
              <span>GitHub</span>
            </a>
            <a
              href={personalData.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="social-icon-link"
              aria-label="LinkedIn Profile"
            >
              <Linkedin size={19} />
              <span>LinkedIn</span>
            </a>
          </div>
        </div>

        <div className="hero-visual">
          <div className="hero-portrait-card">
            <div className="portrait-ring" aria-hidden="true" />
            <SmartImage
              src={personalData.profileImage}
              alt={`${personalData.name} profile portrait`}
              placeholderTitle="Profile Photo Placeholder"
              placeholderHint="Upload your portrait at public/images/profile/profile.jpg"
              icon={User}
              className="hero-portrait-image"
            />
            <div className="portrait-meta-strip">
              <div>
                <span className="portrait-meta-label">B.E. CSE ({personalData.batch})</span>
                <strong className="portrait-meta-value">CGPA {personalData.cgpa}</strong>
              </div>
              <span className="portrait-status-dot" title="Open to engineering opportunities" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
