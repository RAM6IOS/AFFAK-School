import { useState, type ReactNode } from 'react';
import { MEDIA_ASSETS } from '../data/programs';
import { UI_COPY, type Language } from '../data/i18n';
import { ImageWithFallback } from './ImageWithFallback';

export type AppRoute =
  | { page: 'accueil'; anchor?: string }
  | { page: 'formations' }
  | { page: 'detail'; programId: string }
  | { page: 'admission'; preselectedProgramId?: string }
  | { page: 'entreprise' }
  | { page: 'actualites' };

interface LayoutProps {
  route: AppRoute;
  lang: Language;
  onChangeLang: (lang: Language) => void;
  onNavigate: (route: AppRoute) => void;
  children: ReactNode;
}

export function Layout({
  route,
  lang,
  onChangeLang,
  onNavigate,
  children,
}: LayoutProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const t = UI_COPY[lang];

  const handleNavClick = (target: AppRoute) => {
    setMobileMenuOpen(false);
    onNavigate(target);
  };

  const scrollToContact = () => {
    setMobileMenuOpen(false);
    const footerEl = document.getElementById('contact');
    if (footerEl) {
      footerEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const isAccueilActive = route.page === 'accueil' && route.anchor !== 'apropos';
  const isAproposActive = route.page === 'accueil' && route.anchor === 'apropos';
  const isFormationsActive = route.page === 'formations' || route.page === 'detail';
  const isEntrepriseActive = route.page === 'entreprise';
  const isActualitesActive = route.page === 'actualites';
  const isAdmissionActive = route.page === 'admission';

  const desktopLinkClass = (active: boolean) =>
    active
      ? 'font-label text-label-lg text-primary border-b-2 border-accent py-1 whitespace-nowrap shrink-0'
      : 'font-label text-label-lg text-on-surface-variant hover:text-primary transition-colors duration-150 py-1 whitespace-nowrap shrink-0';

  const mobileLinkClass = (active: boolean) =>
    active
      ? 'font-label text-label-lg text-primary py-2 border-s-2 border-accent ps-3 text-start'
      : 'font-label text-label-lg text-on-surface-variant hover:text-primary py-2 ps-3 text-start';

  return (
    <div className="bg-surface text-on-surface font-body min-h-screen flex flex-col">
      {/* Top Institutional Bar */}
      <div className="bg-primary text-on-primary py-2 border-b border-secondary">
        <div className="max-w-[1280px] mx-auto px-page-margin lg:px-12 flex flex-wrap items-center justify-between gap-gutter-sm">
          <div className="flex flex-wrap items-center gap-gutter-md">
            <span className="inline-flex items-center gap-1.5 font-body text-body-sm text-on-primary">
              <span
                className="material-symbols-outlined text-[16px] text-accent-soft"
                aria-hidden="true"
              >
                location_on
              </span>
              <span>{t.topBar.location}</span>
            </span>
            <a
              href="tel:+213770509880"
              className="inline-flex items-center gap-1.5 font-body text-body-sm text-on-primary hover:text-accent-soft transition-colors duration-150"
            >
              <span
                className="material-symbols-outlined text-[16px] text-accent-soft"
                aria-hidden="true"
              >
                call
              </span>
              <span dir="ltr" className="tabular-nums">
                +213 770 50 98 80
              </span>
            </a>
          </div>

          <div className="flex items-center">
            {/* Language Switcher */}
            <div
              role="group"
              aria-label={t.topBar.langSwitchLabel}
              className="inline-flex items-center rounded border border-secondary bg-secondary/40 p-0.5"
            >
              <button
                type="button"
                onClick={() => onChangeLang('fr')}
                aria-pressed={lang === 'fr'}
                className={`px-2.5 py-0.5 rounded-sm font-label text-label-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                  lang === 'fr'
                    ? 'bg-accent text-on-accent'
                    : 'text-primary-container hover:text-on-primary'
                }`}
              >
                FR
              </button>
              <button
                type="button"
                onClick={() => onChangeLang('ar')}
                aria-pressed={lang === 'ar'}
                className={`px-2.5 py-0.5 rounded-sm font-label text-label-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                  lang === 'ar'
                    ? 'bg-accent text-on-accent'
                    : 'text-primary-container hover:text-on-primary'
                }`}
              >
                العربية
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Sticky Corporate Header */}
      <header className="bg-surface border-b border-outline-variant sticky top-0 z-40">
        <div className="max-w-[1280px] mx-auto px-page-margin lg:px-12 h-20 flex items-center justify-between gap-gutter-md">
          <button
            type="button"
            onClick={() => handleNavClick({ page: 'accueil' })}
            className="flex items-center gap-gutter-sm shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded cursor-pointer"
            aria-label={t.nav.home}
          >
            <ImageWithFallback
              src={MEDIA_ASSETS.logo}
              alt={t.nav.brandAlt}
              className="h-14 w-auto object-contain"
              variant="logo"
            />
          </button>

          <nav aria-label="Navigation principale" className="hidden xl:flex items-center gap-gutter-lg">
            <button
              type="button"
              onClick={() => handleNavClick({ page: 'accueil' })}
              className={`${desktopLinkClass(isAccueilActive)} cursor-pointer`}
            >
              {t.nav.home}
            </button>
            <button
              type="button"
              onClick={() => handleNavClick({ page: 'accueil', anchor: 'apropos' })}
              className={`${desktopLinkClass(isAproposActive)} cursor-pointer`}
            >
              {t.nav.about}
            </button>
            <button
              type="button"
              onClick={() => handleNavClick({ page: 'formations' })}
              className={`${desktopLinkClass(isFormationsActive)} cursor-pointer`}
            >
              {t.nav.programs}
            </button>
            <button
              type="button"
              onClick={() => handleNavClick({ page: 'entreprise' })}
              className={`${desktopLinkClass(isEntrepriseActive)} cursor-pointer`}
            >
              {t.nav.corporate}
            </button>
            <button
              type="button"
              onClick={() => handleNavClick({ page: 'actualites' })}
              className={`${desktopLinkClass(isActualitesActive)} cursor-pointer`}
            >
              {t.nav.news}
            </button>
            <button
              type="button"
              onClick={() => handleNavClick({ page: 'admission' })}
              className={`${desktopLinkClass(isAdmissionActive)} cursor-pointer`}
            >
              {t.nav.admission}
            </button>
            <button
              type="button"
              onClick={scrollToContact}
              className={`${desktopLinkClass(false)} cursor-pointer`}
            >
              {t.nav.contact}
            </button>
          </nav>

          <div className="flex items-center gap-gutter-sm shrink-0">
            <button
              type="button"
              onClick={() => handleNavClick({ page: 'admission' })}
              className="hidden sm:inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-2.5 rounded bg-accent text-on-accent hover:bg-accent-soft focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span className="font-label text-label-lg">{t.nav.preregister}</span>
            </button>
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label={t.nav.openMenu}
              aria-expanded={mobileMenuOpen}
              className="xl:hidden inline-flex items-center justify-center w-10 h-10 rounded border border-outline-variant bg-surface text-primary hover:bg-surface-container-low cursor-pointer"
            >
              <span className="material-symbols-outlined text-[24px]" aria-hidden="true">
                {mobileMenuOpen ? 'close' : 'menu'}
              </span>
            </button>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <div className="xl:hidden border-t border-outline-variant bg-surface px-page-margin py-gutter-md">
            <nav aria-label="Navigation mobile" className="flex flex-col gap-gutter-sm">
              <button
                type="button"
                onClick={() => handleNavClick({ page: 'accueil' })}
                className={mobileLinkClass(isAccueilActive)}
              >
                {t.nav.home}
              </button>
              <button
                type="button"
                onClick={() => handleNavClick({ page: 'accueil', anchor: 'apropos' })}
                className={mobileLinkClass(isAproposActive)}
              >
                {t.nav.about}
              </button>
              <button
                type="button"
                onClick={() => handleNavClick({ page: 'formations' })}
                className={mobileLinkClass(isFormationsActive)}
              >
                {t.nav.programs}
              </button>
              <button
                type="button"
                onClick={() => handleNavClick({ page: 'entreprise' })}
                className={mobileLinkClass(isEntrepriseActive)}
              >
                {t.nav.corporate}
              </button>
              <button
                type="button"
                onClick={() => handleNavClick({ page: 'actualites' })}
                className={mobileLinkClass(isActualitesActive)}
              >
                {t.nav.news}
              </button>
              <button
                type="button"
                onClick={() => handleNavClick({ page: 'admission' })}
                className={mobileLinkClass(isAdmissionActive)}
              >
                {t.nav.admission}
              </button>
              <button
                type="button"
                onClick={scrollToContact}
                className={mobileLinkClass(false)}
              >
                {t.nav.contact}
              </button>
              <button
                type="button"
                onClick={() => handleNavClick({ page: 'admission' })}
                className="mt-2 inline-flex items-center justify-center px-gutter-lg py-3 rounded bg-accent text-on-accent font-label text-label-lg"
              >
                {t.nav.preregister}
              </button>
            </nav>
          </div>
        )}
      </header>

      {/* Main Content */}
      <main className="flex-1">{children}</main>

      {/* Shared Institutional Footer */}
      <footer
        id="contact"
        className="bg-primary text-on-primary border-t border-secondary pt-section-sm pb-gutter-xl"
      >
        <div className="max-w-[1280px] mx-auto px-page-margin lg:px-12">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-gutter-xl pb-10 border-b border-secondary">
            <div className="flex flex-col gap-gutter-md">
              <div className="bg-surface p-2 rounded inline-block w-fit">
                <ImageWithFallback
                  src={MEDIA_ASSETS.logo}
                  alt={t.nav.brandAlt}
                  className="h-14 w-auto object-contain"
                  variant="logo"
                />
              </div>
              <p className="font-body text-body-sm text-primary-container">
                {t.footer.description}
              </p>
              <p className="font-body text-body-sm text-accent-soft">{t.footer.motto}</p>
            </div>

            <div className="flex flex-col gap-gutter-sm items-start">
              <h3 className="font-title text-title-md text-on-primary mb-1">
                {t.footer.navTitle}
              </h3>
              <button
                type="button"
                onClick={() => handleNavClick({ page: 'accueil' })}
                className="font-body text-body-sm text-primary-container hover:text-accent-soft cursor-pointer text-start"
              >
                {t.nav.home}
              </button>
              <button
                type="button"
                onClick={() => handleNavClick({ page: 'formations' })}
                className="font-body text-body-sm text-primary-container hover:text-accent-soft cursor-pointer text-start"
              >
                {t.nav.programs}
              </button>
              <button
                type="button"
                onClick={() => handleNavClick({ page: 'admission' })}
                className="font-body text-body-sm text-primary-container hover:text-accent-soft cursor-pointer text-start"
              >
                {t.footer.admissionLink}
              </button>
              <a
                href="https://www.takwin.dz/"
                target="_blank"
                rel="noopener noreferrer"
                className="font-body text-body-sm text-primary-container hover:text-accent-soft"
              >
                {t.footer.takwinLink}
              </a>
            </div>

            <div className="flex flex-col gap-gutter-sm">
              <h3 className="font-title text-title-md text-on-primary mb-1">
                {t.footer.contactTitle}
              </h3>
              <p className="font-body text-body-sm text-primary-container">
                {t.footer.address}
              </p>
              <a
                href="tel:+213770509880"
                dir="ltr"
                className="font-body text-body-sm text-accent-soft hover:underline tabular-nums w-fit"
              >
                +213 770 50 98 80
              </a>
              <a
                href="tel:+21325233901"
                dir="ltr"
                className="font-body text-body-sm text-primary-container hover:text-accent-soft tabular-nums w-fit"
              >
                +213 25 23 39 01
              </a>
              <a
                href="tel:+21325414756"
                dir="ltr"
                className="font-body text-body-sm text-primary-container hover:text-accent-soft tabular-nums w-fit"
              >
                +213 25 41 47 56
              </a>
            </div>

            <div className="flex flex-col gap-gutter-sm">
              <h3 className="font-title text-title-md text-on-primary mb-1">
                {t.footer.socialTitle}
              </h3>
              <a
                href="https://wa.me/213770509880"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 font-label text-label-lg px-4 py-2.5 rounded bg-accent text-on-accent hover:bg-accent-soft w-fit transition-colors duration-150"
              >
                <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                  chat
                </span>
                <span>{t.footer.whatsapp}</span>
              </a>
              <div className="flex items-center gap-gutter-md pt-2">
                <a
                  href="https://www.facebook.com/affakschool.Blida/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-body text-body-sm text-primary-container hover:text-accent-soft underline"
                >
                  {t.footer.facebook}
                </a>
                <a
                  href="https://www.instagram.com/affak_school/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-body text-body-sm text-primary-container hover:text-accent-soft underline"
                >
                  {t.footer.instagram}
                </a>
              </div>
            </div>
          </div>

          <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-gutter-md">
            <p className="font-body text-body-sm text-primary-container">
              {t.footer.copyright}
            </p>
            <p className="font-body text-body-sm text-primary-container">
              {t.footer.disclaimer}
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
