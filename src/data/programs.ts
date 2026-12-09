import type { Language } from './i18n';

export interface ProgramSkill {
  title: string;
  description: string;
}

export interface ProgramFaq {
  question: string;
  answer: string;
}

export interface LocalizedProgramContent {
  title: string;
  heroTitle: string;
  homeSector: string;
  catalogSector: string;
  detailDomainLabel: string;
  shortDescription: string;
  heroDescription: string;
  objectives: string;
  pedagogicalApproach: string;
  skills: ProgramSkill[];
  faqs: ProgramFaq[];
  duration: string;
  admissionRequirements: string;
  diploma: string;
  location: string;
}

export interface TrainingProgram {
  id: string;
  index: string;
  slug: string;
  imageUrl: string;
  imageAlt: Record<Language, string>;
  content: Record<Language, LocalizedProgramContent>;
}

export const MEDIA_ASSETS = {
  logo: 'https://lh3.googleusercontent.com/aida/ALJJyrC8bNxAebqIcpnaA4IZwNuHHfbYBom1rWxjt8Z-_AvbE-sht3hWejLuLIOFXJbs2PSziZyTS9fhccCqsp0M7Hgk-fPoxITp7QowH7KA22aFJk_PQxdZw3Vj-qiYFMMixEtoU2mpSoTihHczG3LbHZYLOyHNMyLaYie1wzfToAMFB0lAGR8qYLBHfBKjWMJ_LPJ4Ls_sGBAxV7JAycQd920wYEGZV1aoHsr2ZJwQfDFKqMDjkgBRZwAfwic',
  heroClassroom:
    'https://lh3.googleusercontent.com/aida/ALJJyrCLT9N41xSQav79ex8ZBUSL9eQQ4ViPxvLYWMJn8flhA5bmta3XCaa1KN_WD1oppyrICya8kUz8SFKFpX66AD0vqVFMN_r7HomwQ4oAYGTo47paUoQNymxya9Ho52Pk2DQo1QvVmmJq5y4NjaYa60gfaYWlBZUd5hebNNAkYRFKT26CKWnE5ajrW8oj4ULxSYPNxT3N3EhaOvoALTh5dZev8AFMcOMRfSkIBgN2cCc0z546AN8_Oz5q7w',
  campusEnvironment:
    'https://lh3.googleusercontent.com/aida/ALJJyrAnuE7ikb4JLdXBJEhpN2LQVF33ICZ1BNjY9cNED_okmATnLfi_xQK9CPiPnJoDhezyvMuzGnlIb5pnjnCuy34N4KI0CGAEYhQVkqNlV9h4sa6cTZr2TfCfuBI1LvhwRDSgm9dqbNLc3z6err027tjF0HnlZJXsUyN9TdJHkWk-bugkZxBwaCIQoKeSx1iz5nNrU4cXgNgUPW8nqU0VcTZ8nsyoB5AkLYpFHZ7FslTRuyUjarnjbOvSe3DERkI',
};

