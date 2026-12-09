import { useMemo, useState } from 'react';
import { TRAINING_PROGRAMS } from '../data/programs';
import { UI_COPY, type Language } from '../data/i18n';
import { ImageWithFallback } from '../components/ImageWithFallback';
import type { AppRoute } from '../components/Layout';

interface FormationsPageProps {
  lang: Language;
  onNavigate: (route: AppRoute) => void;
}

export function FormationsPage({ lang, onNavigate }: FormationsPageProps) {
  const t = UI_COPY[lang].formations;
  const [activeFilter, setActiveFilter] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const filters = useMemo(
    () => [
      { id: 'all', label: t.allFilter },
      ...TRAINING_PROGRAMS.map((program) => ({
        id: program.id,
        label: program.content[lang].title,
      })),
    ],
    [lang, t.allFilter]
  );

  const filteredPrograms = useMemo(() => {
    const query = searchQuery.toLowerCase().trim();
    return TRAINING_PROGRAMS.filter((program) => {
      const matchesCategory = activeFilter === 'all' || program.id === activeFilter;
      if (!matchesCategory) return false;
      if (!query) return true;
      const fr = program.content.fr;
      const ar = program.content.ar;
      const haystack =
        `${fr.title} ${fr.catalogSector} ${fr.shortDescription} ${ar.title} ${ar.catalogSector} ${ar.shortDescription}`.toLowerCase();
      return haystack.includes(query);
    });
  }, [activeFilter, searchQuery]);

  const handleReset = () => {
    setActiveFilter('all');
    setSearchQuery('');
  };

  return (
    <>
      {/* Page Header */}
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

      {/* Search & Filter Bar */}
      <section className="bg-surface-container-low border-b border-outline-variant py-gutter-lg">
        <div className="max-w-[1280px] mx-auto px-page-margin lg:px-12 flex flex-col lg:flex-row lg:items-center justify-between gap-gutter-md">
          <div
            className="flex flex-wrap items-center gap-gutter-sm"
            role="group"
            aria-label={t.allFilter}
          >
            {filters.map((filter) => {
              const isActive = activeFilter === filter.id;
              return (
                <button
                  key={filter.id}
                  type="button"
                  onClick={() => setActiveFilter(filter.id)}
                  aria-pressed={isActive}
                  className={
                    isActive
                      ? 'px-4 py-2 rounded-full bg-primary text-on-primary font-label text-label-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer'
                      : 'px-4 py-2 rounded-full border border-outline-variant bg-surface text-on-surface-variant hover:border-primary hover:text-primary font-label text-label-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer'
                  }
                >
                  {filter.label}
                </button>
              );
            })}
          </div>

          <div className="w-full lg:w-72">
            <label className="relative flex items-center">
              <span className="sr-only">{t.searchLabel}</span>
              <span
                aria-hidden="true"
                className="material-symbols-outlined text-[20px] text-on-surface-variant absolute start-3 pointer-events-none"
              >
                search
              </span>
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={t.searchPlaceholder}
                className="w-full rounded border border-outline-variant bg-surface ps-10 pe-4 py-2 font-body text-body-md text-on-surface placeholder:text-on-surface-variant/60 focus:border-primary focus:ring-2 focus:ring-primary/20 focus:outline-none"
              />
            </label>
          </div>
        </div>
      </section>

      {/* Training Catalog Grid */}
      <section className="bg-surface py-section">
        <div className="max-w-[1280px] mx-auto px-page-margin lg:px-12">
          {filteredPrograms.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter-lg items-stretch">
              {filteredPrograms.map((program) => {
                const p = program.content[lang];
                return (
                  <article
                    key={program.id}
                    className="bg-surface border border-outline-variant rounded-md overflow-hidden shadow-sm flex flex-col h-full"
                  >
                    <ImageWithFallback
                      src={program.imageUrl}
                      alt={program.imageAlt[lang]}
                      className="w-full h-52 object-cover"
                      fallbackLabel={p.title}
                    />
                    <div className="p-gutter-lg flex flex-col gap-gutter-md flex-1">
                      <header className="flex flex-col gap-gutter-xs">
                        <div className="flex items-center justify-between gap-gutter-sm">
                          <span className="font-label text-label-md text-warning">
                            {p.catalogSector}
                          </span>
                          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-warning-container text-on-warning-container font-label text-label-md whitespace-nowrap shrink-0">
                            {t.statusBadge}
                          </span>
                        </div>
                        <h2 className="font-headline text-headline-sm text-primary mt-1">
                          {p.title}
                        </h2>
                      </header>
                      <div className="flex-1">
                        <p className="font-body text-body-md text-on-surface-variant">
                          {p.shortDescription}
                        </p>
                      </div>
                      <footer className="pt-gutter-sm border-t border-outline-variant flex items-center justify-between">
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
          ) : (
            <div className="rounded-md border border-outline-variant bg-surface-container-low p-gutter-xl text-center flex flex-col items-center gap-gutter-md">
              <div>
                <p className="font-title text-title-md text-primary mb-2">
                  {t.emptyTitle}
                </p>
                <p className="font-body text-body-md text-on-surface-variant">
                  {t.emptyDesc}
                </p>
              </div>
              <button
                type="button"
                onClick={handleReset}
                className="inline-flex items-center justify-center px-gutter-lg py-2.5 rounded bg-primary text-on-primary hover:bg-secondary font-label text-label-lg transition-colors duration-150 cursor-pointer"
              >
                {t.resetFilters}
              </button>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
