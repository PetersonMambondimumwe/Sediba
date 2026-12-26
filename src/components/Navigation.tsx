import React, { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { SCHOOL_INFO } from '../data/school';

const NAV_LINKS = [
  { id: 'highlights', label: 'Highlights', href: '#highlights' },
  { id: 'academics', label: 'Academics', href: '#academics' },
  { id: 'pathway', label: 'Pathway Planner', href: '#pathway' },
  { id: 'campus-life', label: 'Campus Life', href: '#campus-life' },
  { id: 'questions', label: 'Questions', href: '#questions' },
  { id: 'contact', label: 'Contact', href: '#contact' },
];

export const Navigation: React.FC = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState<string>('');

  useEffect(() => {
    const onScroll = () => {
      setIsScrolled(window.scrollY > 12);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') return;

    const sections = NAV_LINKS.map((item) => document.getElementById(item.id)).filter(
      (el): el is HTMLElement => el !== null
    );

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: '-30% 0px -60% 0px', threshold: 0 }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 w-full transition-colors duration-200 ${
        isScrolled ? 'bg-paper-frost' : 'bg-gallery-white'
      }`}
    >
      <div className="mx-auto flex h-[60px] max-w-[1120px] items-center justify-between px-5 sm:px-8">
        <a
          href="#top"
          className="inline-flex items-center gap-3 font-display text-[17px] font-semibold leading-[1.2] tracking-[0.2px] text-ink transition-opacity duration-150 hover:opacity-80"
          aria-label="Sediba Academy home"
        >
          <img
            src={SCHOOL_INFO.logo}
            alt="Sediba Academy"
            className="h-[34px] w-[34px] object-contain"
          />
          <span>Sediba Academy</span>
        </a>

        <nav aria-label="Primary navigation" className="hidden items-center gap-7 lg:flex">
          {NAV_LINKS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.href}
                href={item.href}
                className={`whitespace-nowrap text-[14px] leading-none transition-colors duration-150 ${
                  isActive
                    ? 'font-medium text-brand-primary'
                    : 'font-normal text-ink/80 hover:text-ink'
                }`}
              >
                {item.label}
              </a>
            );
          })}
          <a
            href={SCHOOL_INFO.facebookUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="whitespace-nowrap text-[14px] font-medium leading-none text-brand-primary transition-opacity duration-150 hover:opacity-75"
          >
            Facebook
          </a>
        </nav>

        <button
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          className="apple-press inline-flex h-10 w-10 items-center justify-center rounded-[10px] text-ink hover:bg-studio-mist lg:hidden"
          aria-expanded={menuOpen}
          aria-controls="mobile-global-menu"
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
        >
          {menuOpen ? <X className="h-5 w-5 stroke-[1.5]" /> : <Menu className="h-5 w-5 stroke-[1.5]" />}
        </button>
      </div>

      {/* Opened Paper Frost mobile/tablet navigation drawer */}
      {menuOpen && (
        <nav
          id="mobile-global-menu"
          aria-label="Mobile navigation"
          className="panel-enter bg-paper-frost px-6 py-8 lg:hidden"
        >
          <ul className="flex flex-col gap-5">
            {NAV_LINKS.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  className="block font-display text-[24px] font-semibold leading-[1.2] text-ink"
                >
                  {item.label}
                </a>
              </li>
            ))}
            <li>
              <a
                href={SCHOOL_INFO.facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMenuOpen(false)}
                className="block text-[17px] font-medium text-brand-primary"
              >
                Sediba Academy on Facebook
              </a>
            </li>
          </ul>
        </nav>
      )}
    </header>
  );
};