export const TRAINING_PROGRAMS: TrainingProgram[] = [
  {
    id: 'tourisme',
    index: '01',
    slug: 'tourisme',
    imageUrl:
      'https://lh3.googleusercontent.com/aida/ALJJyrCjtH6stLnSbPGt9yfbQ4T_MoM2ObAqa7keJHk9sbAsyxnwBZ16rgnyCw8XqMprFUFCYOGl0cByo0GWtHp48Jf5iB2Z3skvwmNY5bzJk1GKGZ02k_1iLYDLQT0nPWCMYOuGZ_mk7plFTJ8czrSDxDertOKHRyqIrZjW_MVHm9OAMI4BTqG2rk-MCdjs4LnSL9WN3V13qByL1n8cA-04OzPliA1yYkF5hoLwv0bx9MAoyVx53ZytMl8',
    imageAlt: {
      fr: 'Formation Tourisme',
      ar: 'تكوين السياحة',
    },
    content: {
      fr: {
        title: 'Tourisme',
        heroTitle: 'Tourisme — Métiers du Tourisme et des Services',
        homeSector: '01 · Services',
        catalogSector: 'Tourisme & Services',
        detailDomainLabel: 'FICHE PROGRAMME · DOMAINE SERVICES',
        shortDescription:
          'Découvrez les compétences liées aux métiers du tourisme et aux activités de services.',
        heroDescription:
          "Découvrez les compétences liées aux métiers du tourisme et aux activités de services. Ce modèle de fiche détaille l'approche pédagogique ; les modalités officielles sont confirmées par AFFAK School.",
        objectives:
          "Préparer les apprenants aux fondamentaux de l'accueil touristique, de l'organisation de séjours, de la relation client et de la gestion administrative des prestations de services.",
        pedagogicalApproach:
          "Le parcours associe apports théoriques structurés et mises en situation pratiques (études de cas, simulations d'accueil et ateliers encadrés). Le programme détaillé par modules est communiqué par l'administration lors de la confirmation de session.",
        skills: [
          {
            title: 'Accueil & Conseil client',
            description:
              'Communication professionnelle, information et orientation des voyageurs.',
          },
          {
            title: 'Organisation de circuits',
            description:
              "Planification d'itinéraires, coordination logistique et suivi des réservations.",
          },
          {
            title: 'Gestion administrative',
            description:
              'Suivi des dossiers clients, facturation courante et bureautique.',
          },
          {
            title: 'Qualité de service',
            description:
              "Application des bonnes pratiques d'accueil et de représentation professionnelle.",
          },
        ],
        faqs: [
          {
            question: "Comment s'inscrire à cette formation ?",
            answer:
              'Vous pouvez envoyer une demande de renseignement via notre page Admission ou consulter la plateforme officielle Takwin (takwin.dz) selon les annonces publiées par AFFAK School.',
          },
          {
            question: 'La durée et les frais sont-ils fixes ?',
            answer:
              "Non publiés sur cette maquette : la durée, les horaires et les modalités financières doivent être confirmés directement auprès du secrétariat de l'établissement à Blida.",
          },
        ],
        duration: "À confirmer par l'établissement",
        admissionRequirements: "À confirmer par l'établissement",
        diploma: "À confirmer par l'établissement",
        location: 'Blida, Algérie',
      },
      ar: {
        title: 'السياحة',
        heroTitle: 'السياحة — مهن السياحة والخدمات',
        homeSector: '01 · الخدمات',
        catalogSector: 'السياحة والخدمات',
        detailDomainLabel: 'بطاقة البرنامج · مجال الخدمات',
        shortDescription: 'اكتشف المهارات المرتبطة بمهن السياحة والأنشطة الخدماتية.',
        heroDescription:
          'اكتشف المهارات المرتبطة بمهن السياحة والأنشطة الخدماتية. توضح هذه البطاقة المقاربة البيداغوجية؛ وتؤكد إدارة آفاق سكول التفاصيل الرسمية عند فتح الدورة.',
        objectives:
          'إعداد المتدربين لإتقان أساسيات الاستقبال السياحي، تنظيم الرحلات والإقامات، العلاقة مع الزبائن والتسيير الإداري للخدمات السياحية.',
        pedagogicalApproach:
          'يجمع المسار بين الدروس النظرية المهيكلة والتطبيقات العملية (دراسة حالات، محاكاة الاستقبال وورشات مؤطرة). يتم تسليم البرنامج المفصل من طرف الإدارة عند تأكيد الدورة.',
        skills: [
          {
            title: 'الاستقبال وتوجيه الزبائن',
            description: 'التواصل المهني، تقديم المعلومات ومرافقة المسافرين.',
          },
          {
            title: 'تنظيم المسارات السياحية',
            description: 'تخطيط البرامج، التنسيق اللوجستي ومتابعة الحجوزات.',
          },
          {
            title: 'التسيير الإداري',
            description: 'متابعة ملفات الزبائن، الفوترة الجارية والأعمال المكتبية.',
          },
          {
            title: 'جودة الخدمة',
            description: 'تطبيق معايير الاستقبال الرفيع والتمثيل المهني.',
          },
        ],
        faqs: [
          {
            question: 'كيف يمكنني التسجيل في هذا التكوين؟',
            answer:
              'يمكنك إرسال طلب استعلام عبر صفحة القبول والتسجيل أو الاطلاع على منصة تكوين الرسمية (takwin.dz) وفق الإعلانات المنشورة من طرف آفاق سكول.',
          },
          {
            question: 'هل المدة والتكاليف محددة مسبقاً؟',
            answer:
              'غير منشورة في هذا النموذج: يتم تأكيد المدة الزمنية، التوقيت والرسوم مباشرة لدى أمانة المؤسسة بالبليدة.',
          },
        ],
        duration: 'قيد التأكيد من طرف المؤسسة',
        admissionRequirements: 'قيد التأكيد من طرف المؤسسة',
        diploma: 'قيد التأكيد من طرف المؤسسة',
        location: 'البليدة، الجزائر',
      },
    },
  },
  {
    id: 'rh',
    index: '02',
    slug: 'ressources-humaines',
    imageUrl:
      'https://lh3.googleusercontent.com/aida/ALJJyrA7X9UlqxYY_L7yiNlzJlqb3qIYT1odoSzDblB-B4JNCR0_44Err_Btg07zFN1dUBqgEOkKG_z7awpQfD5RMb9iOTuCIANOme1PWnIn7fh_jJiHCNXy_UwUgYptzvW61v47IEG2i9WcKEA033xlcufTjsL77_d3xsXiXvfgb2uzWhVa2fJvXMWkJVs7CZXVgPgkHu5SOKlvQzrgvQ7WkD4cCgowuprJ0eF8ZJctruJdLwk',
    imageAlt: {
      fr: 'Formation Ressources Humaines',
      ar: 'تكوين الموارد البشرية',
    },
    content: {
      fr: {
        title: 'Ressources Humaines',
        heroTitle: 'Ressources Humaines — Gestion du Personnel & Organisation',
        homeSector: '02 · Management',
        catalogSector: 'Management & RH',
        detailDomainLabel: 'FICHE PROGRAMME · DOMAINE MANAGEMENT',
        shortDescription:
          "Développez vos compétences dans la gestion des ressources humaines et l'organisation professionnelle.",
        heroDescription:
          "Développez vos compétences dans la gestion des ressources humaines et l'organisation professionnelle. Les modalités d'admission, la durée et le calendrier sont confirmés par AFFAK School.",
        objectives:
          "Former les apprenants aux opérations courantes de gestion du personnel, au suivi administratif des collaborateurs, au recrutement et à l'organisation interne des entreprises.",
        pedagogicalApproach:
          "Le parcours associe apports méthodologiques, études de situations réelles en entreprise et ateliers pratiques de gestion administrative du personnel. Le contenu détaillé est communiqué lors de la confirmation de session.",
        skills: [
          {
            title: 'Administration du personnel',
            description:
              'Suivi des dossiers employés, contrats, absences et obligations courantes.',
          },
          {
            title: 'Appui au recrutement',
            description:
              "Rédaction d'offres, tri de candidatures et organisation des entretiens.",
          },
          {
            title: 'Gestion de la paie & suivi',
            description:
              'Préparation des éléments variables et compréhension des bases administratives.',
          },
          {
            title: 'Communication interne',
            description:
              'Coordination entre les équipes et accompagnement des parcours professionnels.',
          },
        ],
        faqs: [
          {
            question: "À qui s'adresse la formation en Ressources Humaines ?",
            answer:
              'Elle est destinée aux personnes souhaitant acquérir ou renforcer leurs compétences dans les fonctions administratives RH et le management opérationnel.',
          },
          {
            question: 'Comment confirmer les dates de la prochaine session ?',
            answer:
              "Contactez directement AFFAK School à Blida ou déposez une demande via l'espace Admission pour recevoir les informations actualisées.",
          },
        ],
        duration: "À confirmer par l'établissement",
        admissionRequirements: "À confirmer par l'établissement",
        diploma: "À confirmer par l'établissement",
        location: 'Blida, Algérie',
      },
      ar: {
        title: 'الموارد البشرية',
        heroTitle: 'الموارد البشرية — تسيير المستخدمين والتنظيم المهني',
        homeSector: '02 · التسيير والإدارة',
        catalogSector: 'التسيير والموارد البشرية',
        detailDomainLabel: 'بطاقة البرنامج · مجال التسيير',
        shortDescription:
          'طوّر مهاراتك في تسيير الموارد البشرية والتنظيم الإداري داخل المؤسسات.',
        heroDescription:
          'طوّر مهاراتك في تسيير الموارد البشرية والتنظيم المهني. يتم تأكيد شروط القبول والمدة والرزنامة من طرف آفاق سكول.',
        objectives:
          'تكوين المتدربين على العمليات الجارية لتسيير المستخدمين، المتابعة الإدارية للموظفين، التوظيف والتنظيم الداخلي للمؤسسات.',
        pedagogicalApproach:
          'يجمع المسار بين التأصيل المنهجي، دراسة حالات واقعية من المؤسسات وورشات تطبيقية في التسيير الإداري للمستخدمين.',
        skills: [
          {
            title: 'الإدارة اليومية للمستخدمين',
            description: 'متابعة ملفات الموظفين، العقود، الغيابات والالتزامات الجارية.',
          },
          {
            title: 'دعم عمليات التوظيف',
            description: 'تحرير عروض العمل، فرز السير الذاتية وتنظيم المقابلات.',
          },
          {
            title: 'متابعة الأجور والملفات',
            description: 'إعداد العناصر المتغيرة وفهم الأسس الإدارية لكشوف الرواتب.',
          },
          {
            title: 'التواصل الداخلي',
            description: 'التنسيق بين الفرق المهنية ومرافقة المسارات الوظيفية.',
          },
        ],
        faqs: [
          {
            question: 'لمن يُوجه تكوين الموارد البشرية؟',
            answer:
              'يُوجه للأشخاص الراغبين في اكتساب أو تعزيز مهاراتهم في الوظائف الإدارية للموارد البشرية والتسيير العملي.',
          },
          {
            question: 'كيف أتحقق من مواعيد الدورة القادمة؟',
            answer:
              'تواصل مباشرة مع آفاق سكول بالبليدة أو أرسل طلباً عبر صفحة القبول والتسجيل للحصول على آخر التحديثات.',
          },
        ],
        duration: 'قيد التأكيد من طرف المؤسسة',
        admissionRequirements: 'قيد التأكيد من طرف المؤسسة',
        diploma: 'قيد التأكيد من طرف المؤسسة',
        location: 'البليدة، الجزائر',
      },
    },
  },
  {
    id: 'comptabilite',
    index: '03',
    slug: 'comptabilite-gestion',
    imageUrl:
      'https://lh3.googleusercontent.com/aida/ALJJyrBn11XnpqurwiYbIJ7fTBxNi6u1DULCI37LFgRgfUE04mfb5SThfYwq1PmGw2fuvYE3rG1gDy4pl6P9lDqpq2sn_8fh4JNqlV42Y83QSed-bGnEVvQltNEex2cryTARXoW252BBjZYK1226dhhlJp4FT5DCT2kP4WsZtVAJ-vKo78_k08x6HUcSNlP4QrYJPlP12yxGoie6jznZEM5X45EL7qUs_NoeWl7VMwLG6b0-XlRQ7zqedkeDANqXKQ',
    imageAlt: {
      fr: 'Formation Comptabilité & Gestion',
      ar: 'تكوين المحاسبة والتسيير',
    },
    content: {
      fr: {
        title: 'Comptabilité & Gestion',
        heroTitle: 'Comptabilité & Gestion — Finance & Suivi Administratif',
        homeSector: '03 · Finance',
        catalogSector: 'Finance & Gestion',
        detailDomainLabel: 'FICHE PROGRAMME · DOMAINE FINANCE',
        shortDescription:
          'Découvrez les fondamentaux de la comptabilité, de la gestion et du suivi administratif.',
        heroDescription:
          'Découvrez les fondamentaux de la comptabilité, de la gestion et du suivi administratif. Ce programme pose les bases opérationnelles pour les métiers comptables et de gestion.',
        objectives:
          "Maîtriser les principes essentiels de la comptabilité générale, de l'enregistrement des opérations courantes, du suivi de trésorerie et de l'organisation administrative.",
        pedagogicalApproach:
          "Alternance entre cours structurés, exercices appliqués sur documents comptables et cas pratiques d'entreprise encadrés par des formateurs qualifiés.",
        skills: [
          {
            title: 'Comptabilité générale',
            description:
              'Enregistrement des écritures, classement des pièces et contrôle des comptes.',
          },
          {
            title: 'Suivi de trésorerie',
            description:
              'Rapprochements bancaires, suivi des encaissements et échéanciers fournisseurs.',
          },
          {
            title: 'Gestion administrative',
            description:
              'Facturation, devis, bons de commande et organisation des archives.',
          },
          {
            title: 'Outils bureautiques',
            description:
              'Utilisation de tableurs et outils numériques appliqués à la gestion courante.',
          },
        ],
        faqs: [
          {
            question: 'Faut-il déjà maîtriser la comptabilité avant de commencer ?',
            answer:
              "Les prérequis exacts dépendent du niveau de la session ouverte ; l'équipe pédagogique d'AFFAK School vous oriente lors de votre demande.",
          },
          {
            question: "L'inscription passe-t-elle par Takwin ?",
            answer:
              'Les annonces officielles mentionnent la plateforme Takwin (takwin.dz). Vous pouvez également solliciter le secrétariat pour vérifier les modalités en vigueur.',
          },
        ],
        duration: "À confirmer par l'établissement",
        admissionRequirements: "À confirmer par l'établissement",
        diploma: "À confirmer par l'établissement",
        location: 'Blida, Algérie',
      },
      ar: {
        title: 'المحاسبة والتسيير',
        heroTitle: 'المحاسبة والتسيير — المالية والمتابعة الإدارية',
        homeSector: '03 · المالية',
        catalogSector: 'المالية والتسيير',
        detailDomainLabel: 'بطاقة البرنامج · مجال المالية',
        shortDescription: 'تعرّف على أساسيات المحاسبة، التسيير والمتابعة الإدارية.',
        heroDescription:
          'تعرّف على أساسيات المحاسبة، التسيير والمتابعة الإدارية. يضع هذا البرنامج القواعد العملية لمهن المحاسبة والتسيير.',
        objectives:
          'التحكم في المبادئ الأساسية للمحاسبة العامة، تسجيل العمليات الجارية، متابعة الخزينة والتنظيم الإداري.',
        pedagogicalApproach:
          'المزج بين الدروس المهيكلة والتمارين التطبيقية على الوثائق المحاسبية ودراسة حالات عملية بإشراف مكونين مؤهلين.',
        skills: [
          {
            title: 'المحاسبة العامة',
            description: 'تسجيل القيود المحاسبية، ترتيب الوثائق ومراقبة الحسابات.',
          },
          {
            title: 'متابعة الخزينة',
            description: 'المقاربات البنكية، متابعة التحصيلات واستحقاقات الموردين.',
          },
          {
            title: 'التسيير الإداري',
            description: 'إعداد الفواتير، عروض الأسعار، سندات الطلب وتنظيم الأرشيف.',
          },
          {
            title: 'الأدوات المكتبية والرقمية',
            description: 'استخدام الجداول الإلكترونية والأدوات الرقمية في التسيير اليومي.',
          },
        ],
        faqs: [
          {
            question: 'هل يشترط إتقان المحاسبة مسبقاً قبل البدء؟',
            answer:
              'تعتمد المتطلبات القبلية على مستوى الدورة المفتوحة؛ ويقوم الفريق البيداغوجي لآفاق سكول بتوجيهك عند تقديم طلبك.',
          },
          {
            question: 'هل يتم التسجيل عبر منصة تكوين؟',
            answer:
              'تشير الإعلانات الرسمية إلى منصة تكوين (takwin.dz)، ويمكنك أيضاً التواصل مع أمانة المؤسسة للتحقق من الإجراءات المعتمدة.',
          },
        ],
        duration: 'قيد التأكيد من طرف المؤسسة',
        admissionRequirements: 'قيد التأكيد من طرف المؤسسة',
        diploma: 'قيد التأكيد من طرف المؤسسة',
        location: 'البليدة، الجزائر',
      },
    },
  },
  {
    id: 'petite-enfance',
    index: '04',
    slug: 'petite-enfance',
    imageUrl:
      'https://lh3.googleusercontent.com/aida/ALJJyrCRchkzQj2AIP7ZFs4CXRFhyGtInr-hQ1cZqvfMaKZycC6HSfzEqVvlz5QROmFjlDczE56FmuZ-zrfUKeFEGOgcs7WdVK0mtZumrO_bIqTC7dIr1zMCCT9F-0IrfG_NYxxfJtKakDvofNJamvSY8dUdH-ViZyeBmFro7Hvnhpg5_Ml8XkpIVu3UltmJBn7OpnU1HTx-6XwbCSwJ9skYSvYIcWQWCV3NDTGVbUPD6Krw1PGWX-13ispXswqu-4o',
    imageAlt: {
      fr: 'Formation Petite Enfance',
      ar: 'تكوين الطفولة المبكرة',
    },
    content: {
      fr: {
        title: 'Petite Enfance',
        heroTitle: 'Petite Enfance — Accompagnement & Encadrement Éducatif',
        homeSector: '04 · Éducation',
        catalogSector: 'Éducation',
        detailDomainLabel: 'FICHE PROGRAMME · DOMAINE ÉDUCATION',
        shortDescription:
          "Développez les compétences nécessaires à l'accompagnement et à l'encadrement de la petite enfance.",
        heroDescription:
          "Développez les compétences nécessaires à l'accompagnement et à l'encadrement de la petite enfance dans les structures d'accueil et d'éveil.",
        objectives:
          "Préparer aux gestes professionnels d'accueil, de sécurité, d'hygiène et d'éveil éducatif adaptés aux jeunes enfants.",
        pedagogicalApproach:
          "Formation alliant connaissances du développement de l'enfant, ateliers éducatifs pratiques et mises en situation encadrées.",
        skills: [
          {
            title: 'Accueil & Bienveillance',
            description:
              "Accompagnement quotidien de l'enfant et communication rassurante avec les familles.",
          },
          {
            title: 'Activités d’éveil',
            description:
              "Conception d'ateliers ludiques, moteurs et créatifs adaptés à chaque âge.",
          },
          {
            title: 'Hygiène & Sécurité',
            description:
              "Respect des règles de sécurité, de prévention et d'entretien des espaces d'accueil.",
          },
          {
            title: 'Travail en équipe éducative',
            description:
              'Coordination au sein des crèches, jardins d’enfants et structures dédiées.',
          },
        ],
        faqs: [
          {
            question: 'Cette formation comprend-elle des ateliers pratiques ?',
            answer:
              "Oui, l'approche d'AFFAK School associe bases théoriques et mises en situation pratiques encadrées.",
          },
          {
            question: 'Quelles pièces fournir pour le dossier ?',
            answer:
              "La liste des pièces administratives et les conditions d'accès sont confirmées directement par le secrétariat à Blida.",
          },
        ],
        duration: "À confirmer par l'établissement",
        admissionRequirements: "À confirmer par l'établissement",
        diploma: "À confirmer par l'établissement",
        location: 'Blida, Algérie',
      },
      ar: {
        title: 'الطفولة المبكرة',
        heroTitle: 'الطفولة المبكرة — المرافقة والتأطير التربوي',
        homeSector: '04 · التربية',
        catalogSector: 'التربية والتعليم',
        detailDomainLabel: 'بطاقة البرنامج · مجال التربية',
        shortDescription: 'طوّر المهارات اللازمة لمرافقة وتأطير الأطفال في مرحلة الطفولة المبكرة.',
        heroDescription:
          'طوّر المهارات اللازمة لمرافقة وتأطير الأطفال في مرحلة الطفولة المبكرة داخل دور الحضانة ورياض الأطفال.',
        objectives:
          'الإعداد للممارسات المهنية في الاستقبال، السلامة، النظافة والإيقاظ التربوي الملائم للأطفال الصغار.',
        pedagogicalApproach:
          'تكوين يجمع بين معارف نمو الطفل، الورشات التربوية التطبيقية والوضعيات المهنية المؤطرة.',
        skills: [
          {
            title: 'الاستقبال والرعاية التربوية',
            description: 'المرافقة اليومية للطفل والتواصل المطمئن مع الأولياء.',
          },
          {
            title: 'أنشطة الإيقاظ والتنشيط',
            description: 'تصميم ورشات ترفيهية وحركية وإبداعية ملائمة لكل فئة عمرية.',
          },
          {
            title: 'النظافة والسلامة',
            description: 'احترام قواعد السلامة والوقاية والعناية بفضاءات الاستقبال.',
          },
          {
            title: 'العمل ضمن الفريق التربوي',
            description: 'التنسيق داخل دور الحضانة، رياض الأطفال والمؤسسات التربوية.',
          },
        ],
        faqs: [
          {
            question: 'هل يتضمن هذا التكوين ورشات تطبيقية؟',
            answer:
              'نعم، تعتمد منهجية آفاق سكول على الجمع بين الأسس النظرية والتطبيقات العملية المؤطرة.',
          },
          {
            question: 'ما هي الوثائق المطلوبة لتكوين الملف؟',
            answer:
              'يتم تأكيد قائمة الوثائق الإدارية وشروط الالتحاق مباشرة من طرف أمانة المؤسسة بالبليدة.',
          },
        ],
        duration: 'قيد التأكيد من طرف المؤسسة',
        admissionRequirements: 'قيد التأكيد من طرف المؤسسة',
        diploma: 'قيد التأكيد من طرف المؤسسة',
        location: 'البليدة، الجزائر',
      },
    },
  },
  {
    id: 'hotellerie',
    index: '05',
    slug: 'gestion-hoteliere',
    imageUrl:
      'https://lh3.googleusercontent.com/aida/ALJJyrAEEmVC50lGk74SPGCgfsfE7oHvfJIHpB13FcEh4DUhNzIRgqKwQt1rC9z2w0yPvhWvnAkUllb1sldDLIPBHUYOclc2ZPFVUyILR0jgbrirfZnru2tbJDg5UbHllLwK7QhMK0fQlZsoANZdpn4_gitfExS9h1ROo0_dnej58_Zdoh9b_zKZVloBRjs6fLuuQyQSG77VQmCBedA0cOTqVOcMOjPCks6ZJC1ObrnPOxZqC0VZ3RZ8Xo5XEes',
    imageAlt: {
      fr: 'Formation Gestion Hôtelière',
      ar: 'تكوين التسيير الفندقي',
    },
    content: {
      fr: {
        title: 'Gestion Hôtelière',
        heroTitle: 'Gestion Hôtelière — Hébergement & Métiers de l’Accueil',
        homeSector: '05 · Accueil',
        catalogSector: 'Hôtellerie & Accueil',
        detailDomainLabel: 'FICHE PROGRAMME · DOMAINE HÔTELLERIE',
        shortDescription:
          "Découvrez les compétences liées à la gestion hôtelière et aux métiers de l'accueil.",
        heroDescription:
          "Découvrez les compétences liées à la gestion hôtelière et aux métiers de l'accueil, de la réception à la coordination des services hôteliers.",
        objectives:
          "Acquérir les bases opérationnelles de la réception hôtelière, de la gestion des réservations, de la coordination des équipes et de l'excellence de service.",
        pedagogicalApproach:
          "Mises en situation d'accueil, gestion de dossiers de réservation et ateliers pratiques dédiés aux standards de l'hôtellerie.",
        skills: [
          {
            title: 'Réception & Réservations',
            description:
              'Accueil des clients, gestion des arrivées/départs et suivi du planning d’occupation.',
          },
          {
            title: 'Coordination des services',
            description:
              'Liaison entre hébergement, restauration et services techniques.',
          },
          {
            title: 'Relation clientèle',
            description:
              'Traitement des demandes spécifiques et maintien des standards de qualité.',
          },
          {
            title: 'Gestion opérationnelle',
            description:
              'Suivi administratif des prestations, facturation et contrôle qualité.',
          },
        ],
        faqs: [
          {
            question: 'Quelle est la différence avec la formation Tourisme ?',
            answer:
              "La Gestion Hôtelière se concentre plus spécifiquement sur l'exploitation des établissements d'hébergement et l'accueil sur site, tandis que le Tourisme couvre un périmètre plus large de services et circuits.",
          },
          {
            question: 'Comment obtenir le programme complet ?',
            answer:
              "Faites une demande via la page Admission ou contactez l'établissement au +213 770 50 98 80.",
          },
        ],
        duration: "À confirmer par l'établissement",
        admissionRequirements: "À confirmer par l'établissement",
        diploma: "À confirmer par l'établissement",
        location: 'Blida, Algérie',
      },
      ar: {
        title: 'التسيير الفندقي',
        heroTitle: 'التسيير الفندقي — الإيواء ومهن الاستقبال',
        homeSector: '05 · الاستقبال',
        catalogSector: 'الفندقة والاستقبال',
        detailDomainLabel: 'بطاقة البرنامج · مجال الفندقة',
        shortDescription: 'اكتشف المهارات المرتبطة بالتسيير الفندقي ومهن الاستقبال.',
        heroDescription:
          'اكتشف المهارات المرتبطة بالتسيير الفندقي ومهن الاستقبال، من مكتب الاستقبال إلى تنسيق الخدمات الفندقية.',
        objectives:
          'اكتساب الأسس العملية للاستقبال الفندقي، تسيير الحجوزات، تنسيق الفرق وتحقيق التميز في الخدمة.',
        pedagogicalApproach:
          'محاكاة مواقف الاستقبال، إدارة ملفات الحجز وورشات تطبيقية مخصصة لمعايير الفندقة.',
        skills: [
          {
            title: 'الاستقبال والحجوزات',
            description: 'استقبال النزلاء، تنظيم الوصول والمغادرة ومتابعة جدول الإشغال.',
          },
          {
            title: 'تنسيق الخدمات الفندقية',
            description: 'الربط بين خدمات الإيواء والإطعام والمصالح التقنية.',
          },
          {
            title: 'العلاقة مع النزلاء',
            description: 'معالجة الطلبات الخاصة والحفاظ على معايير الجودة.',
          },
          {
            title: 'التسيير العملياتي',
            description: 'المتابعة الإدارية للخدمات، الفوترة ومراقبة الجودة.',
          },
        ],
        faqs: [
          {
            question: 'ما الفرق بينه وبين تكوين السياحة؟',
            answer:
              'يركز التسيير الفندقي بشكل أدق على تشغيل مؤسسات الإيواء والاستقبال الفندقي، بينما يغطي تكوين السياحة مجالاً أوسع من الخدمات والمسارات السياحية.',
          },
          {
            question: 'كيف أحصل على البرنامج الكامل؟',
            answer:
              'قدّم طلباً عبر صفحة القبول والتسجيل أو اتصل بالمؤسسة على الرقم 80 98 50 770 213+.',
          },
        ],
        duration: 'قيد التأكيد من طرف المؤسسة',
        admissionRequirements: 'قيد التأكيد من طرف المؤسسة',
        diploma: 'قيد التأكيد من طرف المؤسسة',
        location: 'البليدة، الجزائر',
      },
    },
  },
];

