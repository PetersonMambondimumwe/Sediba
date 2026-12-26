import React, { useState, useEffect } from 'react';
import { SCHOOL_INFO } from '../data/school';

interface ContactAndFooterProps {
  preselectedGrade?: string;
}

export const ContactAndFooter: React.FC<ContactAndFooterProps> = ({ preselectedGrade }) => {
  const [parentName, setParentName] = useState('');
  const [phone, setPhone] = useState('');
  const [grade, setGrade] = useState(preselectedGrade || 'Grade R to Grade 3');
  const [notes, setNotes] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  useEffect(() => {
    if (preselectedGrade) {
      setGrade(preselectedGrade);
      setSubmitted(false);
    }
  }, [preselectedGrade]);

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!parentName.trim() || !phone.trim()) {
      setErrorMessage('Enter your name and telephone number so the admissions office can reach you.');
      return;
    }
    setErrorMessage('');
    setSubmitted(true);
  };

  return (
    <>
      {/* Contact & Admissions Section — Gallery White (#ffffff) */}
      <section id="contact" className="w-full bg-gallery-white py-24 sm:py-32">
        <div className="mx-auto max-w-[1120px] px-5 sm:px-8">
          <div className="grid grid-cols-1 gap-14 lg:grid-cols-12">
            {/* Left: Direct Display Telephone & Campus Address */}
            <div className="reveal-item lg:col-span-6">
              <h2 className="font-display text-[32px] font-semibold leading-[1.08] text-ink sm:text-[40px]">
                Speak with admissions
              </h2>
              <p className="mt-4 max-w-[46ch] text-[17px] font-normal leading-[1.47] text-ink">
                Our administration office in Kuruman handles grade availability, campus tours, and annual fee schedules directly.
              </p>

              <a
                href={SCHOOL_INFO.phoneHref}
                className="mt-8 block font-display text-[32px] font-semibold leading-[1.1] text-ink tabular-nums transition-colors duration-150 hover:text-brand-primary sm:text-[40px]"
              >
                {SCHOOL_INFO.phoneDisplay}
              </a>

              <div className="mt-8 space-y-5 text-[17px] leading-[1.47] text-ink">
                <div>
                  <p className="font-semibold text-ink">Campus address</p>
                  <p className="text-slate">{SCHOOL_INFO.addressFull}</p>
                </div>

                <div>
                  <p className="font-semibold text-ink">Office hours</p>
                  <p className="text-slate tabular-nums">{SCHOOL_INFO.officeHours}</p>
                </div>

                <div className="flex flex-wrap items-center gap-6 pt-2">
                  <a
                    href={SCHOOL_INFO.facebookUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[17px] font-medium text-brand-primary hover:underline"
                  >
                    Visit Facebook page
                  </a>
                  <a
                    href="https://maps.google.com/?q=Sediba+Academy+Kalahari+Street+Kuruman"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[17px] font-medium text-brand-primary hover:underline"
                  >
                    Open in Maps
                  </a>
                </div>
              </div>
            </div>

            {/* Right: Admissions Enquiry Form in a clean shadowless #f5f5f7 28px frame */}
            <div className="reveal-item lg:col-span-6">
              <div className="rounded-[28px] bg-studio-mist p-7 sm:p-10">
                <h3 className="font-display text-[24px] font-semibold leading-[1.2] text-ink">
                  Request a campus visit or fee schedule
                </h3>

                {submitted ? (
                  <div className="panel-enter mt-6 rounded-[20px] bg-gallery-white p-6">
                    <p className="font-display text-[17px] font-semibold text-ink">
                      Enquiry ready for {parentName}
                    </p>
                    <p className="mt-2 text-[14px] leading-[1.47] text-ink">
                      Selected phase: {grade}. Call the Kuruman admissions desk on{' '}
                      <a href={SCHOOL_INFO.phoneHref} className="font-medium text-brand-primary hover:underline">
                        {SCHOOL_INFO.phoneDisplay}
                      </a>{' '}
                      or send your details on the official Sediba Academy Facebook page to confirm your appointment.
                    </p>
                    <div className="mt-5 flex flex-wrap gap-3">
                      <a
                        href={SCHOOL_INFO.phoneHref}
                        className="apple-press inline-flex rounded-[10px] bg-brand-primary px-4 py-2.5 text-[14px] font-medium leading-none text-gallery-white hover:bg-brand-hover"
                      >
                        Call {SCHOOL_INFO.phoneDisplay}
                      </a>
                      <button
                        type="button"
                        onClick={() => setSubmitted(false)}
                        className="apple-press inline-flex rounded-[10px] bg-studio-mist px-4 py-2.5 text-[14px] font-medium leading-none text-ink hover:bg-control-gray"
                      >
                        Edit details
                      </button>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-5">
                    <div>
                      <label htmlFor="parent-name" className="block text-[14px] font-medium text-ink">
                        Parent or guardian name
                      </label>
                      <input
                        id="parent-name"
                        name="parentName"
                        type="text"
                        required
                        value={parentName}
                        onChange={(e) => setParentName(e.target.value)}
                        placeholder="Thabo Mokoena"
                        className="mt-2 w-full rounded-[10px] border border-hairline-silver bg-gallery-white px-4 py-3 text-[14px] text-ink placeholder:text-slate focus:border-brand-primary focus:outline-none"
                      />
                    </div>

                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                      <div>
                        <label htmlFor="parent-phone" className="block text-[14px] font-medium text-ink">
                          Telephone number
                        </label>
                        <input
                          id="parent-phone"
                          name="phone"
                          type="tel"
                          required
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          placeholder="082 000 0000"
                          className="mt-2 w-full rounded-[10px] border border-hairline-silver bg-gallery-white px-4 py-3 text-[14px] text-ink placeholder:text-slate focus:border-brand-primary focus:outline-none"
                        />
                      </div>

                      <div>
                        <label htmlFor="phase-select" className="block text-[14px] font-medium text-ink">
                          Grade band
                        </label>
                        <select
                          id="phase-select"
                          name="grade"
                          value={grade}
                          onChange={(e) => setGrade(e.target.value)}
                          className="mt-2 w-full rounded-[10px] border border-hairline-silver bg-gallery-white px-4 py-3 text-[14px] text-ink focus:border-brand-primary focus:outline-none"
                        >
                          <option value="Grade R to Grade 3">Grade R to Grade 3</option>
                          <option value="Grade 4 to Grade 6">Grade 4 to Grade 6</option>
                          <option value="Grade 7 to Grade 9">Grade 7 to Grade 9</option>
                          <option value="Grade 10 to Grade 12">Grade 10 to Grade 12</option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label htmlFor="enquiry-notes" className="block text-[14px] font-medium text-ink">
                        Questions or preferred visit morning
                      </label>
                      <textarea
                        id="enquiry-notes"
                        name="notes"
                        rows={3}
                        value={notes}
                        onChange={(e) => setNotes(e.target.value)}
                        placeholder="Requesting the 2027 fee schedule and a weekday tour."
                        className="mt-2 w-full rounded-[10px] border border-hairline-silver bg-gallery-white px-4 py-3 text-[14px] text-ink placeholder:text-slate focus:border-brand-primary focus:outline-none"
                      />
                    </div>

                    {errorMessage && (
                      <p role="alert" className="text-[14px] font-medium text-launch-orange">
                        {errorMessage}
                      </p>
                    )}

                    <button
                      type="submit"
                      className="apple-press inline-flex rounded-[10px] bg-brand-primary px-6 py-3 text-[14px] font-medium leading-none text-gallery-white hover:bg-brand-hover"
                    >
                      Prepare admissions enquiry
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer — Studio Mist (#f5f5f7) */}
      <footer className="w-full bg-studio-mist py-16">
        <div className="mx-auto max-w-[1120px] px-5 sm:px-8">
          <div className="flex flex-col justify-between gap-8 sm:flex-row sm:items-end">
            <div className="flex items-start gap-4">
              <img
                src={SCHOOL_INFO.logo}
                alt="Sediba Academy — Fountain of Hope"
                className="h-[64px] w-[64px] shrink-0 object-contain"
              />
              <div>
                <p className="font-display text-[24px] font-semibold leading-[1.2] text-ink">
                  Sediba Academy
                </p>
                <p className="mt-1 text-[14px] font-medium leading-[1.4] text-brand-primary">
                  {SCHOOL_INFO.motto}
                </p>
                <p className="mt-2 text-[14px] leading-[1.4] text-slate">
                  {SCHOOL_INFO.addressFull}
                </p>
                <p className="mt-1 text-[14px] leading-[1.4] text-slate tabular-nums">
                  {SCHOOL_INFO.phoneDisplay} · Instagram {SCHOOL_INFO.instagramHandle}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-6 text-[14px]">
              <a href="#highlights" className="text-slate transition-colors hover:text-ink">
                Highlights
              </a>
              <a href="#academics" className="text-slate transition-colors hover:text-ink">
                Academics
              </a>
              <a href="#pathway" className="text-slate transition-colors hover:text-ink">
                Pathway Planner
              </a>
              <a
                href={SCHOOL_INFO.facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-brand-primary hover:underline"
              >
                Facebook
              </a>
              <a href="#top" className="text-slate transition-colors hover:text-ink">
                Back to top
              </a>
            </div>
          </div>

          <p className="mt-10 text-[14px] leading-[1.4] text-slate">
            © {new Date().getFullYear()} Sediba Academy, Kuruman. Independent school registered in the Northern Cape, South Africa.
          </p>
        </div>
      </footer>
    </>
  );
};
