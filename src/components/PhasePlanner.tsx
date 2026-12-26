import React from 'react';
import { ACADEMIC_PHASES, AcademicPhase } from '../data/school';

interface PhasePlannerProps {
  selectedPhaseId: string;
  onSelectPhase: (phaseId: string) => void;
  onEnquirePhase: (phase: AcademicPhase) => void;
}

export const PhasePlanner: React.FC<PhasePlannerProps> = ({
  selectedPhaseId,
  onSelectPhase,
  onEnquirePhase,
}) => {
  const activePhase =
    ACADEMIC_PHASES.find((phase) => phase.id === selectedPhaseId) ?? ACADEMIC_PHASES[0];

  return (
    <section id="pathway" className="w-full bg-studio-mist py-24 sm:py-32">
      <div className="mx-auto max-w-[1120px] px-5 sm:px-8">
        <div className="reveal-item max-w-[660px]">
          <h2 className="font-display text-[32px] font-semibold leading-[1.08] text-ink sm:text-[40px]">
            Explore your child’s phase
          </h2>
          <p className="mt-4 text-[17px] font-normal leading-[1.47] text-ink">
            Select a grade band to review core learning areas, daily school hours, and the national examination pathway at Sediba Academy.
          </p>
        </div>

        {/* Interactive Phase Selector (10px radius flat controls, zero pills) */}
        <div
          role="tablist"
          aria-label="Academic phases"
          className="reveal-item mt-8 flex flex-wrap gap-3"
        >
          {ACADEMIC_PHASES.map((phase) => {
            const isSelected = phase.id === activePhase.id;
            return (
              <button
                key={phase.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => onSelectPhase(phase.id)}
                className={`apple-press rounded-[10px] px-5 py-3 text-[14px] font-medium leading-[1.29] transition-colors duration-150 ${
                  isSelected
                    ? 'bg-brand-primary text-gallery-white'
                    : 'bg-gallery-white text-ink hover:bg-control-gray'
                }`}
              >
                <span>{phase.label}</span>
                <span
                  className={`ml-2 text-[14px] font-normal ${
                    isSelected ? 'text-gallery-white/85' : 'text-slate'
                  }`}
                >
                  {phase.grades}
                </span>
              </button>
            );
          })}
        </div>

        {/* Shadowless #ffffff 28px-Radius Phase Detail Stage */}
        <div
          role="tabpanel"
          className="reveal-item mt-8 overflow-hidden rounded-[28px] bg-gallery-white"
        >
          <div className="grid grid-cols-1 items-stretch lg:grid-cols-12">
            <div
              key={`phase-copy-${activePhase.id}`}
              className="panel-enter flex flex-col justify-between p-7 sm:p-11 lg:col-span-7"
            >
              <div>
                <h3 className="font-display text-[24px] font-semibold leading-[1.2] text-ink">
                  {activePhase.headline}
                </h3>
                <p className="mt-4 max-w-[56ch] text-[17px] font-normal leading-[1.47] text-ink">
                  {activePhase.overview}
                </p>

                <div className="mt-8 grid grid-cols-1 gap-8 sm:grid-cols-2">
                  <div>
                    <h4 className="font-display text-[17px] font-semibold leading-[1.3] text-ink">
                      Core learning areas
                    </h4>
                    <ul className="mt-3 space-y-2.5 text-[14px] leading-[1.45] text-ink">
                      {activePhase.subjects.map((subject) => (
                        <li key={subject}>{subject}</li>
                      ))}
                    </ul>
                  </div>

                  <div className="space-y-5">
                    <div>
                      <h4 className="font-display text-[17px] font-semibold leading-[1.3] text-ink">
                        School day
                      </h4>
                      <p className="mt-1 text-[14px] leading-[1.45] text-ink tabular-nums">
                        {activePhase.schoolDay}
                      </p>
                    </div>

                    <div>
                      <h4 className="font-display text-[17px] font-semibold leading-[1.3] text-ink">
                        Assessment benchmark
                      </h4>
                      <p className="mt-1 text-[14px] leading-[1.45] text-ink">
                        {activePhase.assessment}
                      </p>
                    </div>

                    <div>
                      <h4 className="font-display text-[17px] font-semibold leading-[1.3] text-ink">
                        Primary focus
                      </h4>
                      <p className="mt-1 text-[14px] leading-[1.45] text-ink">
                        {activePhase.classFocus}
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-9 flex flex-wrap items-center gap-6 pt-2">
                <button
                  type="button"
                  onClick={() => onEnquirePhase(activePhase)}
                  className="apple-press inline-flex rounded-[10px] bg-brand-primary px-5 py-3 text-[14px] font-medium leading-none text-gallery-white hover:bg-brand-hover"
                >
                  Enquire for {activePhase.grades}
                </button>
                <a
                  href="#questions"
                  className="text-[14px] font-medium text-brand-primary hover:underline"
                >
                  Admissions requirements
                </a>
              </div>
            </div>

            <div className="overflow-hidden bg-studio-mist lg:col-span-5">
              <img
                key={`phase-img-${activePhase.id}`}
                src={activePhase.image}
                alt={activePhase.imageAlt}
                className={`panel-enter aspect-[4/5] h-full w-full object-cover lg:aspect-auto ${
                  activePhase.objectPosition ?? 'object-top'
                }`}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
