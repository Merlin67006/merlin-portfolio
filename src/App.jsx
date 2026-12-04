import { useCallback, useEffect, useState } from 'react';
import { ArrowUp, Info, X } from 'lucide-react';
import { navLinks, personalData } from './data/personalData';
import { useAssetExists } from './hooks/usePortfolioHelpers';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Education from './components/Education';
import Experience from './components/Experience';
import Projects from './components/Projects';
import IEEE from './components/IEEE';
import Achievements from './components/Achievements';
import Participation from './components/Participation';
import Certifications from './components/Certifications';
import Resume from './components/Resume';
import Contact from './components/Contact';
import Footer from './components/Footer';
import ImageModal from './components/ImageModal';

export default function App() {
  const [activeSection, setActiveSection] = useState('home');
  const [scrollProgress, setScrollProgress] = useState(0);
  const [showBackToTop, setShowBackToTop] = useState(false);
  const [modalData, setModalData] = useState(null);
  const [toastMessage, setToastMessage] = useState('');

  const { exists: resumeExists, loading: resumeLoading } = useAssetExists(
    personalData.resume.filePath,
    'pdf'
  );

  const handleNotify = useCallback((message) => {
    setToastMessage(message);
  }, []);

  useEffect(() => {
    if (!toastMessage) return undefined;
    const timer = setTimeout(() => setToastMessage(''), 5000);
    return () => clearTimeout(timer);
  }, [toastMessage]);

  // Scroll progress bar, back-to-top button, and active section tracking
  useEffect(() => {
    const sectionIds = navLinks.map((link) => link.id);

    const updateScrollState = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = docHeight > 0 ? Math.min(100, Math.max(0, (scrollTop / docHeight) * 100)) : 0;

      setScrollProgress(progress);
      setShowBackToTop(scrollTop > 480);

      const offset = 150;
      let current = sectionIds[0];
      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (el && el.offsetTop - offset <= scrollTop) {
          current = id;
        }
      }
      setActiveSection(current);
    };

    window.addEventListener('scroll', updateScrollState, { passive: true });
    updateScrollState();
    return () => window.removeEventListener('scroll', updateScrollState);
  }, []);

  // Reveal-on-scroll observer that also handles dynamically filtered elements
  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const revealImmediately = (el) => el.classList.add('is-visible');

    if (prefersReduced || typeof IntersectionObserver === 'undefined') {
      document.querySelectorAll('.reveal').forEach(revealImmediately);
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -32px 0px' }
    );

    const observeAll = () => {
      document.querySelectorAll('.reveal:not(.is-visible)').forEach((el) => {
        observer.observe(el);
      });
    };

    observeAll();

    const mutationObserver = new MutationObserver(() => {
      observeAll();
    });

    mutationObserver.observe(document.body, { childList: true, subtree: true });

    return () => {
      observer.disconnect();
      mutationObserver.disconnect();
    };
  }, []);

  return (
    <div className="app-shell">
      <Navbar
        activeSection={activeSection}
        scrollProgress={scrollProgress}
        resumeExists={resumeExists}
        onNotify={handleNotify}
      />

      <main>
        <Hero resumeExists={resumeExists} onNotify={handleNotify} />
        <About />
        <Skills />
        <Education />
        <Experience />
        <Projects />
        <IEEE />
        <Achievements onOpenModal={setModalData} />
        <Participation onOpenModal={setModalData} />
        <Certifications onOpenModal={setModalData} onNotify={handleNotify} />
        <Resume
          resumeExists={resumeExists}
          resumeLoading={resumeLoading}
          onNotify={handleNotify}
        />
        <Contact />
      </main>

      <Footer />

      <ImageModal modalData={modalData} onClose={() => setModalData(null)} />

      {showBackToTop && (
        <button
          type="button"
          className="back-to-top-btn"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          aria-label="Back to top"
        >
          <ArrowUp size={18} />
        </button>
      )}

      {toastMessage && (
        <div className="toast-banner" role="status" aria-live="polite">
          <Info size={17} />
          <span>{toastMessage}</span>
          <button
            type="button"
            className="toast-close"
            onClick={() => setToastMessage('')}
            aria-label="Dismiss notification"
          >
            <X size={15} />
          </button>
        </div>
      )}
    </div>
  );
}
