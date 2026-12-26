import React from 'react';
import { COMMUNITY_PHOTOS, FAQ_ITEMS } from '../data/school';

export const AcademicsSection: React.FC = () => {
  return (
    <section id="academics" className="w-full bg-gallery-white py-24 sm:py-32">
      <div className="mx-auto max-w-[1120px] px-5 sm:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-14">
          <div className="reveal-item lg:col-span-5">
            <h2 className="font-display text-[32px] font-semibold leading-[1.08] text-ink sm:text-[40px]">
              Built for national benchmarks
            </h2>
            <p className="mt-6 text-[17px] font-normal leading-[1.47] text-ink">
              Sediba Academy is registered as an independent school in the Northern Cape. Every term is paced around clear written milestones so families always know where a learner stands.
            </p>
            <p className="mt-4 text-[17px] font-normal leading-[1.47] text-ink">
              Senior Phase learners complete General Education Certificate (GEC) evaluations, while Grade 12 candidates sit Umalusi-moderated National Senior Certificate examinations recognised by South African universities.
            </p>
            <div className="mt-8">
              <a
                href="#pathway"
                className="text-[17px] font-medium text-brand-primary hover:underline"
              >
                Review the four academic phases
              </a>
            </div>
          </div>

          {/* 2026 Awards Night Portrait Diptych — natural 2:3 framing with zero head crop */}
          <div className="reveal-item grid grid-cols-2 gap-4 sm:gap-6 lg:col-span-7">
            <figure className="overflow-hidden rounded-[28px] bg-studio-mist">
              <img
                src="./images/sediba-awards-grade8.jpg"
                alt="Sediba High School Grade 8 learner receiving her 2026 Awards Night certificate on stage"
                className="aspect-[2/3] w-full object-cover object-top"
                loading="lazy"
              />
            </figure>
            <figure className="overflow-hidden rounded-[28px] bg-studio-mist">
              <img
                src="./images/sediba-awards-senior.jpg"
                alt="Sediba High School senior learner receiving his 2026 Awards Night certificate on stage"
                className="aspect-[2/3] w-full object-cover object-top"
                loading="lazy"
              />
            </figure>
          </div>
        </div>

        {/* 2026 Primary & Academic Excellence Triptych — exact 2:3 + 3:2 + 2:3 harmony */}
        <div className="reveal-item mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:mt-10 lg:grid-cols-12">
          <figure className="order-2 overflow-hidden rounded-[28px] bg-studio-mist lg:order-1 lg:col-span-3">
            <img
              src="./images/sediba-awards-primary-boy.jpg"
              alt="Sediba Academy primary learner smiling with his educator and 2026 Award Ceremony certificate"
              className="aspect-[2/3] h-full w-full object-cover object-top"
              loading="lazy"
            />
          </figure>

          <figure className="order-1 overflow-hidden rounded-[28px] bg-studio-mist sm:col-span-2 lg:order-2 lg:col-span-6">
            <img
              src="./images/sediba-awards-foundation.jpg"
              alt="Sediba Academy Foundation Phase learner holding her 2026 Award Ceremony certificate beside her educator"
              className="aspect-[3/2] h-full w-full object-cover object-top"
              loading="lazy"
            />
          </figure>

          <figure className="order-3 overflow-hidden rounded-[28px] bg-studio-mist lg:col-span-3">
            <img
              src="./images/sediba-awards-academic.jpg"
              alt="Sediba Academy learner presenting her Certificate of Academic Excellence on stage with her teacher"
              className="aspect-[2/3] h-full w-full object-cover object-top"
              loading="lazy"
            />
          </figure>
        </div>
      </div>
    </section>
  );
};

export const CampusLifeSection: React.FC = () => {
  return (
    <section id="campus-life" className="w-full bg-gallery-white py-24 sm:py-32">
      <div className="mx-auto max-w-[1120px] px-5 sm:px-8">
        {/* Sport & Mentorship Row */}
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-14">
          <div className="reveal-item order-2 grid grid-cols-2 gap-4 sm:gap-6 lg:order-1 lg:col-span-7">
            <figure className="overflow-hidden rounded-[28px] bg-studio-mist">
              <img
                src="./images/sediba-sports-huddle.jpg"
                alt="Sediba Academy coach leading a team huddle with young boys in purple sports kit on the field"
                className="aspect-[4/5] w-full object-cover object-top"
                loading="lazy"
              />
            </figure>
            <figure className="overflow-hidden rounded-[28px] bg-studio-mist">
              <img
                src="./images/sediba-sports-coaches.jpg"
                alt="Two Sediba Academy coaches encouraging junior athletes in purple sports shirts at an athletics meet"
                className="aspect-[4/5] w-full object-cover object-top"
                loading="lazy"
              />
            </figure>
          </div>

          <div className="reveal-item order-1 lg:order-2 lg:col-span-5">
            <h2 className="font-display text-[32px] font-semibold leading-[1.08] text-ink sm:text-[40px]">
              Space to grow beyond the desk
            </h2>
            <p className="mt-6 text-[17px] font-normal leading-[1.47] text-ink">
              In Setswana, Sediba means a natural spring. Just as Kuruman draws life from its oasis in the Kalahari, the school balances classroom focus with open-air sport, teamwork, and house spirit.
            </p>
            <p className="mt-4 text-[17px] font-normal leading-[1.47] text-ink">
              Dedicated coaches guide primary and high school teams through inter-school athletics and field events, building discipline, camaraderie, and resilience alongside daily studies.
            </p>
            <div className="mt-8">
              <a
                href="#contact"
                className="text-[17px] font-medium text-brand-primary hover:underline"
              >
                Arrange a weekday campus visit
              </a>
            </div>
          </div>
        </div>

        {/* Community & Family Partnership Pair */}
        <div className="mt-20 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:mt-24">
          {COMMUNITY_PHOTOS.map((photo) => (
            <figure key={photo.id} className="reveal-item">
              <div className="overflow-hidden rounded-[28px] bg-studio-mist">
                <img
                  src={photo.image}
                  alt={photo.imageAlt}
                  className={`aspect-square w-full object-cover ${photo.objectPosition ?? 'object-top'}`}
                  loading="lazy"
                />
              </div>
              <figcaption className="mt-5 px-1">
                <p className="font-display text-[17px] font-semibold leading-[1.3] text-ink">
                  {photo.title}
                </p>
                <p className="mt-1.5 text-[14px] font-normal leading-[1.47] text-slate">
                  {photo.caption}
                </p>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
};

export const QuestionsSection: React.FC = () => {
  return (
    <section id="questions" className="w-full bg-studio-mist py-24 sm:py-32">
      <div className="mx-auto max-w-[1120px] px-5 sm:px-8">
        <div className="reveal-item max-w-[640px]">
          <h2 className="font-display text-[32px] font-semibold leading-[1.08] text-ink sm:text-[40px]">
            Practical answers for families
          </h2>
        </div>

        <div className="mt-12 space-y-5">
          {FAQ_ITEMS.map((item) => (
            <div
              key={item.id}
              className="reveal-item grid grid-cols-1 gap-4 rounded-[28px] bg-gallery-white p-7 sm:p-10 lg:grid-cols-12 lg:gap-10"
            >
              <h3 className="font-display text-[24px] font-semibold leading-[1.22] text-ink lg:col-span-5">
                {item.question}
              </h3>
              <p className="text-[17px] font-normal leading-[1.47] text-ink lg:col-span-7">
                {item.answer}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
