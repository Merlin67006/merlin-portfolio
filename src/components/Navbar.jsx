import { useState, useEffect } from 'react';
import { Download, Menu, X } from 'lucide-react';
import { personalData, navLinks } from '../data/personalData';
import { triggerFileDownload } from '../utils/media';

export default function Navbar({ activeSection, scrollProgress, resumeExists, onNotify }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleNavClick = (id) => {
    setMobileMenuOpen(false);
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleDownloadResume = () => {
    if (resumeExists) {
      triggerFileDownload(personalData.resume.filePath, personalData.resume.fileName);
    } else {
      handleNavClick('resume');
      if (onNotify) {
        onNotify(
          'Resume PDF not found at public/documents/resume.pdf yet. Add your file there to enable instant download.'
        );
      }
    }
  };

  return (
    <header className={`navbar-wrapper ${scrolled ? 'is-scrolled' : ''}`}>
      <div
        className="scroll-progress-bar"
        style={{ width: `${scrollProgress}%` }}
        aria-hidden="true"
      />

      <div className="container navbar-inner">
        <a
          href="#home"
          className="brand-logo"
          onClick={(e) => {
            e.preventDefault();
            handleNavClick('home');
          }}
          aria-label="Merlin Vanetta V — Home"
        >
          <span className="brand-monogram">{personalData.initials}</span>
          <span className="brand-name">Merlin Vanetta</span>
        </a>

        <nav className="desktop-nav" aria-label="Primary Navigation">
          {navLinks.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className={`nav-link ${activeSection === item.id ? 'is-active' : ''}`}
              onClick={(e) => {
                e.preventDefault();
                handleNavClick(item.id);
              }}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="navbar-actions">
          <button
            type="button"
            className="btn btn-primary btn-sm nav-resume-btn"
            onClick={handleDownloadResume}
          >
            <Download size={15} />
            <span>Download Resume</span>
          </button>

          <button
            type="button"
            className="mobile-menu-toggle"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <div className="mobile-drawer" role="dialog" aria-label="Mobile Navigation">
          <nav className="mobile-nav-list">
            {navLinks.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={`mobile-nav-link ${activeSection === item.id ? 'is-active' : ''}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(item.id);
                }}
              >
                {item.label}
              </a>
            ))}
          </nav>
          <button
            type="button"
            className="btn btn-primary mobile-resume-btn"
            onClick={handleDownloadResume}
          >
            <Download size={16} /> Download Resume
          </button>
        </div>
      )}
    </header>
  );
}
