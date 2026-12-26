import { useEffect } from 'react';

/**
 * Progressive-enhancement IntersectionObserver for subtle, Apple-paced section reveals.
 * Elements stay visible if JS or observer is unavailable, and never trap content hidden.
 */
export function useScrollReveals() {
  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || typeof IntersectionObserver === 'undefined') {
      return;
    }

    document.documentElement.classList.add('js-motion');
    const nodes = Array.from(document.querySelectorAll<HTMLElement>('.reveal-item'));

    nodes.forEach((node) => {
      const rect = node.getBoundingClientRect();
      if (rect.top < window.innerHeight * 0.92) {
        node.dataset.visible = 'true';
      } else {
        node.dataset.visible = 'false';
      }
    });

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const el = entry.target as HTMLElement;
            el.dataset.visible = 'true';
            observer.unobserve(el);
          }
        });
      },
      {
        threshold: 0.12,
        rootMargin: '0px 0px -40px 0px',
      }
    );

    nodes.forEach((node) => {
      if (node.dataset.visible !== 'true') {
        observer.observe(node);
      }
    });

    return () => {
      observer.disconnect();
    };
  }, []);
}
