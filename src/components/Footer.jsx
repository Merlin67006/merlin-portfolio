import { ArrowUp, Github, Linkedin, Mail } from 'lucide-react';
import { personalData } from '../data/personalData';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <div className="footer-brand">
          <span className="brand-monogram">{personalData.initials}</span>
          <div>
            <strong>{personalData.name}</strong>
            <p>{personalData.role}</p>
          </div>
        </div>

        <div className="footer-socials">
          <a
            href={`mailto:${personalData.email}`}
            aria-label="Email Merlin"
            className="icon-link-btn"
          >
            <Mail size={17} />
          </a>
          <a
            href={personalData.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="icon-link-btn"
          >
            <Github size={17} />
          </a>
          <a
            href={personalData.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="icon-link-btn"
          >
            <Linkedin size={17} />
          </a>
        </div>

        <button
          type="button"
          className="btn btn-ghost btn-sm"
          onClick={scrollToTop}
          aria-label="Scroll back to top"
        >
          <ArrowUp size={15} /> Back to Top
        </button>
      </div>

      <div className="container footer-bottom">
        <p>
          © {new Date().getFullYear()} {personalData.name}.
        </p>
        <p>{personalData.college}</p>
      </div>
    </footer>
  );
}
