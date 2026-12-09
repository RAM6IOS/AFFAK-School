import { CORPORATE_SECTORS, MEDIA_ASSETS } from '../data/programs';
import { UI_COPY, type Language } from '../data/i18n';
import { ImageWithFallback } from '../components/ImageWithFallback';
import type { AppRoute } from '../components/Layout';

interface EntreprisePageProps {
  lang: Language;
  onNavigate: (route: AppRoute) => void;
}

export function EntreprisePage({ lang, onNavigate }: EntreprisePageProps) {
  const t = UI_COPY[lang].entreprise;
  const sectors = CORPORATE_SECTORS[lang];

  return (
    <>
      <section className="bg-primary text-on-primary py-section-sm border-b border-secondary">
        <div className="max-w-[1280px] mx-auto px-page-margin lg:px-12 flex flex-col gap-gutter-sm">
          <span className="font-label text-label-md text-accent-soft uppercase tracking-wider">
            {t.eyebrow}
          </span>
          <h1 className="font-display text-display-md-mobile md:text-display-md text-on-primary max-w-3xl text-balance">
            {t.title}
          </h1>
          <p className="font-body text-body-lg text-primary-container max-w-2xl text-pretty">
            {t.subtitle}
          </p>
        </div>
      </section>

      <section className="bg-surface py-section">
        <div className="max-w-[1280px] mx-auto px-page-margin lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
          <div className="lg:col-span-7 flex flex-col gap-gutter-lg">
            <h2 className="font-headline text-headline-md text-primary">{t.axesTitle}</h2>
            <div className="flex flex-col gap-gutter-md">
              {sectors.map((sector) => (
                <article
                  key={sector.code}
                  className="bg-surface-container-low border border-outline-variant rounded-md p-gutter-lg flex items-start gap-gutter-md"
                >
                  <span className="font-mono text-mono-sm text-warning font-semibold tabular-nums mt-1">
                    {sector.code}
                  </span>
                  <div className="flex flex-col gap-1">
                    <h3 className="font-headline text-headline-sm text-primary">
                      {sector.title}
                    </h3>
                    <p className="font-body text-body-md text-on-surface-variant">
                      {sector.description}
                    </p>
                  </div>
                </article>
              ))}
            </div>
            <div className="flex flex-wrap gap-gutter-md pt-2">
              <button
                type="button"
                onClick={() => onNavigate({ page: 'admission' })}
                className="inline-flex items-center justify-center gap-2 px-gutter-lg py-3 rounded bg-accent text-on-accent hover:bg-accent-soft font-label text-label-lg transition-colors duration-150 cursor-pointer"
              >
                <span>{t.requestCta}</span>
                <span
                  className="material-symbols-outlined text-[18px] rtl:rotate-180"
                  aria-hidden="true"
                >
                  arrow_forward
                </span>
              </button>
              <button
                type="button"
                onClick={() => onNavigate({ page: 'formations' })}
                className="inline-flex items-center justify-center px-gutter-lg py-3 rounded border border-primary text-primary hover:bg-secondary-container font-label text-label-lg transition-colors duration-150 cursor-pointer"
              >
                {t.catalogCta}
              </button>
            </div>
          </div>

          <div className="lg:col-span-5">
            <ImageWithFallback
              src={MEDIA_ASSETS.campusEnvironment}
              alt={t.imageAlt}
              className="w-full h-80 lg:h-[400px] object-cover rounded-lg border border-outline-variant shadow-sm"
              fallbackLabel={t.imageFallback}
            />
          </div>
        </div>
      </section>
    </>
  );
}
