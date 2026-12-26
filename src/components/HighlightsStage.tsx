import React, { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { HIGHLIGHT_SLIDES } from '../data/school';

export const HighlightsStage: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  const handlePrev = () => {
    setActiveIndex((current) => (current === 0 ? HIGHLIGHT_SLIDES.length - 1 : current - 1));
  };

  const handleNext = () => {
    setActiveIndex((current) => (current === HIGHLIGHT_SLIDES.length - 1 ? 0 : current + 1));
  };

  const currentSlide = HIGHLIGHT_SLIDES[activeIndex];

  return (
    <section id="highlights" className="w-full bg-studio-mist py-24 sm:py-32">
      <div className="mx-auto max-w-[1120px] px-5 sm:px-8">
        <div className="reveal-item">
          <h2 className="font-display text-[32px] font-semibold leading-[1.08] text-ink sm:text-[40px]">
            Get the highlights
          </h2>
        </div>

        {/* Active Oversized #ffffff 28px-Radius Shadowless Feature Media Card */}
        <div className="reveal-item mt-10 overflow-hidden rounded-[28px] bg-gallery-white">
          <div className="grid grid-cols-1 items-stretch lg:grid-cols-12">
            <div
              key={`copy-${currentSlide.id}`}
              className="panel-enter flex flex-col justify-between p-7 sm:p-11 lg:col-span-5"
            >
              <div>
                <h3 className="font-display text-[24px] font-semibold leading-[1.2] text-ink">
                  {currentSlide.headline}
                </h3>
                <p className="mt-5 text-[17px] font-normal leading-[1.47] text-ink">
                  {currentSlide.summary}
                </p>
              </div>

              {/* Direct slide controls (10px radius, zero pills) */}
              <div className="mt-8 flex flex-wrap items-center gap-3 pt-4">
                <button
                  type="button"
                  onClick={handlePrev}
                  aria-label="Previous highlight"
                  className="apple-press inline-flex h-10 w-10 items-center justify-center rounded-[10px] bg-studio-mist text-ink hover:bg-control-gray"
                >
                  <ChevronLeft className="h-4 w-4 stroke-[1.75]" />
                </button>
                <button
                  type="button"
                  onClick={handleNext}
                  aria-label="Next highlight"
                  className="apple-press inline-flex h-10 w-10 items-center justify-center rounded-[10px] bg-studio-mist text-ink hover:bg-control-gray"
                >
                  <ChevronRight className="h-4 w-4 stroke-[1.75]" />
                </button>
                <span className="ml-2 text-[14px] font-medium text-slate tabular-nums">
                  {activeIndex + 1} of {HIGHLIGHT_SLIDES.length}
                </span>
                <a
                  href="#contact"
                  className="ml-auto text-[14px] font-medium text-brand-primary hover:underline"
                >
                  Book a campus tour
                </a>
              </div>
            </div>

            <div className="overflow-hidden bg-studio-mist lg:col-span-7">
              <img
                key={`img-${currentSlide.id}`}
                src={currentSlide.image}
                alt={currentSlide.imageAlt}
                className={`panel-enter aspect-[3/2] h-full w-full object-cover ${
                  currentSlide.objectPosition ?? 'object-top'
                }`}
              />
            </div>
          </div>
        </div>

        {/* Clean Slide Switcher Row (zero borders, zero pills) */}
        <div
          role="tablist"
          aria-label="School highlights"
          className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-3"
        >
          {HIGHLIGHT_SLIDES.map((slide, index) => {
            const isActive = index === activeIndex;
            return (
              <button
                key={slide.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveIndex(index)}
                className={`apple-press rounded-[20px] px-6 py-5 text-left transition-colors duration-150 ${
                  isActive
                    ? 'bg-gallery-white text-ink'
                    : 'bg-transparent text-slate hover:bg-gallery-white/75 hover:text-ink'
                }`}
              >
                <span className="block font-display text-[17px] font-semibold leading-[1.28]">
                  {slide.headline}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
};
