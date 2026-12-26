import React, { useEffect, useState } from 'react';
import { SCHOOL_INFO } from '../data/school';

const ANCHOR_ITEMS = [
  { id: 'highlights', label: 'Highlights', href: '#highlights' },
  { id: 'academics', label: 'Academics', href: '#academics' },
  { id: 'pathway', label: 'Pathway Planner', href: '#pathway' },
  { id: 'campus-life', label: 'Campus Life', href: '#campus-life' },
  { id: 'questions', label: 'Questions', href: '#questions' },
  { id: 'contact', label: 'Contact', href: '#contact' },
];

export const HeroStage: React.FC = () => {
  const [activeSection, setActiveSection] = useState<string>('highlights');

  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') return;

    const sections = ANCHOR_ITEMS.map((item) => document.getElementById(item.id)).filter(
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
      { rootMargin: '-35% 0px -55% 0px', threshold: 0 }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  return (
    <section id="top" className="w-full bg-gallery-white pt-10 sm:pt-14">
      <div className="mx-auto max-w-[1120px] px-5 sm:px-8">
        {/* Centered Gallery Hero Statement — single logo lives in fixed header */}
        <div className="mx-auto flex max-w-[820px] flex-col items-center text-center">
          <h1 className="font-display text-[clamp(40px,6vw,80px)] font-semibold leading-[1.05] text-ink">
            A fountain of hope
          </h1>

          <p className="mt-5 max-w-[620px] text-[17px] font-normal leading-[1.47] text-ink">
            Sediba Academy is a reputable English Medium Independent School. We cater for pupils from Creche-Gr 12. Registered with the Department of Education and Umalusi Accredited.
          </p>

          {/* Launch Status Label: bare Launch Orange text, no background or border */}
          <p className="mt-4 text-[14px] font-semibold leading-[1.33] text-launch-orange">
            2027 Admissions Open
          </p>

          {/* Primary first-screen actions */}
          <div className="mt-6 flex flex-wrap items-center justify-center gap-5">
            <a
              href="#contact"
              className="apple-press inline-flex min-h-[44px] items-center rounded-[10px] bg-brand-primary px-6 py-3 text-[14px] font-medium leading-none text-gallery-white hover:bg-brand-hover"
            >
              Apply for 2027
            </a>
            <a
              href="#pathway"
              className="text-[17px] font-medium text-brand-primary hover:underline"
            >
              Explore phases
            </a>
          </div>
        </div>

        {/* Unobstructed Gallery Photograph — real Sediba Academy Senior Leaders */}
        <div className="mt-10 sm:mt-12">
          <div className="overflow-hidden rounded-[28px] bg-studio-mist">
            <img
              src="./images/sediba-leaders-hero.jpg"
              alt="Sediba Academy senior student leaders in royal purple vests and grey blazers outdoors in Kuruman"
              className="hero-media-settle aspect-[3/2] max-h-[640px] w-full object-cover object-top"
              loading="eager"
              fetchPriority="high"
            />
          </div>

          {/* Clean Address & Admissions Strip below the hero frame */}
          <div className="mt-5 flex flex-col items-start justify-between gap-4 rounded-[28px] bg-studio-mist px-6 py-5 sm:flex-row sm:items-center sm:px-8">
            <div>
              <p className="text-[14px] font-semibold leading-[1.35] text-ink">
                {SCHOOL_INFO.addressShort}
              </p>
              <p className="mt-1 text-[14px] font-normal leading-[1.35] text-slate tabular-nums">
                Admissions office {SCHOOL_INFO.phoneDisplay}
              </p>
            </div>

            <div className="flex items-center gap-6">
              <a
                href={SCHOOL_INFO.phoneHref}
                className="text-[14px] font-medium text-brand-primary hover:underline"
              >
                Call office
              </a>
              <a
                href="#contact"
                className="text-[14px] font-medium text-ink transition-colors hover:text-brand-primary"
              >
                Book a campus visit
              </a>
            </div>
          </div>
        </div>

        {/* In-Page Section Anchor Navigation — transparent, 28px vertical padding, no card chrome */}
        <nav
          aria-label="Section anchor navigation"
          className="mt-6 flex flex-wrap items-center justify-center gap-x-8 gap-y-3 py-7"
        >
          {ANCHOR_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.href}
                href={item.href}
                className={`text-[17px] font-medium leading-[1.47] transition-colors duration-150 ${
                  isActive ? 'text-brand-primary' : 'text-ink hover:text-brand-primary'
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>
      </div>
    </section>
  );
};
