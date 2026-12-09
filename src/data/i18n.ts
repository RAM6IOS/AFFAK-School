export type Language = 'fr' | 'ar';

export const UI_COPY: Record<
  Language,
  {
    metaTitle: string;
    topBar: {
      location: string;
      langSwitchLabel: string;
    };
    nav: {
      home: string;
      about: string;
      programs: string;
      corporate: string;
      news: string;
      admission: string;
      contact: string;
      preregister: string;
      openMenu: string;
      brandAlt: string;
    };
    footer: {
      description: string;
      motto: string;
      navTitle: string;
      admissionLink: string;
      takwinLink: string;
      contactTitle: string;
      address: string;
      socialTitle: string;
      whatsapp: string;
      facebook: string;
      instagram: string;
      copyright: string;
      disclaimer: string;
    };
    accueil: {
      heroAlt: string;
      heroFallback: string;
      heroEyebrow: string;
      heroTitle: string;
      heroSubtitle: string;
      heroPrimaryCta: string;
      heroSecondaryCta: string;
      aboutEyebrow: string;
      aboutTitle: string;
      aboutDesc: string;
      aboutQuote: string;
      pillars: { num: string; title: string; description: string }[];
      programsEyebrow: string;
      programsTitle: string;
      viewCatalog: string;
      infoBanner: string;
      statusShort: string;
      discoverProgram: string;
      whyEyebrow: string;
      whyTitle: string;
      campusAlt: string;
      campusFallback: string;
      whyCards: { icon: string; title: string; description: string }[];
      processEyebrow: string;
      processTitle: string;
      steps: { num: string; title: string; description: string }[];
      finalCtaTitle: string;
      finalCtaDesc: string;
      finalCtaPrimary: string;
      finalCtaSecondary: string;
    };
    formations: {
      eyebrow: string;
      title: string;
      subtitle: string;
      allFilter: string;
      searchLabel: string;
      searchPlaceholder: string;
      statusBadge: string;
      discoverProgram: string;
      emptyTitle: string;
      emptyDesc: string;
      resetFilters: string;
    };
    detail: {
      statusBadge: string;
      requestPreregistration: string;
      takwinPlatform: string;
      objectivesTitle: string;
      skillsTitle: string;
      pedagogicalTitle: string;
      faqTitle: string;
      otherDomainsTitle: string;
      keyInfoTitle: string;
      durationLabel: string;
      admissionLabel: string;
      diplomaLabel: string;
      locationLabel: string;
      sendRequest: string;
    };
    admission: {
      eyebrow: string;
      title: string;
      subtitle: string;
      steps: { num: string; text: string }[];
      formTitle: string;
      formDisclaimer: string;
      lastNameLabel: string;
      lastNamePlaceholder: string;
      lastNameError: string;
      firstNameLabel: string;
      firstNamePlaceholder: string;
      firstNameError: string;
      phoneLabel: string;
      phonePlaceholder: string;
      phoneError: string;
      emailLabel: string;
      emailPlaceholder: string;
      emailError: string;
      birthDateLabel: string;
      birthDateError: string;
      programLabel: string;
      programPlaceholder: string;
      programError: string;
      levelLabel: string;
      levelPlaceholder: string;
      messageLabel: string;
      messagePlaceholder: string;
      consentText: string;
      consentError: string;
      submitBtn: string;
      successTitle: string;
      successDesc: string;
      takwinEyebrow: string;
      takwinTitle: string;
      takwinDesc: string;
      takwinCta: string;
      directTitle: string;
      directAddress: string;
      whatsappCta: string;
    };
    entreprise: {
      eyebrow: string;
      title: string;
      subtitle: string;
      axesTitle: string;
      requestCta: string;
      catalogCta: string;
      imageAlt: string;
      imageFallback: string;
    };
    actualites: {
      eyebrow: string;
      title: string;
      subtitle: string;
      detailsCta: string;
    };
  }
