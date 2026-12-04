import { useEffect, useState } from 'react';
import { checkAssetExists } from '../utils/media';

/**
 * Checks whether a local static asset (PDF or image) actually exists in `public/`.
 */
export function useAssetExists(url, expectedType = 'any') {
  const [status, setStatus] = useState({ exists: false, loading: Boolean(url) });

  useEffect(() => {
    let cancelled = false;

    if (!url) {
      setStatus({ exists: false, loading: false });
      return undefined;
    }

    setStatus({ exists: false, loading: true });

    checkAssetExists(url, expectedType).then((exists) => {
      if (!cancelled) {
        setStatus({ exists, loading: false });
      }
    });

    return () => {
      cancelled = true;
    };
  }, [url, expectedType]);

  return status;
}

/**
 * Subtle typing animation that respects prefers-reduced-motion.
 */
export function useTypingEffect(phrases = [], typingSpeed = 65, deletingSpeed = 35, pauseMs = 2000) {
  const [phraseIndex, setPhraseIndex] = useState(0);
  const [displayText, setDisplayText] = useState(phrases[0] || '');
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    if (!phrases.length) return undefined;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced) {
      setDisplayText(phrases[0]);
      return undefined;
    }

    const currentPhrase = phrases[phraseIndex % phrases.length];
    let timeout;

    if (!isDeleting && displayText === currentPhrase) {
      timeout = setTimeout(() => setIsDeleting(true), pauseMs);
    } else if (isDeleting && displayText === '') {
      setIsDeleting(false);
      setPhraseIndex((prev) => (prev + 1) % phrases.length);
    } else {
      const nextText = isDeleting
        ? currentPhrase.slice(0, displayText.length - 1)
        : currentPhrase.slice(0, displayText.length + 1);

      timeout = setTimeout(
        () => setDisplayText(nextText),
        isDeleting ? deletingSpeed : typingSpeed
      );
    }

    return () => clearTimeout(timeout);
  }, [phrases, phraseIndex, displayText, isDeleting, typingSpeed, deletingSpeed, pauseMs]);

  return displayText;
}

/**
 * Attaches keyboard Escape and body scroll lock for open modals.
 */
export function useModalBehavior(isOpen, onClose) {
  useEffect(() => {
    if (!isOpen) return undefined;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);
}
