import { useCallback, useEffect, useState } from 'react';
import { NAV_LINKS } from '../utils/constants';

/**
 * Provides smooth section navigation with fixed-header offset
 * and tracks the currently visible navigation section.
 */
export function useSmoothScroll() {
  const [activeSection, setActiveSection] = useState('home');

  const scrollToSection = useCallback((targetId) => {
    const element = document.getElementById(targetId);
    if (!element) return;

    const navbarOffset = 80;
    const elementTop = element.getBoundingClientRect().top + window.scrollY;
    window.scrollTo({
      top: Math.max(0, elementTop - navbarOffset),
      behavior: 'smooth',
    });

    if (NAV_LINKS.some((item) => item.targetId === targetId)) {
      setActiveSection(targetId);
    }
  }, []);

  useEffect(() => {
    const sectionIds = NAV_LINKS.map((item) => item.targetId);

    const handleScroll = () => {
      const scrollPos = window.scrollY + 140;
      let current = 'home';

      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= scrollPos) {
          current = id;
        }
      }

      setActiveSection(current);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return { activeSection, scrollToSection };
}
