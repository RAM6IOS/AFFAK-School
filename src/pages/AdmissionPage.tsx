import { useEffect, useState, type FormEvent } from 'react';
import { TRAINING_PROGRAMS } from '../data/programs';
import { UI_COPY, type Language } from '../data/i18n';

interface AdmissionPageProps {
  lang: Language;
  preselectedProgramId?: string;
}

interface FormValues {
  nom: string;
  prenom: string;
  telephone: string;
  email: string;
  naissance: string;
  formation: string;
  niveau: string;
  message: string;
  consent: boolean;
}

type FormErrors = Partial<Record<keyof FormValues, boolean>>;

const INITIAL_VALUES: FormValues = {
  nom: '',
  prenom: '',
  telephone: '',
  email: '',
  naissance: '',
  formation: '',
  niveau: '',
  message: '',
  consent: false,
};

export function AdmissionPage({ lang, preselectedProgramId }: AdmissionPageProps) {
  const t = UI_COPY[lang].admission;
  const [values, setValues] = useState<FormValues>({
    ...INITIAL_VALUES,
    formation: preselectedProgramId || '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (preselectedProgramId) {
      setValues((prev) => ({ ...prev, formation: preselectedProgramId }));
    }
  }, [preselectedProgramId]);

  const handleChange = <K extends keyof FormValues>(field: K, value: FormValues[K]) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: false }));
    }
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const nextErrors: FormErrors = {
      nom: values.nom.trim().length === 0,
      prenom: values.prenom.trim().length === 0,
      telephone: values.telephone.trim().length < 8,
      email: !(
        values.email.indexOf('@') > 0 &&
        values.email.indexOf('.', values.email.indexOf('@')) > values.email.indexOf('@') + 1
      ),
      naissance: values.naissance.trim().length === 0,
      formation: values.formation.trim().length === 0,
      consent: !values.consent,
    };

    const hasErrors = Object.values(nextErrors).some(Boolean);
    setErrors(nextErrors);

    if (!hasErrors) {
      setSubmitted(true);
      setValues(INITIAL_VALUES);
    } else {
      setSubmitted(false);
    }
  };

  const inputClass = (hasError?: boolean) =>
    `w-full rounded border bg-surface px-3.5 py-2.5 font-body text-body-md text-on-surface focus:border-primary focus:ring-2 focus:ring-primary/20 focus:outline-none ${
      hasError ? 'border-error' : 'border-outline-variant'
    }`;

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

      {/* 4-Step Journey */}
      <section className="bg-surface-container-low border-b border-outline-variant py-10">
        <div className="max-w-[1280px] mx-auto px-page-margin lg:px-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-md">
          {t.steps.map((step) => (
            <div
              key={step.num}
              className="bg-surface border border-outline-variant rounded-md p-gutter-md flex items-start gap-gutter-sm"
            >
              <span className="font-mono text-mono-sm text-warning font-semibold shrink-0 tabular-nums">
                {step.num}
              </span>
              <p className="font-title text-title-md text-primary">{step.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Form & Takwin Info */}
      <section className="bg-surface py-section">
        <div className="max-w-[1280px] mx-auto px-page-margin lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
          {/* Registration Inquiry Form */}
          <div className="lg:col-span-7 bg-surface border border-outline-variant rounded-md p-gutter-lg lg:p-gutter-xl shadow-sm">
            <h2 className="font-headline text-headline-md text-primary mb-2">
              {t.formTitle}
            </h2>
            <p className="font-body text-body-sm text-on-surface-variant mb-6">
              {t.formDisclaimer}
            </p>

            <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-gutter-md">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
                <label className="flex flex-col gap-gutter-xs">
                  <span className="font-label text-label-lg text-primary">
                    {t.lastNameLabel}
                  </span>
                  <input
                    id="nom"
                    name="nom"
                    type="text"
                    required
                    value={values.nom}
                    onChange={(e) => handleChange('nom', e.target.value)}
                    placeholder={t.lastNamePlaceholder}
                    className={inputClass(errors.nom)}
                  />
                  {errors.nom && (
                    <span role="alert" className="font-body text-body-sm text-error">
                      {t.lastNameError}
                    </span>
                  )}
                </label>

                <label className="flex flex-col gap-gutter-xs">
                  <span className="font-label text-label-lg text-primary">
                    {t.firstNameLabel}
                  </span>
                  <input
                    id="prenom"
                    name="prenom"
                    type="text"
                    required
                    value={values.prenom}
                    onChange={(e) => handleChange('prenom', e.target.value)}
                    placeholder={t.firstNamePlaceholder}
                    className={inputClass(errors.prenom)}
                  />
                  {errors.prenom && (
                    <span role="alert" className="font-body text-body-sm text-error">
                      {t.firstNameError}
                    </span>
                  )}
                </label>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
                <label className="flex flex-col gap-gutter-xs">
                  <span className="font-label text-label-lg text-primary">
                    {t.phoneLabel}
                  </span>
                  <input
                    id="telephone"
                    name="telephone"
                    type="tel"
                    dir="ltr"
                    inputMode="tel"
                    required
                    value={values.telephone}
                    onChange={(e) => handleChange('telephone', e.target.value)}
                    placeholder={t.phonePlaceholder}
                    className={`${inputClass(errors.telephone)} text-start`}
                  />
                  {errors.telephone && (
                    <span role="alert" className="font-body text-body-sm text-error">
                      {t.phoneError}
                    </span>
                  )}
                </label>

                <label className="flex flex-col gap-gutter-xs">
                  <span className="font-label text-label-lg text-primary">
                    {t.emailLabel}
                  </span>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    dir="ltr"
                    required
                    value={values.email}
                    onChange={(e) => handleChange('email', e.target.value)}
                    placeholder={t.emailPlaceholder}
                    className={`${inputClass(errors.email)} text-start`}
                  />
                  {errors.email && (
                    <span role="alert" className="font-body text-body-sm text-error">
                      {t.emailError}
                    </span>
                  )}
                </label>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
                <label className="flex flex-col gap-gutter-xs">
                  <span className="font-label text-label-lg text-primary">
                    {t.birthDateLabel}
                  </span>
                  <input
                    id="naissance"
                    name="naissance"
                    type="date"
                    required
                    value={values.naissance}
                    onChange={(e) => handleChange('naissance', e.target.value)}
                    className={inputClass(errors.naissance)}
                  />
                  {errors.naissance && (
                    <span role="alert" className="font-body text-body-sm text-error">
                      {t.birthDateError}
                    </span>
                  )}
                </label>

                <label className="flex flex-col gap-gutter-xs">
                  <span className="font-label text-label-lg text-primary">
                    {t.programLabel}
                  </span>
                  <select
                    id="formation"
                    name="formation"
                    required
                    value={values.formation}
                    onChange={(e) => handleChange('formation', e.target.value)}
                    className={inputClass(errors.formation)}
                  >
                    <option value="">{t.programPlaceholder}</option>
                    {TRAINING_PROGRAMS.map((program) => (
                      <option key={program.id} value={program.id}>
                        {program.content[lang].title}
                      </option>
                    ))}
                  </select>
                  {errors.formation && (
                    <span role="alert" className="font-body text-body-sm text-error">
                      {t.programError}
                    </span>
                  )}
                </label>
              </div>

              <label className="flex flex-col gap-gutter-xs">
                <span className="font-label text-label-lg text-primary">
                  {t.levelLabel}
                </span>
                <input
                  id="niveau"
                  name="niveau"
                  type="text"
                  value={values.niveau}
                  onChange={(e) => handleChange('niveau', e.target.value)}
                  placeholder={t.levelPlaceholder}
                  className={inputClass(false)}
                />
              </label>

              <label className="flex flex-col gap-gutter-xs">
                <span className="font-label text-label-lg text-primary">
                  {t.messageLabel}
                </span>
                <textarea
                  id="message"
                  name="message"
                  rows={3}
                  value={values.message}
                  onChange={(e) => handleChange('message', e.target.value)}
                  placeholder={t.messagePlaceholder}
                  className={inputClass(false)}
                />
              </label>

              <div className="flex flex-col gap-gutter-xs">
                <label className="inline-flex items-start gap-gutter-sm cursor-pointer">
                  <input
                    id="consent"
                    type="checkbox"
                    checked={values.consent}
                    onChange={(e) => handleChange('consent', e.target.checked)}
                    className="mt-1 rounded border-outline-variant text-primary focus:ring-primary"
                  />
                  <span className="font-body text-body-sm text-on-surface-variant">
                    {t.consentText}
                  </span>
                </label>
                {errors.consent && (
                  <span role="alert" className="font-body text-body-sm text-error">
                    {t.consentError}
                  </span>
                )}
              </div>

              <div className="pt-2 flex flex-wrap items-center gap-gutter-md">
                <button
                  type="submit"
                  className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3 rounded bg-primary text-on-primary hover:bg-secondary font-label text-label-lg transition-colors duration-150 cursor-pointer"
                >
                  <span>{t.submitBtn}</span>
                </button>
              </div>

              {submitted && (
                <div
                  className="rounded-md bg-success-container border border-success p-gutter-md flex items-start gap-gutter-sm"
                  role="status"
                >
                  <span
                    className="material-symbols-outlined text-[20px] text-on-success-container shrink-0 mt-0.5"
                    aria-hidden="true"
                  >
                    check_circle
                  </span>
                  <div>
                    <p className="font-title text-title-md text-on-success-container">
                      {t.successTitle}
                    </p>
                    <p className="font-body text-body-sm text-on-success-container">
                      {t.successDesc}
                    </p>
                  </div>
                </div>
              )}
            </form>
          </div>

          {/* Takwin Official Platform & Direct Contact */}
          <aside className="lg:col-span-5 flex flex-col gap-gutter-lg">
            <div className="bg-primary text-on-primary rounded-md p-gutter-lg flex flex-col gap-gutter-md">
              <span className="font-label text-label-md text-accent-soft uppercase tracking-wider">
                {t.takwinEyebrow}
              </span>
              <h2 className="font-headline text-headline-sm text-on-primary">
                {t.takwinTitle}
              </h2>
              <p className="font-body text-body-md text-primary-container text-pretty">
                {t.takwinDesc}
              </p>
              <a
                href="https://www.takwin.dz/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-gutter-lg py-3 rounded bg-accent text-on-accent hover:bg-accent-soft font-label text-label-lg transition-colors duration-150 w-fit"
              >
                <span>{t.takwinCta}</span>
                <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                  open_in_new
                </span>
              </a>
            </div>

            <div className="bg-surface-container-low border border-outline-variant rounded-md p-gutter-lg flex flex-col gap-gutter-md">
              <h3 className="font-headline text-headline-sm text-primary">
                {t.directTitle}
              </h3>
              <p className="font-body text-body-sm text-on-surface-variant">
                {t.directAddress}
              </p>
              <div className="flex flex-col gap-2">
                <a
                  href="tel:+213770509880"
                  className="inline-flex items-center gap-2 font-label text-label-lg text-primary hover:underline w-fit"
                >
                  <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                    call
                  </span>
                  <span dir="ltr" className="tabular-nums">
                    +213 770 50 98 80
                  </span>
                </a>
                <a
                  href="https://wa.me/213770509880"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 font-label text-label-lg text-primary hover:underline w-fit"
                >
                  <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                    chat
                  </span>
                  <span>{t.whatsappCta}</span>
                </a>
              </div>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
