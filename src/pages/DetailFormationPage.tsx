import { useState } from 'react';
import { TRAINING_PROGRAMS } from '../data/programs';
import { UI_COPY, type Language } from '../data/i18n';
import { ImageWithFallback } from '../components/ImageWithFallback';
import type { AppRoute } from '../components/Layout';

interface DetailFormationPageProps {
  programId: string;
  lang: Language;
  onNavigate: (route: AppRoute) => void;
}

export function DetailFormationPage({
  programId,
  lang,
  onNavigate,
}: DetailFormationPageProps) {
  const program =
    TRAINING_PROGRAMS.find((item) => item.id === programId) ?? TRAINING_PROGRAMS[0];
  const p = program.content[lang];
  const t = UI_COPY[lang].detail;
  const navCopy = UI_COPY[lang].nav;

  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  return (
    <>
      {/* Breadcrumb & Hero */}
      <section className="bg-surface-container-low border-b border-outline-variant py-section-sm">
        <div className="max-w-[1280px] mx-auto px-page-margin lg:px-12">
          <nav
            aria-label="Fil d'Ariane"
            className="flex items-center gap-2 font-body text-body-sm text-on-surface-variant mb-6"
          >
            <button
              type="button"
              onClick={() => onNavigate({ page: 'accueil' })}
              className="hover:text-primary cursor-pointer"
            >
              {navCopy.home}
            </button>
            <span aria-hidden="true">/</span>
            <button
              type="button"
              onClick={() => onNavigate({ page: 'formations' })}
              className="hover:text-primary cursor-pointer"
            >
              {navCopy.programs}
            </button>
            <span aria-hidden="true">/</span>
            <span className="text-primary font-semibold">{p.title}</span>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
            <div className="lg:col-span-7 flex flex-col gap-gutter-md">
              <div className="flex flex-wrap items-center gap-gutter-sm">
                <span className="font-label text-label-md text-warning uppercase tracking-wider">
                  {p.detailDomainLabel}
                </span>
                <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-warning-container text-on-warning-container font-label text-label-md whitespace-nowrap shrink-0">
                  {t.statusBadge}
                </span>
              </div>
              <h1 className="font-display text-display-md-mobile md:text-display-md text-primary text-balance">
                {p.heroTitle}
              </h1>
              <p className="font-body text-body-lg text-on-surface-variant text-pretty">
                {p.heroDescription}
              </p>
              <div className="flex flex-wrap items-center gap-gutter-md pt-2">
                <button
                  type="button"
                  onClick={() =>
                    onNavigate({ page: 'admission', preselectedProgramId: program.id })
                  }
                  className="inline-flex items-center justify-center gap-2 px-gutter-lg py-3 rounded bg-accent text-on-accent hover:bg-accent-soft font-label text-label-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>{t.requestPreregistration}</span>
                  <span
                    className="material-symbols-outlined text-[18px] rtl:rotate-180"
                    aria-hidden="true"
                  >
                    arrow_forward
                  </span>
                </button>
                <a
                  href="https://www.takwin.dz/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-gutter-lg py-3 rounded border border-primary text-primary hover:bg-secondary-container font-label text-label-lg transition-colors duration-150 whitespace-nowrap shrink-0"
                >
                  <span>{t.takwinPlatform}</span>
                  <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                    open_in_new
                  </span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-5">
              <ImageWithFallback
                src={program.imageUrl}
                alt={program.imageAlt[lang]}
                className="w-full h-72 object-cover rounded-lg border border-outline-variant shadow-sm"
                fallbackLabel={p.title}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Main Content & Confirmation Sidebar */}
      <section className="bg-surface py-section">
        <div className="max-w-[1280px] mx-auto px-page-margin lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
          <div className="lg:col-span-8 flex flex-col gap-10">
            {/* Objectives */}
            <div className="flex flex-col gap-gutter-sm">
              <h2 className="font-headline text-headline-md text-primary">
                {t.objectivesTitle}
              </h2>
              <p className="font-body text-body-md text-on-surface-variant text-pretty">
                {p.objectives}
              </p>
            </div>

            {/* Skills */}
            <div className="flex flex-col gap-gutter-md">
              <h2 className="font-headline text-headline-md text-primary">
                {t.skillsTitle}
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
                {p.skills.map((skill) => (
                  <div
                    key={skill.title}
                    className="p-gutter-md rounded-md bg-surface-container-low border border-outline-variant"
                  >
                    <h3 className="font-title text-title-md text-primary mb-1">
                      {skill.title}
                    </h3>
                    <p className="font-body text-body-sm text-on-surface-variant">
                      {skill.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Educational Content & Practical Approach */}
            <div className="flex flex-col gap-gutter-sm">
              <h2 className="font-headline text-headline-md text-primary">
                {t.pedagogicalTitle}
              </h2>
              <p className="font-body text-body-md text-on-surface-variant text-pretty">
                {p.pedagogicalApproach}
              </p>
            </div>

            {/* FAQ Accordion */}
            <div className="flex flex-col gap-gutter-md">
              <h2 className="font-headline text-headline-md text-primary">
                {t.faqTitle}
              </h2>
              <div className="flex flex-col gap-gutter-sm">
                {p.faqs.map((faq, idx) => {
                  const isOpen = openFaqIndex === idx;
                  return (
                    <div
                      key={faq.question}
                      className="border border-outline-variant rounded-md bg-surface overflow-hidden"
                    >
                      <button
                        type="button"
                        onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                        aria-expanded={isOpen}
                        className="w-full flex items-center justify-between gap-gutter-md px-gutter-lg py-gutter-md text-start hover:bg-surface-container-low transition-colors duration-150 cursor-pointer"
                      >
                        <span className="font-title text-title-md text-primary">
                          {faq.question}
                        </span>
                        <span
                          className={`material-symbols-outlined text-[20px] text-primary transition-transform duration-200 shrink-0 ${
                            isOpen ? 'rotate-180' : ''
                          }`}
                          aria-hidden="true"
                        >
                          expand_more
                        </span>
                      </button>
                      {isOpen && (
                        <div className="px-gutter-lg pb-gutter-md pt-gutter-xs border-t border-outline-variant/60">
                          <p className="font-body text-body-md text-on-surface-variant">
                            {faq.answer}
                          </p>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Other Training Domains Switcher */}
            <div className="pt-4 border-t border-outline-variant flex flex-col gap-gutter-sm">
              <span className="font-label text-label-md text-on-surface-variant uppercase tracking-wider">
                {t.otherDomainsTitle}
              </span>
              <div className="flex flex-wrap gap-gutter-sm">
                {TRAINING_PROGRAMS.filter((item) => item.id !== program.id).map((other) => (
                  <button
                    key={other.id}
                    type="button"
                    onClick={() => onNavigate({ page: 'detail', programId: other.id })}
                    className="px-3.5 py-2 rounded border border-outline-variant bg-surface-container-low hover:border-primary hover:text-primary font-label text-label-md text-on-surface transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    {other.content[lang].title}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Institutional Confirmation Sidebar */}
          <aside className="lg:col-span-4 flex flex-col gap-gutter-md lg:sticky lg:top-24">
            <div className="bg-surface-container-low border border-outline-variant rounded-md p-gutter-lg flex flex-col gap-gutter-md">
              <h2 className="font-headline text-headline-sm text-primary border-b border-outline-variant pb-3">
                {t.keyInfoTitle}
              </h2>
              <div className="flex flex-col gap-gutter-sm">
                <div className="flex flex-col">
                  <span className="font-label text-label-md text-on-surface-variant">
                    {t.durationLabel}
                  </span>
                  <span className="font-title text-title-md text-primary">
                    {p.duration}
                  </span>
                </div>
                <div className="flex flex-col">
                  <span className="font-label text-label-md text-on-surface-variant">
                    {t.admissionLabel}
                  </span>
                  <span className="font-title text-title-md text-primary">
                    {p.admissionRequirements}
                  </span>
                </div>
                <div className="flex flex-col">
                  <span className="font-label text-label-md text-on-surface-variant">
                    {t.diplomaLabel}
                  </span>
                  <span className="font-title text-title-md text-primary">
                    {p.diploma}
                  </span>
                </div>
                <div className="flex flex-col">
                  <span className="font-label text-label-md text-on-surface-variant">
                    {t.locationLabel}
                  </span>
                  <span className="font-title text-title-md text-primary">
                    {p.location}
                  </span>
                </div>
              </div>
              <button
                type="button"
                onClick={() =>
                  onNavigate({ page: 'admission', preselectedProgramId: program.id })
                }
                className="mt-2 inline-flex items-center justify-center px-gutter-lg py-3 rounded bg-primary text-on-primary hover:bg-secondary font-label text-label-lg transition-colors duration-150 cursor-pointer"
              >
                {t.sendRequest}
              </button>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