export const CORPORATE_SECTORS: Record<
  Language,
  { code: string; title: string; description: string }[]
> = {
  fr: [
    {
      code: '01',
      title: 'Gestion & Administration',
      description:
        'Montée en compétences des équipes comptables, administratives et financières selon les besoins de votre organisation.',
    },
    {
      code: '02',
      title: 'Management & Ressources Humaines',
      description:
        "Structuration des pratiques d'encadrement, gestion administrative du personnel et communication interne.",
    },
    {
      code: '03',
      title: 'Accueil, Hôtellerie & Services',
      description:
        'Standards de relation client, qualité de service et organisation opérationnelle des structures réceptives.',
    },
  ],
  ar: [
    {
      code: '01',
      title: 'التسيير والإدارة',
      description:
        'رفع كفاءات الفرق المحاسبية والإدارية والمالية حسب احتياجات مؤسستكم.',
    },
    {
      code: '02',
      title: 'الإدارة والموارد البشرية',
      description:
        'هيكلة ممارسات التأطير، التسيير الإداري للمستخدمين والتواصل الداخلي.',
    },
    {
      code: '03',
      title: 'الاستقبال، الفندقة والخدمات',
      description:
        'معايير العلاقة مع الزبائن، جودة الخدمة والتنظيم العملياتي لهياكل الاستقبال.',
    },
  ],
};

