import { INSTITUTIONAL_NEWS } from '../data/programs';
import { UI_COPY, type Language } from '../data/i18n';
import type { AppRoute } from '../components/Layout';

interface ActualitesPageProps {
  lang: Language;
  onNavigate: (route: AppRoute) => void;
}

export function ActualitesPage({ lang, onNavigate }: ActualitesPageProps) {
  const t = UI_COPY[lang].actualites;
  const news = INSTITUTIONAL_NEWS[lang];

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
        <div className="max-w-[1280px] mx-auto px-page-margin lg:px-12 flex flex-col gap-gutter-lg">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg items-stretch">
            {news.map((item) => (
              <article
                key={item.id}
                className="bg-surface-container-low border border-outline-variant rounded-md p-gutter-lg flex flex-col gap-gutter-md h-full"
              >
                <div className="flex items-center gap-2 font-label text-label-md text-warning">
                  <span>{item.category}</span>
                  <span aria-hidden="true">·</span>
                  <span className="text-on-surface-variant font-body">{item.date}</span>
                </div>
                <h2 className="font-headline text-headline-sm text-primary">
                  {item.title}
                </h2>
                <p className="font-body text-body-md text-on-surface-variant flex-1">
                  {item.summary}
                </p>
                <div className="pt-gutter-sm border-t border-outline-variant">
                  <button
                    type="button"
                    onClick={() => onNavigate({ page: 'admission' })}
                    className="inline-flex items-center gap-2 font-label text-label-lg text-primary hover:text-secondary transition-colors duration-150 cursor-pointer"
                  >
                    <span>{t.detailsCta}</span>
                    <span
                      className="material-symbols-outlined text-[18px] rtl:rotate-180"
                      aria-hidden="true"
                    >
                      arrow_forward
                    </span>
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
