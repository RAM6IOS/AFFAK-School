import { useEffect, useState } from 'react';
import { Layout, type AppRoute } from './components/Layout';
import { AccueilPage } from './pages/AccueilPage';
import { FormationsPage } from './pages/FormationsPage';
import { DetailFormationPage } from './pages/DetailFormationPage';
import { AdmissionPage } from './pages/AdmissionPage';
import { EntreprisePage } from './pages/EntreprisePage';
import { ActualitesPage } from './pages/ActualitesPage';
import { TRAINING_PROGRAMS } from './data/programs';
import { UI_COPY, type Language } from './data/i18n';

const LANG_STORAGE_KEY = 'affak_school_lang';

function getInitialLanguage(): Language {
  try {
    const saved = window.localStorage.getItem(LANG_STORAGE_KEY);
    if (saved === 'ar' || saved === 'fr') {
      return saved;
    }
  } catch {
    // Ignore storage access issues
  }
  return 'fr';
}

function parseHashRoute(): AppRoute {
  const rawHash = window.location.hash.replace(/^#/, '');
  if (!rawHash || rawHash === '/') {
    return { page: 'accueil' };
  }
  if (rawHash === 'apropos') {
    return { page: 'accueil', anchor: 'apropos' };
  }
  if (rawHash === '/formations') {
    return { page: 'formations' };
  }
  if (rawHash.startsWith('/formations/')) {
    const slugOrId = rawHash.replace('/formations/', '');
    const matched = TRAINING_PROGRAMS.find(
      (p) => p.id === slugOrId || p.slug === slugOrId
    );
    return { page: 'detail', programId: matched ? matched.id : 'tourisme' };
  }
  if (rawHash.startsWith('/admission')) {
    const queryIndex = rawHash.indexOf('?formation=');
    const preselected =
      queryIndex !== -1 ? rawHash.slice(queryIndex + '?formation='.length) : undefined;
    return { page: 'admission', preselectedProgramId: preselected };
  }
  if (rawHash === '/entreprise') {
    return { page: 'entreprise' };
  }
  if (rawHash === '/actualites') {
    return { page: 'actualites' };
  }
  return { page: 'accueil' };
}

function routeToHash(route: AppRoute): string {
  switch (route.page) {
    case 'accueil':
      return route.anchor === 'apropos' ? '#apropos' : '#/';
    case 'formations':
      return '#/formations';
    case 'detail':
      return `#/formations/${route.programId}`;
    case 'admission':
      return route.preselectedProgramId
        ? `#/admission?formation=${route.preselectedProgramId}`
        : '#/admission';
    case 'entreprise':
      return '#/entreprise';
    case 'actualites':
      return '#/actualites';
  }
}

export default function App() {
  const [route, setRoute] = useState<AppRoute>(() => parseHashRoute());
  const [lang, setLang] = useState<Language>(() => getInitialLanguage());

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    document.title = UI_COPY[lang].metaTitle;
    try {
      window.localStorage.setItem(LANG_STORAGE_KEY, lang);
    } catch {
      // Ignore storage write issues
    }
  }, [lang]);

  useEffect(() => {
    const handleHashChange = () => {
      setRoute(parseHashRoute());
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  useEffect(() => {
    if (route.page === 'accueil' && route.anchor === 'apropos') {
      const target = document.getElementById('apropos');
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
        return;
      }
    }
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [route]);

  const navigate = (nextRoute: AppRoute) => {
    const nextHash = routeToHash(nextRoute);
    if (window.location.hash !== nextHash) {
      window.location.hash = nextHash;
    }
    setRoute(nextRoute);
  };

  return (
    <Layout route={route} lang={lang} onChangeLang={setLang} onNavigate={navigate}>
      {route.page === 'accueil' && <AccueilPage lang={lang} onNavigate={navigate} />}
      {route.page === 'formations' && <FormationsPage lang={lang} onNavigate={navigate} />}
      {route.page === 'detail' && (
        <DetailFormationPage
          programId={route.programId}
          lang={lang}
          onNavigate={navigate}
        />
      )}
      {route.page === 'admission' && (
        <AdmissionPage
          lang={lang}
          preselectedProgramId={route.preselectedProgramId}
        />
      )}
      {route.page === 'entreprise' && <EntreprisePage lang={lang} onNavigate={navigate} />}
      {route.page === 'actualites' && <ActualitesPage lang={lang} onNavigate={navigate} />}
    </Layout>
  );
}