> = {
  fr: {
    metaTitle: 'AFFAK School — Formation Professionnelle à Blida',
    topBar: {
      location: 'Blida 09000, Algérie',
      langSwitchLabel: 'Changer de langue',
    },
    nav: {
      home: 'Accueil',
      about: 'À propos',
      programs: 'Nos formations',
      corporate: 'Formation en entreprise',
      news: 'Actualités',
      admission: 'Admission',
      contact: 'Contact',
      preregister: 'Préinscription',
      openMenu: 'Ouvrir le menu de navigation',
      brandAlt: 'AFFAK School — آفاق سكول',
    },
    footer: {
      description: 'Établissement privé de formation professionnelle à Blida.',
      motto: 'نكون الكفاءات ... ونبني المستقبل',
      navTitle: 'Navigation',
      admissionLink: 'Admission & Préinscription',
      takwinLink: 'Plateforme Takwin',
      contactTitle: 'Coordonnées',
      address:
        'Avenue Mustapha Benboulaid, Cité Chahid Mustapha Tchaker, N°06 Bis, Blida 09000, Algérie.',
      socialTitle: 'Réseaux & Contact direct',
      whatsapp: 'WhatsApp',
      facebook: 'Facebook',
      instagram: 'Instagram',
      copyright: '© 2026 AFFAK School — آفاق سكول.',
      disclaimer: "Informations sous réserve de confirmation par l'établissement.",
    },
    accueil: {
      heroAlt: 'Apprenants en formation professionnelle à AFFAK School',
      heroFallback: 'AFFAK School · Blida',
      heroEyebrow: 'AFFAK SCHOOL · FORMATION PROFESSIONNELLE',
      heroTitle: 'Développez vos compétences. Construisez votre avenir.',
      heroSubtitle:
        "Découvrez nos formations professionnelles et développez les compétences nécessaires pour construire votre avenir dans différents secteurs d'activité.",
      heroPrimaryCta: 'Découvrir nos formations',
      heroSecondaryCta: 'Préinscription',
      aboutEyebrow: 'BIENVENUE À AFFAK SCHOOL',
      aboutTitle: 'Votre avenir professionnel commence avec les bonnes compétences.',
      aboutDesc:
        "AFFAK School est un établissement de formation professionnelle situé à Blida, proposant des parcours de formation dans différents domaines afin d'accompagner les apprenants dans leur développement professionnel.",
      aboutQuote:
        "« نكون الكفاءات ... ونبني المستقبل — Formons les compétences, construisons l'avenir. »",
      pillars: [
        {
          num: '01',
          title: 'Formation professionnelle',
          description: 'Des parcours orientés vers le développement des compétences.',
        },
        {
          num: '02',
          title: 'Apprentissage pratique',
          description:
            'Une approche associant connaissances théoriques et pratique professionnelle.',
        },
        {
          num: '03',
          title: 'Diversité des spécialités',
          description: "Des formations couvrant plusieurs secteurs d'activité.",
        },
      ],
      programsEyebrow: 'NOS FORMATIONS',
      programsTitle: 'Explorez nos domaines de formation.',
      viewCatalog: 'Voir tout le catalogue',
      infoBanner:
        "Ces domaines correspondent aux annonces publiées par l'établissement pour 2026. Les disponibilités actuelles, conditions d'admission, durées et informations de certification doivent être confirmées directement auprès d'AFFAK School.",
      statusShort: 'À confirmer',
      discoverProgram: 'Découvrir la formation',
      whyEyebrow: 'POURQUOI AFFAK SCHOOL ?',
      whyTitle: 'Un environnement pour développer votre potentiel.',
      campusAlt: 'Salles de formation et environnement pédagogique AFFAK School à Blida',
      campusFallback: 'Campus AFFAK School · Blida',
      whyCards: [
        {
          icon: 'category',
          title: 'Diversité des formations',
          description: "Des spécialités adaptées à plusieurs secteurs d'activité.",
        },
        {
          icon: 'construction',
          title: 'Apprentissage orienté vers la pratique',
          description: 'Mise en situation professionnelle et ateliers encadrés.',
        },
        {
          icon: 'trending_up',
          title: 'Développement des compétences professionnelles',
          description: 'Acquisition de savoir-faire opérationnels et méthodologiques.',
        },
        {
          icon: 'support_agent',
          title: 'Accompagnement des apprenants',
          description: 'Orientation et suivi tout au long du parcours de formation.',
        },
      ],
      processEyebrow: "PARCOURS D'ADMISSION",
      processTitle: 'Votre parcours de formation en quelques étapes.',
      steps: [
        {
          num: '01',
          title: 'Choisir sa spécialité',
          description: 'Explorez nos domaines de formation selon votre projet professionnel.',
        },
        {
          num: '02',
          title: "Se renseigner sur les conditions d'admission",
          description:
            "Vérifiez les prérequis et les pièces nécessaires auprès de l'établissement.",
        },
        {
          num: '03',
          title: "Effectuer sa demande d'inscription",
          description:
            'Déposez votre demande de renseignement ou passez par la plateforme Takwin.',
        },
        {
          num: '04',
          title: 'Découvrir son parcours de formation',
          description: 'Intégrez votre groupe et démarrez votre apprentissage pratique.',
        },
      ],
      finalCtaTitle: 'Prêt(e) à construire votre avenir ?',
      finalCtaDesc:
        'Découvrez les possibilités de formation proposées par AFFAK School et renseignez-vous auprès de notre équipe.',
      finalCtaPrimary: 'Découvrir les formations',
      finalCtaSecondary: 'Nous contacter',
    },
    formations: {
      eyebrow: 'CATALOGUE DES FORMATIONS · AFFAK SCHOOL',
      title: 'Des formations pour construire votre avenir professionnel.',
      subtitle:
        "Consultez les domaines de formation présentés par l'établissement. Les disponibilités d'inscription, durées et conditions d'admission sont confirmées par AFFAK School avant chaque session.",
      allFilter: 'Tous les domaines',
      searchLabel: 'Rechercher une formation',
      searchPlaceholder: 'Rechercher un domaine...',
      statusBadge: 'Disponibilité à confirmer',
      discoverProgram: 'Découvrir la formation',
      emptyTitle: 'Aucune formation ne correspond à votre recherche.',
      emptyDesc: 'Essayez un autre mot-clé ou réinitialisez les filtres ci-dessus.',
      resetFilters: 'Réinitialiser les filtres',
    },
    detail: {
      statusBadge: 'Disponibilité à confirmer',
      requestPreregistration: 'Demander une préinscription',
      takwinPlatform: 'Plateforme Takwin',
      objectivesTitle: 'Objectifs de la formation',
      skillsTitle: 'Compétences développées',
      pedagogicalTitle: 'Contenu pédagogique & approche pratique',
      faqTitle: 'Questions fréquentes',
      otherDomainsTitle: 'AUTRES DOMAINES DE FORMATION',
      keyInfoTitle: 'Informations clés',
      durationLabel: 'Durée de la formation',
      admissionLabel: "Conditions d'admission",
      diplomaLabel: 'Diplôme / Attestation',
      locationLabel: 'Lieu de formation',
      sendRequest: 'Envoyer une demande',
    },
    admission: {
      eyebrow: 'ADMISSION & PRÉINSCRIPTION',
      title: 'Faites le premier pas vers votre avenir professionnel.',
      subtitle:
        "Découvrez les étapes d'admission et adressez une demande d'information à l'équipe d'AFFAK School à Blida.",
      steps: [
        { num: '01', text: 'Choisir une formation' },
        { num: '02', text: "Consulter les informations d'admission" },
        { num: '03', text: "Vérifier les modalités d'inscription" },
        { num: '04', text: "Envoyer une demande ou contacter l'établissement" },
      ],
      formTitle: 'Formulaire de demande de renseignement',
      formDisclaimer:
        "Ce formulaire est une démonstration de prise de contact : il ne remplace pas la procédure officielle d'inscription et les données saisies ne sont pas enregistrées sans serveur connecté.",
      lastNameLabel: 'Nom *',
      lastNamePlaceholder: 'Votre nom',
      lastNameError: 'Veuillez saisir votre nom.',
      firstNameLabel: 'Prénom *',
      firstNamePlaceholder: 'Votre prénom',
      firstNameError: 'Veuillez saisir votre prénom.',
      phoneLabel: 'Numéro de téléphone *',
      phonePlaceholder: '+213 7XX XX XX XX',
      phoneError: 'Veuillez indiquer un numéro de téléphone valide.',
      emailLabel: 'Adresse e-mail *',
      emailPlaceholder: 'exemple@domaine.dz',
      emailError: 'Veuillez saisir une adresse e-mail valide.',
      birthDateLabel: 'Date de naissance *',
      birthDateError: 'Veuillez renseigner votre date de naissance.',
      programLabel: 'Formation souhaitée *',
      programPlaceholder: 'Sélectionnez un domaine',
      programError: 'Veuillez choisir une formation.',
      levelLabel: "Niveau d'études",
      levelPlaceholder: 'Ex. : Terminale, Licence, Bac+2...',
      messageLabel: 'Message',
      messagePlaceholder:
        'Précisez vos questions concernant les horaires, prérequis ou modalités...',
      consentText:
        "J'accepte que les informations saisies soient utilisées dans le cadre de cette démonstration de demande d'information auprès d'AFFAK School. *",
      consentError: 'Veuillez cocher la case de consentement pour continuer.',
      submitBtn: 'Envoyer ma demande',
      successTitle: 'Demande validée (démonstration)',
      successDesc:
        'Votre formulaire a bien été vérifié. Pour une inscription officielle, veuillez consulter la plateforme Takwin ou contacter directement AFFAK School par téléphone.',
      takwinEyebrow: 'INSCRIPTION OFFICIELLE',
      takwinTitle: 'Plateforme officielle Takwin',
      takwinDesc:
        "Les annonces publiées par l'établissement mentionnent l'inscription via la plateforme officielle Takwin. Ce formulaire de renseignement ne remplace pas la démarche sur Takwin.",
      takwinCta: 'Accéder à la plateforme Takwin',
      directTitle: "Contacter directement l'établissement",
      directAddress:
        'Avenue Mustapha Benboulaid, Cité Chahid Mustapha Tchaker, N°06 Bis, Blida 09000, Algérie.',
      whatsappCta: 'Écrire sur WhatsApp',
    },
    entreprise: {
      eyebrow: 'FORMATION EN ENTREPRISE · AFFAK SCHOOL',
      title: 'Accompagnement des organisations et perfectionnement des équipes.',
      subtitle:
        "AFFAK School propose aux entreprises de Blida et des environs des parcours ciblés autour de la gestion, des ressources humaines et des métiers de l'accueil. Les modalités sur mesure sont définies sur demande avec la direction.",
      axesTitle: "Axes d'intervention principaux",
      requestCta: 'Solliciter un renseignement',
      catalogCta: 'Voir les domaines de formation',
      imageAlt: 'Salles de formation AFFAK School pour les groupes et entreprises',
      imageFallback: 'Campus AFFAK School · Blida',
    },
    actualites: {
      eyebrow: 'ACTUALITÉS & ANNONCES · AFFAK SCHOOL',
      title: 'Informations institutionnelles et suivi des sessions.',
      subtitle:
        "Retrouvez les communications générales de l'établissement concernant les domaines de formation, la plateforme Takwin et l'accueil des apprenants à Blida.",
      detailsCta: 'Demander des précisions',
    },
  },
  ar: {
    metaTitle: 'آفاق سكول — التكوين المهني بالبليدة',
    topBar: {
      location: 'البليدة 09000، الجزائر',
      langSwitchLabel: 'تغيير اللغة',
    },
    nav: {
      home: 'الرئيسية',
      about: 'من نحن',
      programs: 'تكويناتنا',
      corporate: 'التكوين في المؤسسات',
      news: 'الأخبار',
      admission: 'القبول والتسجيل',
      contact: 'اتصل بنا',
      preregister: 'التسجيل الأولي',
      openMenu: 'فتح قائمة التنقل',
      brandAlt: 'آفاق سكول — AFFAK School',
    },
    footer: {
      description: 'مؤسسة خاصة للتكوين المهني بولاية البليدة.',
      motto: 'نكون الكفاءات ... ونبني المستقبل',
      navTitle: 'روابط الموقع',
      admissionLink: 'القبول والتسجيل الأولي',
      takwinLink: 'منصة تكوين (Takwin)',
      contactTitle: 'معلومات الاتصال',
      address:
        'شارع مصطفى بن بولعيد، حي الشهيد مصطفى شاكر، رقم 06 مكرر، البليدة 09000، الجزائر.',
      socialTitle: 'التواصل المباشر والشبكات',
      whatsapp: 'واتساب',
      facebook: 'فيسبوك',
      instagram: 'إنستغرام',
      copyright: '© 2026 آفاق سكول — AFFAK School.',
      disclaimer: 'المعلومات خاضعة للتأكيد المباشر من طرف المؤسسة.',
    },
    accueil: {
      heroAlt: 'متدربون في التكوين المهني بمؤسسة آفاق سكول',
      heroFallback: 'آفاق سكول · البليدة',
      heroEyebrow: 'آفاق سكول · التكوين المهني',
      heroTitle: 'طوّر مهاراتك. وابنِ مستقبلك.',
      heroSubtitle:
        'اكتشف مساراتنا في التكوين المهني وطوّر المهارات اللازمة لبناء مستقبلك المهني في مختلف قطاعات النشاط.',
      heroPrimaryCta: 'اكتشف تكويناتنا',
      heroSecondaryCta: 'التسجيل الأولي',
      aboutEyebrow: 'مرحباً بكم في آفاق سكول',
      aboutTitle: 'مستقبلك المهني يبدأ باكتساب المهارات المناسبة.',
      aboutDesc:
        'آفاق سكول مؤسسة للتكوين المهني تقع بولاية البليدة، وتقترح مسارات تكوينية في عدة مجالات لمرافقة المتكونين في تطوير كفاءاتهم المهنية.',
      aboutQuote: '« نكون الكفاءات ... ونبني المستقبل »',
      pillars: [
        {
          num: '01',
          title: 'التكوين المهني',
          description: 'مسارات تكوينية موجهة لتطوير الكفاءات والمهارات العملية.',
        },
        {
          num: '02',
          title: 'التعلم التطبيقي',
          description: 'منهجية تجمع بين المعارف النظرية والتطبيق المهني الميداني.',
        },
        {
          num: '03',
          title: 'تنوع التخصصات',
          description: 'برامج تكوينية تغطي عدة قطاعات ومجالات مهنية.',
        },
      ],
      programsEyebrow: 'تكويناتنا',
      programsTitle: 'استكشف مجالات التكوين لدينا.',
      viewCatalog: 'عرض كل البرامج',
      infoBanner:
        'تتوافق هذه المجالات مع الإعلانات المنشورة من طرف المؤسسة لسنة 2026. يجب تأكيد التوفر الحالي، شروط القبول، المدد الزمنية ومعلومات الشهادة مباشرة لدى إدارة آفاق سكول.',
      statusShort: 'قيد التأكيد',
      discoverProgram: 'اكتشف التكوين',
      whyEyebrow: 'لماذا آفاق سكول؟',
      whyTitle: 'بيئة تعليمية لتطوير قدراتك المهنية.',
      campusAlt: 'قاعات التكوين والبيئة البيداغوجية في آفاق سكول بالبليدة',
      campusFallback: 'مقر آفاق سكول · البليدة',
      whyCards: [
        {
          icon: 'category',
          title: 'تنوع البرامج التكوينية',
          description: 'تخصصات متلائمة مع عدة قطاعات اقتصادية وخدماتية.',
        },
        {
          icon: 'construction',
          title: 'تعلم موجه نحو التطبيق',
          description: 'وضعيات مهنية محاكية للواقع وورشات تطبيقية مؤطرة.',
        },
        {
          icon: 'trending_up',
          title: 'تطوير المهارات المهنية',
          description: 'اكتساب خبرات عملية ومنهجية قابلة للتطبيق المباشر.',
        },
        {
          icon: 'support_agent',
          title: 'مرافقة المتكونين',
          description: 'توجيه ومتابعة مستمرة طوال المسار التكويني.',
        },
      ],
      processEyebrow: 'مسار القبول',
      processTitle: 'مسارك التكويني في خطوات واضحة.',
      steps: [
        {
          num: '01',
          title: 'اختيار التخصص',
          description: 'تصفح مجالات التكوين لدينا وفق مشروعك المهني.',
        },
        {
          num: '02',
          title: 'الاستعلام عن شروط القبول',
          description: 'تحقق من المتطلبات والملف الإداري اللازم لدى المؤسسة.',
        },
        {
          num: '03',
          title: 'تقديم طلب التسجيل',
          description: 'أرسل طلب استعلام أو سجل عبر منصة تكوين الرسمية.',
        },
        {
          num: '04',
          title: 'بدء المسار التكويني',
          description: 'التحق بفوجك وابدأ التدريب والتطبيق العملي.',
        },
      ],
      finalCtaTitle: 'هل أنت مستعد(ة) لبناء مستقبلك؟',
      finalCtaDesc:
        'اكتشف فرص التكوين التي تقترحها آفاق سكول وتواصل مع فريقنا للحصول على كافة التوضيحات.',
      finalCtaPrimary: 'اكتشف التكوينات',
      finalCtaSecondary: 'اتصل بنا',
    },
    formations: {
      eyebrow: 'دليل التكوينات · آفاق سكول',
      title: 'تكوينات لبناء مستقبلك المهني.',
      subtitle:
        'اطلع على مجالات التكوين المقدمة من طرف المؤسسة. يتم تأكيد التوفر، المدة وشروط الالتحاق من قبل إدارة آفاق سكول قبل كل دورة.',
      allFilter: 'جميع المجالات',
      searchLabel: 'البحث عن تكوين',
      searchPlaceholder: 'ابحث عن مجال...',
      statusBadge: 'التوفر قيد التأكيد',
      discoverProgram: 'اكتشف التكوين',
      emptyTitle: 'لا يوجد أي تكوين يطابق بحثك.',
      emptyDesc: 'جرّب كلمة مفتاحية أخرى أو أعد ضبط الفلاتر أعلاه.',
      resetFilters: 'إعادة ضبط الفلاتر',
    },
    detail: {
      statusBadge: 'التوفر قيد التأكيد',
      requestPreregistration: 'طلب التسجيل الأولي',
      takwinPlatform: 'منصة تكوين (Takwin)',
      objectivesTitle: 'أهداف التكوين',
      skillsTitle: 'المهارات المكتسبة',
      pedagogicalTitle: 'المحتوى البيداغوجي والمنهجية التطبيقية',
      faqTitle: 'الأسئلة الشائعة',
      otherDomainsTitle: 'مجالات تكوين أخرى',
      keyInfoTitle: 'معلومات أساسية',
      durationLabel: 'مدة التكوين',
      admissionLabel: 'شروط القبول',
      diplomaLabel: 'الشهادة / الإفادة',
      locationLabel: 'مكان التكوين',
      sendRequest: 'إرسال طلب',
    },
    admission: {
      eyebrow: 'القبول والتسجيل الأولي',
      title: 'اخطُ خطوتك الأولى نحو مستقبلك المهني.',
      subtitle:
        'تعرف على مراحل القبول وأرسل طلب استعلام إلى فريق مؤسسة آفاق سكول بالبليدة.',
      steps: [
        { num: '01', text: 'اختيار التكوين المناسب' },
        { num: '02', text: 'الاطلاع على معلومات القبول' },
        { num: '03', text: 'التحقق من كيفيات التسجيل' },
        { num: '04', text: 'إرسال طلب أو التواصل مع المؤسسة' },
      ],
      formTitle: 'استمارة طلب الاستعلام والتسجيل الأولي',
      formDisclaimer:
        'هذه الاستمارة نموذج توضيحي للتواصل: لا تعوّض إجراءات التسجيل الرسمية ولا يتم حفظ البيانات المدخلة دون خادم متصل.',
      lastNameLabel: 'اللقب *',
      lastNamePlaceholder: 'لقبك العائلي',
      lastNameError: 'يرجى إدخال اللقب.',
      firstNameLabel: 'الاسم *',
      firstNamePlaceholder: 'اسمك الشخصي',
      firstNameError: 'يرجى إدخال الاسم.',
      phoneLabel: 'رقم الهاتف *',
      phonePlaceholder: '+213 7XX XX XX XX',
      phoneError: 'يرجى إدخال رقم هاتف صحيح.',
      emailLabel: 'البريد الإلكتروني *',
      emailPlaceholder: 'exemple@domaine.dz',
      emailError: 'يرجى إدخال عنوان بريد إلكتروني صحيح.',
      birthDateLabel: 'تاريخ الميلاد *',
      birthDateError: 'يرجى تحديد تاريخ الميلاد.',
      programLabel: 'التكوين المطلوب *',
      programPlaceholder: 'اختر مجال التكوين',
      programError: 'يرجى اختيار التكوين المطلوب.',
      levelLabel: 'المستوى الدراسي',
      levelPlaceholder: 'مثال: نهائي، ليسانس، بكالوريا + 2...',
      messageLabel: 'الرسالة',
      messagePlaceholder: 'اذكر استفساراتك حول التوقيت، الشروط أو الكيفيات...',
      consentText:
        'أوافق على استخدام المعلومات المدخلة في إطار هذا النموذج التجريبي لطلب الاستعلام لدى آفاق سكول. *',
      consentError: 'يرجى تأكيد الموافقة للمتابعة.',
      submitBtn: 'إرسال طلبي',
      successTitle: 'تم التحقق من الطلب (نموذج تجريبي)',
      successDesc:
        'تم التحقق من بيانات استمارتك بنجاح. للتسجيل الرسمي، يرجى زيارة منصة تكوين أو الاتصال مباشرة بآفاق سكول عبر الهاتف.',
      takwinEyebrow: 'التسجيل الرسمي',
      takwinTitle: 'منصة تكوين الرسمية (Takwin)',
      takwinDesc:
        'تشير الإعلانات المنشورة من طرف المؤسسة إلى أن التسجيل يتم عبر منصة تكوين الرسمية. هذا النموذج الاستعلامي لا يغني عن التسجيل في منصة تكوين.',
      takwinCta: 'الدخول إلى منصة تكوين',
      directTitle: 'التواصل المباشر مع المؤسسة',
      directAddress:
        'شارع مصطفى بن بولعيد، حي الشهيد مصطفى شاكر، رقم 06 مكرر، البليدة 09000، الجزائر.',
      whatsappCta: 'المراسلة عبر واتساب',
    },
    entreprise: {
      eyebrow: 'التكوين في المؤسسات · آفاق سكول',
      title: 'مرافقة المؤسسات وتطوير كفاءات الفرق المهنية.',
      subtitle:
        'تقترح آفاق سكول على المؤسسات والشركات في البليدة ونواحيها برامج موجهة حول التسيير، الموارد البشرية ومهن الاستقبال. تُحدد البرامج حسب الطلب بالتنسيق مع الإدارة.',
      axesTitle: 'محاور التدخل الرئيسية',
      requestCta: 'طلب استعلام',
      catalogCta: 'استعراض مجالات التكوين',
      imageAlt: 'قاعات التكوين في آفاق سكول للمجموعات والمؤسسات',
      imageFallback: 'مقر آفاق سكول · البليدة',
    },
    actualites: {
      eyebrow: 'الأخبار والإعلانات · آفاق سكول',
      title: 'المستجدات المؤسسية ومتابعة الدورات.',
      subtitle:
        'تابع البلاغات العامة للمؤسسة حول مجالات التكوين، منصة تكوين واستقبال المتدربين بالبليدة.',
      detailsCta: 'طلب توضيحات',
    },
  },
};