export const INSTITUTIONAL_NEWS: Record<
  Language,
  { id: string; category: string; date: string; title: string; summary: string }[]
> = {
  fr: [
    {
      id: 'sessions-2026',
      category: 'Inscriptions 2026',
      date: 'À confirmer · Blida',
      title: 'Ouverture des demandes de renseignement pour les domaines 2026',
      summary:
        'Les candidats souhaitant intégrer les spécialités Tourisme, Ressources Humaines, Comptabilité & Gestion, Petite Enfance ou Gestion Hôtelière peuvent se renseigner auprès du secrétariat ou sur Takwin.',
    },
    {
      id: 'plateforme-takwin',
      category: 'Procédure officielle',
      date: 'Information permanente',
      title: 'Inscription officielle via la plateforme Takwin',
      summary:
        "Conformément aux annonces de l'établissement, les démarches officielles d'inscription s'effectuent sur takwin.dz et auprès de l'administration d'AFFAK School à Blida.",
    },
    {
      id: 'accompagnement-pratique',
      category: 'Pédagogie',
      date: 'Campus de Blida',
      title: 'Ateliers pratiques et encadrement de proximité',
      summary:
        'Chaque parcours associe apports théoriques et mises en situation professionnelles afin de préparer efficacement les apprenants aux réalités du terrain.',
    },
  ],
  ar: [
    {
      id: 'sessions-2026',
      category: 'تسجيلات 2026',
      date: 'قيد التأكيد · البليدة',
      title: 'فتح باب الاستعلامات لمجالات التكوين 2026',
      summary:
        'يمكن للمترشحين الراغبين في الالتحاق بتخصصات السياحة، الموارد البشرية، المحاسبة والتسيير، الطفولة المبكرة أو التسيير الفندقي الاستعلام لدى الأمانة أو عبر منصة تكوين.',
    },
    {
      id: 'plateforme-takwin',
      category: 'الإجراء الرسمي',
      date: 'معلومة دائمة',
      title: 'التسجيل الرسمي عبر منصة تكوين (Takwin)',
      summary:
        'وفق إعلانات المؤسسة، تتم إجراءات التسجيل الرسمية عبر موقع takwin.dz ولدى إدارة آفاق سكول بالبليدة.',
    },
    {
      id: 'accompagnement-pratique',
      category: 'البيداغوجيا',
      date: 'مقر البليدة',
      title: 'ورشات تطبيقية وتأطير قريب من المتدربين',
      summary:
        'يجمع كل مسار بين الدروس النظرية والوضعيات المهنية التطبيقية لإعداد المتدربين بفعالية لمتطلبات الميدان.',
    },
  ],
};
