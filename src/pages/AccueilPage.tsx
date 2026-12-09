import { MEDIA_ASSETS, TRAINING_PROGRAMS } from '../data/programs';
import { UI_COPY, type Language } from '../data/i18n';
import { ImageWithFallback } from '../components/ImageWithFallback';
import type { AppRoute } from '../components/Layout';

interface AccueilPageProps {
  lang: Language;
  onNavigate: (route: AppRoute) => void;
}

export function AccueilPage({ lang, onNavigate }: AccueilPageProps) {
  const t = UI_COPY[lang].accueil;

  return (
    <>
      {/* Hero Section */}
      <section className="relative bg-primary overflow-hidden">
        <div className="absolute inset-0">
          <ImageWithFallback
            src={MEDIA_ASSETS.heroClassroom}
            alt={t.heroAlt}
            className="w-full h-full object-cover"
            fallbackLabel={t.heroFallback}
          />
          <div className="absolute inset-0 bg-primary/90" />
        </div>
        <div className="relative max-w-[1280px] mx-auto px-page-margin lg:px-12 py-section lg:py-section-lg">
          <div className="max-w-2xl flex flex-col gap-gutter-lg">
            <div className="flex items-center gap-gutter-sm">
              <span className="w-8 h-0.5 bg-accent inline-block" />
              <span className="font-label text-label-md text-on-primary tracking-wider uppercase">
                {t.heroEyebrow}
              </span>
            </div>
            <h1 className="font-display text-display-lg-mobile md:text-display-lg text-on-primary text-balance">
              {t.heroTitle}
            </h1>
            <p className="font-body text-body-lg text-primary-container text-pretty">
              {t.heroSubtitle}
            </p>
            <div className="flex flex-wrap items-center gap-gutter-md pt-gutter-sm">
              <button
                type="button"
                onClick={() => onNavigate({ page: 'formations' })}
                className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3.5 rounded bg-accent text-on-accent hover:bg-accent-soft transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span className="font-label text-label-lg">{t.heroPrimaryCta}</span>
                <span
                  className="material-symbols-outlined text-[18px] rtl:rotate-180"
                  aria-hidden="true"
                >
                  arrow_forward
                </span>
              </button>
              <button
                type="button"
                onClick={() => onNavigate({ page: 'admission' })}
                className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3.5 rounded border border-on-primary bg-transparent text-on-primary hover:bg-secondary transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span className="font-label text-label-lg">{t.heroSecondaryCta}</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Introduction Section */}
      <section
        id="apropos"
        className="bg-surface py-section lg:py-section-lg border-b border-outline-variant"
      >
        <div className="max-w-[1280px] mx-auto px-page-margin lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start mb-12">
            <div className="lg:col-span-5 flex flex-col gap-gutter-sm">
              <span className="font-label text-label-md text-warning uppercase tracking-wider">
                {t.aboutEyebrow}
              </span>
              <h2 className="font-headline text-headline-lg-mobile md:text-display-md text-primary text-balance">
                {t.aboutTitle}
              </h2>
            </div>
            <div className="lg:col-span-7 flex flex-col gap-gutter-md lg:pt-6">
              <p className="font-body text-body-lg text-on-surface-variant text-pretty">
                {t.aboutDesc}
              </p>
              <p className="font-body text-body-md text-on-surface-variant">
                <em>{t.aboutQuote}</em>
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg items-stretch">
            {t.pillars.map((pillar) => (
              <article
                key={pillar.num}
                className="bg-surface-container-low border border-outline-variant rounded-md p-gutter-lg flex flex-col gap-gutter-sm h-full"
              >
                <span className="font-mono text-mono-sm text-warning font-semibold tabular-nums">
                  {pillar.num}
                </span>
                <h3 className="font-headline text-headline-sm text-primary">
                  {pillar.title}
                </h3>
                <p className="font-body text-body-md text-on-surface-variant text-pretty">
                  {pillar.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Training Programs */}
      <section className="bg-surface-container-low py-section lg:py-section-lg">
        <div className="max-w-[1280px] mx-auto px-page-margin lg:px-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-md mb-10">
            <div className="flex flex-col gap-gutter-sm max-w-2xl">
              <span className="font-label text-label-md text-warning uppercase tracking-wider">
                {t.programsEyebrow}
              </span>
              <h2 className="font-headline text-headline-lg-mobile md:text-display-md text-primary text-balance">
                {t.programsTitle}
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate({ page: 'formations' })}
              className="inline-flex items-center gap-gutter-sm font-label text-label-lg text-primary hover:text-secondary shrink-0 cursor-pointer"
            >
              <span>{t.viewCatalog}</span>
              <span
                className="material-symbols-outlined text-[18px] rtl:rotate-180"
                aria-hidden="true"
              >
                arrow_forward
              </span>
            </button>
          </div>

          <div className="mb-8 rounded-md border border-outline-variant bg-surface px-gutter-lg py-gutter-md flex items-start gap-gutter-md">
            <span
              className="material-symbols-outlined text-[20px] text-primary shrink-0 mt-0.5"
              aria-hidden="true"
            >
              info
            </span>
            <p className="font-body text-body-sm text-on-surface-variant">
              {t.infoBanner}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter-lg items-stretch">
            {TRAINING_PROGRAMS.map((program) => {
              const p = program.content[lang];
              return (
                <article
                  key={program.id}
                  className="bg-surface border border-outline-variant rounded-md overflow-hidden shadow-sm flex flex-col h-full"
                >
                  <ImageWithFallback
                    src={program.imageUrl}
                    alt={program.imageAlt[lang]}
                    className="w-full h-48 object-cover"
                    fallbackLabel={p.title}
                  />
                  <div className="p-gutter-lg flex flex-col gap-gutter-md flex-1">
                    <header className="flex flex-col gap-gutter-xs">
                      <div className="flex items-center justify-between gap-gutter-sm">
                        <span className="font-label text-label-md text-warning">
                          {p.homeSector}
                        </span>
                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-warning-container text-on-warning-container font-label text-label-md whitespace-nowrap shrink-0">
                          {t.statusShort}
                        </span>
                      </div>
                      <h3 className="font-headline text-headline-sm text-primary mt-1">
                        {p.title}
                      </h3>
                    </header>
                    <div className="flex-1">
                      <p className="font-body text-body-md text-on-surface-variant">
                        {p.shortDescription}
                      </p>
                    </div>
                    <footer className="pt-gutter-sm border-t border-outline-variant">
                      <button
                        type="button"
                        onClick={() => onNavigate({ page: 'detail', programId: program.id })}
                        className="inline-flex items-center gap-gutter-sm font-label text-label-lg text-primary hover:text-secondary transition-colors duration-150 cursor-pointer"
                      >
                        <span>{t.discoverProgram}</span>
                        <span
                          className="material-symbols-outlined text-[18px] rtl:rotate-180"
                          aria-hidden="true"
                        >
                          arrow_forward
                        </span>
                      </button>
                    </footer>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Why Choose AFFAK School */}
      <section className="bg-surface py-section lg:py-section-lg border-t border-outline-variant">
        <div className="max-w-[1280px] mx-auto px-page-margin lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
          <div className="lg:col-span-6 flex flex-col gap-gutter-lg">
            <div className="flex flex-col gap-gutter-sm">
              <span className="font-label text-label-md text-warning uppercase tracking-wider">
                {t.whyEyebrow}
              </span>
              <h2 className="font-headline text-headline-lg-mobile md:text-display-md text-primary text-balance">
                {t.whyTitle}
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
              {t.whyCards.map((card) => (
                <div
                  key={card.title}
                  className="p-gutter-md rounded-md border border-outline-variant bg-surface-container-low flex flex-col gap-gutter-xs"
                >
                  <span
                    className="material-symbols-outlined text-[24px] text-primary"
                    aria-hidden="true"
                  >
                    {card.icon}
                  </span>
                  <h3 className="font-label text-label-lg text-primary">{card.title}</h3>
                  <p className="font-body text-body-sm text-on-surface-variant">
                    {card.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-6">
            <ImageWithFallback
              src={MEDIA_ASSETS.campusEnvironment}
              alt={t.campusAlt}
              className="w-full h-80 lg:h-[420px] object-cover rounded-lg border border-outline-variant shadow-sm"
              fallbackLabel={t.campusFallback}
            />
          </div>
        </div>
      </section>

      {/* Training Process */}
      <section className="bg-surface-container-low py-section lg:py-section-lg border-t border-outline-variant">
        <div className="max-w-[1280px] mx-auto px-page-margin lg:px-12">
          <div className="max-w-2xl mb-12 flex flex-col gap-gutter-sm">
            <span className="font-label text-label-md text-warning uppercase tracking-wider">
              {t.processEyebrow}
            </span>
            <h2 className="font-headline text-headline-lg-mobile md:text-display-md text-primary text-balance">
              {t.processTitle}
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-lg">
            {t.steps.map((step, index) => (
              <div
                key={step.num}
                className="bg-surface border border-outline-variant rounded-md p-gutter-lg flex flex-col gap-gutter-sm"
              >
                <span
                  className={`inline-flex items-center justify-center w-9 h-9 rounded-full font-mono text-mono-sm tabular-nums ${
                    index === t.steps.length - 1
                      ? 'bg-accent text-on-accent'
                      : 'bg-primary text-on-primary'
                  }`}
                >
                  {step.num}
                </span>
                <h3 className="font-label text-label-lg text-primary mt-1">
                  {step.title}
                </h3>
                <p className="font-body text-body-sm text-on-surface-variant">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="bg-primary text-on-primary py-section">
        <div className="max-w-[1280px] mx-auto px-page-margin lg:px-12 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-gutter-xl">
          <div className="max-w-2xl flex flex-col gap-gutter-sm">
            <h2 className="font-headline text-headline-lg-mobile md:text-display-md text-on-primary text-balance">
              {t.finalCtaTitle}
            </h2>
            <p className="font-body text-body-lg text-primary-container text-pretty">
              {t.finalCtaDesc}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-gutter-md shrink-0">
            <button
              type="button"
              onClick={() => onNavigate({ page: 'formations' })}
              className="inline-flex items-center justify-center px-gutter-lg py-3.5 rounded bg-accent text-on-accent hover:bg-accent-soft font-label text-label-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
            >
              {t.finalCtaPrimary}
            </button>
            <button
              type="button"
              onClick={() => onNavigate({ page: 'admission' })}
              className="inline-flex items-center justify-center px-gutter-lg py-3.5 rounded border border-on-primary text-on-primary hover:bg-secondary font-label text-label-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
            >
              {t.finalCtaSecondary}
            </button>
          </div>
        </div>
      </section>
    </>
  );
}
