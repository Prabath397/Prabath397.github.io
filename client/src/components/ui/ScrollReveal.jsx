import { useEffect } from 'react';

export function ScrollReveal() {
  useEffect(() => {
    const targets = document.querySelectorAll('[data-reveal]');
    const showAll = () => targets.forEach((target) => target.classList.add('is-revealed'));

    if (
      !('IntersectionObserver' in window) ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      showAll();
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && entry.intersectionRatio >= 0.12) {
            entry.target.classList.remove('reveal-pending');
            entry.target.classList.add('is-revealed');
            observer.unobserve(entry.target);
          } else {
            entry.target.classList.add('reveal-pending');
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -36px 0px' },
    );

    targets.forEach((target) => observer.observe(target));
    return () => {
      observer.disconnect();
    };
  }, []);

  return null;
}
