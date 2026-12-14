// All the text of the site, in English and French.
// Edit here: every page reads from this file.
//
// Inline links: write [label](path) inside a text, where path is a page of
// the site without the language, e.g. [Com’ d’Azur](work/com-dazur/) or
// [my experience](experience/#education). It links to the right language.

export type Lang = 'en' | 'fr';
export const langs: Lang[] = ['en', 'fr'];

export const profile = {
  name: 'Cora Oudin',
  fullName: 'Coraline Oudin',
  email: 'cora.odn@gmail.com',
  phone: '+1 (904) 662-9355',
  phoneHref: 'tel:+19046629355',
  linkedin: 'https://www.linkedin.com/in/coraline-oudin/',
  linkedinLabel: 'in/coraline-oudin',
  resume: 'Cora_Oudin_Resume.pdf',
};

export type Section = 'home' | 'about' | 'work' | 'experience' | 'contact';

export const sectionPath: Record<Section, string> = {
  home: '',
  about: 'about/',
  work: 'work/',
  experience: 'experience/',
  contact: 'contact/',
};

type Localized<T> = Record<Lang, T>;
type Link = { label: string; path: string };

export const ui = {
  en: {
    siteTitle: 'Cora Oudin · Marketing & Project Manager',
    nav: { home: 'Home', about: 'About', work: 'Work', experience: 'Experience', contact: 'Contact' },
    switchLang: 'FR',
    switchLangLabel: 'Voir le site en français',
    menu: 'Menu',
    skip: 'Skip to content',
    resume: 'Download résumé',
    breadcrumbHome: 'Home',
    home: {
      description:
        'Cora Oudin, marketing and communications project manager based in Jacksonville, Florida. Strategy, project coordination and social media.',
      pill: 'Marketing & Project Manager',
      tags: ['Marketing strategy', 'Project management', 'Communications'],
      photoAlt: 'Portrait of Cora Oudin',
      metAlt: 'Cora Oudin sitting on the steps of the Met, in New York',
      bandLabel: 'Where I have worked and studied',
      introTitle: ['My', 'intro-', 'duction'],
      intro:
        'Hi, I’m Cora, a French marketing and communications project manager now based in Jacksonville, Florida. I spent three years in agencies on the French Riviera, building [360° strategies](work/com-dazur/) for hospitality clients and running [social media for eight brands](work/virage-media/) at a time. Today I support [a Jacksonville nonprofit](work/operation-lifeline/).',
      introCta: 'More about me',
      workTitle: ['Selected', 'work'],
      workCta: 'See all projects',
      servicesTitle: ['What', 'I do'],
      servicesCta: 'About my skills',
      processTitle: ['My work', 'process'],
      processCta: 'See my experience',
      ctaTitle: ['Let’s work', 'together'],
      ctaText: 'Have a project, a role or a question? Write to me.',
      ctaButton: 'Contact me',
    },
    about: {
      title: 'About me',
      titleFlip: 3, // index of the letter drawn upside down ("U")
      description: 'Who Cora Oudin is: background, skills and languages.',
      script: 'Who I am!',
      brooklynAlt: 'Cora Oudin on the Brooklyn Bridge at sunset',
      paragraphs: [
        'I’m Coraline Oudin, Cora for short. I’m French, I studied marketing and communications at [ESCCOM](experience/#education) (bachelor’s in 2023, master’s in 2025), and I now live in Jacksonville, Florida.',
        'Most of my work so far has been on the agency side. At [Com’ d’Azur](work/com-dazur/) I worked on 360° strategies for clients in tourism and hospitality: audits, competitive research and recommendations, then the calendars and materials that put them into practice. Before that, at [Virage Media](work/virage-media/), I ran the social media accounts of eight clients at once.',
        'I like both halves of the job: doing the research and writing the recommendation, then keeping the project on schedule once it has been approved.',
        'Since 2026 I have been supporting marketing and communications at [Operation Lifeline](work/operation-lifeline/), a Jacksonville nonprofit that works with veterans and community initiatives.',
      ],
      cards: [
        { big: 'Saint-Raphaël → Jacksonville', small: 'From the French Riviera to Florida', path: 'experience/' },
        { big: 'Master’s 2025', small: 'Marketing & Communications Management, ESCCOM', path: 'experience/#education' },
      ],
      servicesTitle: ['What', 'I do'],
      languagesTitle: 'Languages',
      nextTitle: 'Keep reading',
    },
    work: {
      title: 'Portfolio',
      description: 'Projects by Cora Oudin: 360° strategy, social media and nonprofit communications.',
      intro: 'Three projects from the past four years, in France and in the United States.',
      open: 'Open the project',
    },
    caseStudy: {
      role: 'Role',
      period: 'Period',
      location: 'Location',
      sector: 'Sector',
      context: 'Context',
      mission: 'What I did',
      deliverables: 'Deliverables',
      gallery: 'Gallery',
      visualSoon: 'Visual to come',
      afterword: 'Afterwards',
      inExperience: 'See this role in my experience',
      others: 'Other projects',
      ctaTitle: ['Like this', 'project?'],
      ctaText: 'Let’s talk about yours.',
    },
    experience: {
      title: ['My', 'journey'],
      description: 'Experience, education, skills and tools of Cora Oudin.',
      intro: 'The short version of my résumé. The full one is available as a PDF.',
      work: 'Experience',
      education: 'Education',
      skills: 'Skills',
      tools: 'Tools',
      languages: 'Languages',
      seeProject: 'See the project',
    },
    contact: {
      title: ['Let’s', 'talk'],
      description: 'How to reach Cora Oudin: email, phone and LinkedIn.',
      intro: 'The easiest way to reach me is by email.',
      email: 'Email',
      phone: 'Phone',
      linkedin: 'LinkedIn',
      based: 'Based in',
      basedValue: 'Jacksonville, Florida',
      notYet: 'Not ready to write yet?',
      notYetLinks: [
        { label: 'See my work', path: 'work/' },
        { label: 'Read about me', path: 'about/' },
        { label: 'Check my experience', path: 'experience/' },
      ] as Link[],
    },
    footer: {
      title: ['Let’s work', 'together'],
      pages: 'Pages',
      projects: 'Projects',
      contact: 'Get in touch',
      note: 'Portfolio',
    },
    notFound: {
      title: 'Page not found',
      text: 'This page does not exist, or no longer does. Here is where you can go instead:',
    },
  },
  fr: {
    siteTitle: 'Cora Oudin · Cheffe de projet marketing',
    nav: { home: 'Accueil', about: 'À propos', work: 'Projets', experience: 'Parcours', contact: 'Contact' },
    switchLang: 'EN',
    switchLangLabel: 'View the site in English',
    menu: 'Menu',
    skip: 'Aller au contenu',
    resume: 'Télécharger le CV',
    breadcrumbHome: 'Accueil',
    home: {
      description:
        'Cora Oudin, cheffe de projet marketing et communication basée à Jacksonville, en Floride. Stratégie, coordination de projets et réseaux sociaux.',
      pill: 'Cheffe de projet marketing',
      tags: ['Stratégie marketing', 'Gestion de projet', 'Communication'],
      photoAlt: 'Portrait de Cora Oudin',
      metAlt: 'Cora Oudin assise sur les marches du Met, à New York',
      bandLabel: 'Là où j’ai travaillé et étudié',
      introTitle: ['Ma', 'présen-', 'tation'],
      intro:
        'Bonjour, je suis Cora, cheffe de projet marketing et communication, française, installée à Jacksonville en Floride. J’ai passé trois ans en agence sur la Côte d’Azur, à construire des [stratégies 360°](work/com-dazur/) pour des clients de l’hôtellerie et à gérer [les réseaux sociaux de huit marques](work/virage-media/) en parallèle. Aujourd’hui, j’accompagne [une association de Jacksonville](work/operation-lifeline/).',
      introCta: 'En savoir plus sur moi',
      workTitle: ['Quelques', 'projets'],
      workCta: 'Voir tous les projets',
      servicesTitle: ['Ce que', 'je fais'],
      servicesCta: 'À propos de mes compétences',
      processTitle: ['Ma', 'méthode'],
      processCta: 'Voir mon parcours',
      ctaTitle: ['Travaillons', 'ensemble'],
      ctaText: 'Un projet, un poste ou une question ? Écrivez-moi.',
      ctaButton: 'Me contacter',
    },
    about: {
      title: 'À propos',
      titleFlip: -1,
      description: 'Qui est Cora Oudin : parcours, compétences et langues.',
      script: 'Qui je suis !',
      brooklynAlt: 'Cora Oudin sur le pont de Brooklyn au coucher du soleil',
      paragraphs: [
        'Je m’appelle Coraline Oudin, Cora pour faire court. Je suis française, j’ai étudié le marketing et la communication à l’[ESCCOM](experience/#education) (bachelor en 2023, master en 2025) et je vis aujourd’hui à Jacksonville, en Floride.',
        'J’ai surtout travaillé en agence. Chez [Com’ d’Azur](work/com-dazur/), j’ai participé à des stratégies 360° pour des clients du tourisme et de l’hôtellerie : audits, veille concurrentielle et recommandations, puis les calendriers et supports qui les mettent en œuvre. Avant cela, chez [Virage Media](work/virage-media/), je gérais les réseaux sociaux de huit clients en parallèle.',
        'J’aime les deux moitiés du métier : faire la recherche et écrire la recommandation, puis tenir le planning une fois le projet validé.',
        'Depuis 2026, j’accompagne le marketing et la communication d’[Operation Lifeline](work/operation-lifeline/), une association de Jacksonville qui soutient les vétérans et des initiatives locales.',
      ],
      cards: [
        { big: 'Saint-Raphaël → Jacksonville', small: 'De la Côte d’Azur à la Floride', path: 'experience/' },
        { big: 'Master 2025', small: 'Management du marketing et de la communication, ESCCOM', path: 'experience/#education' },
      ],
      servicesTitle: ['Ce que', 'je fais'],
      languagesTitle: 'Langues',
      nextTitle: 'À lire aussi',
    },
    work: {
      title: 'Projets',
      description: 'Projets de Cora Oudin : stratégie 360°, réseaux sociaux et communication associative.',
      intro: 'Trois projets des quatre dernières années, en France et aux États-Unis.',
      open: 'Voir le projet',
    },
    caseStudy: {
      role: 'Poste',
      period: 'Période',
      location: 'Lieu',
      sector: 'Secteur',
      context: 'Contexte',
      mission: 'Ce que j’ai fait',
      deliverables: 'Livrables',
      gallery: 'Galerie',
      visualSoon: 'Visuel à venir',
      afterword: 'Et ensuite',
      inExperience: 'Voir ce poste dans mon parcours',
      others: 'Autres projets',
      ctaTitle: ['Ce projet', 'vous parle ?'],
      ctaText: 'Parlons du vôtre.',
    },
    experience: {
      title: ['Mon', 'parcours'],
      description: 'Expériences, formation, compétences et outils de Cora Oudin.',
      intro: 'La version courte de mon CV. La version complète est disponible en PDF (en anglais).',
      work: 'Expériences',
      education: 'Formation',
      skills: 'Compétences',
      tools: 'Outils',
      languages: 'Langues',
      seeProject: 'Voir le projet',
    },
    contact: {
      title: ['Parlons', '-en'],
      description: 'Comment joindre Cora Oudin : email, téléphone et LinkedIn.',
      intro: 'Le plus simple pour me joindre, c’est par email.',
      email: 'Email',
      phone: 'Téléphone',
      linkedin: 'LinkedIn',
      based: 'Basée à',
      basedValue: 'Jacksonville, Floride',
      notYet: 'Pas encore prêt à écrire ?',
      notYetLinks: [
        { label: 'Voir mes projets', path: 'work/' },
        { label: 'Lire mon parcours', path: 'experience/' },
        { label: 'En savoir plus sur moi', path: 'about/' },
      ] as Link[],
    },
    footer: {
      title: ['Travaillons', 'ensemble'],
      pages: 'Pages',
      projects: 'Projets',
      contact: 'Me contacter',
      note: 'Portfolio',
    },
    notFound: {
      title: 'Page introuvable',
      text: 'Cette page n’existe pas, ou plus. Voici où aller à la place :',
    },
  },
} as const;

// Names in the dark band under the hero, each linking to the matching page.
export const band: { name: string; style: 'wide' | 'script' | 'spaced' | 'serif'; path: string }[] = [
  { name: 'Com’ d’Azur', style: 'wide', path: 'work/com-dazur/' },
  { name: 'Virage Media', style: 'script', path: 'work/virage-media/' },
  { name: 'AMC Cape Grace', style: 'spaced', path: 'experience/#amc-cape-grace' },
  { name: 'Operation Lifeline', style: 'serif', path: 'work/operation-lifeline/' },
  { name: 'ESCCOM', style: 'wide', path: 'experience/#education' },
];

export const services: Localized<{ title: string; text: string; link: Link }[]> = {
  en: [
    {
      title: 'Marketing strategy',
      text: 'Marketing audits, market and competitive research, positioning and recommendations.',
      link: { label: 'Com’ d’Azur project', path: 'work/com-dazur/' },
    },
    {
      title: 'Project coordination',
      text: 'Planning, calendars and follow-up with clients, leadership and partners, from brief to delivery.',
      link: { label: 'My experience', path: 'experience/' },
    },
    {
      title: 'Communications',
      text: '360° communication plans, editorial strategy, digital and print materials.',
      link: { label: 'Operation Lifeline project', path: 'work/operation-lifeline/' },
    },
    {
      title: 'Social media',
      text: 'Content calendars, community management, moderation, performance monitoring.',
      link: { label: 'Virage Media project', path: 'work/virage-media/' },
    },
  ],
  fr: [
    {
      title: 'Stratégie marketing',
      text: 'Audits marketing, études de marché et de concurrence, positionnement et recommandations.',
      link: { label: 'Projet Com’ d’Azur', path: 'work/com-dazur/' },
    },
    {
      title: 'Coordination de projets',
      text: 'Planification, calendriers et suivi avec les clients, la direction et les partenaires, du brief à la livraison.',
      link: { label: 'Mon parcours', path: 'experience/' },
    },
    {
      title: 'Communication',
      text: 'Plans de communication 360°, stratégie éditoriale, supports digitaux et print.',
      link: { label: 'Projet Operation Lifeline', path: 'work/operation-lifeline/' },
    },
    {
      title: 'Réseaux sociaux',
      text: 'Calendriers de contenus, community management, modération, suivi des performances.',
      link: { label: 'Projet Virage Media', path: 'work/virage-media/' },
    },
  ],
};

export const process: Localized<{ title: string; text: string }[]> = {
  en: [
    { title: 'Audit', text: 'Market, competitive and brand audits to see where things stand.' },
    { title: 'Strategy', text: 'Positioning and recommendations, presented to the people who decide.' },
    { title: 'Planning', text: 'Editorial strategy, communication calendars and campaign roadmaps.' },
    { title: 'Delivery', text: 'Coordinating content, teams and partners through launch, then tracking results.' },
  ],
  fr: [
    { title: 'Audit', text: 'Audits de marché, de concurrence et de marque pour faire le point.' },
    { title: 'Stratégie', text: 'Positionnement et recommandations, présentés à ceux qui décident.' },
    { title: 'Planning', text: 'Stratégie éditoriale, calendriers de communication et feuilles de route.' },
    { title: 'Déploiement', text: 'Coordination des contenus, des équipes et des partenaires jusqu’au lancement, puis suivi des résultats.' },
  ],
};

export const skills: Localized<string[]> = {
  en: [
    'Marketing strategy and planning',
    'Project coordination',
    'Client relationship support',
    'Marketing audits',
    'Strategic recommendations',
    '360° communications',
    'Brand positioning',
    'Campaign coordination',
    'Digital content strategy',
    'Performance reporting',
  ],
  fr: [
    'Stratégie et planification marketing',
    'Coordination de projets',
    'Relation client',
    'Audits marketing',
    'Recommandations stratégiques',
    'Communication 360°',
    'Positionnement de marque',
    'Coordination de campagnes',
    'Stratégie de contenu digital',
    'Reporting de performance',
  ],
};

export const tools: Localized<{ group: string; items: string }[]> = {
  en: [
    { group: 'Design and content', items: 'Canva, Adobe Creative Suite, CapCut' },
    { group: 'Social media', items: 'Meta Business Suite, TikTok, YouTube' },
    { group: 'Websites', items: 'WordPress, Wix' },
    { group: 'Productivity', items: 'Microsoft Office, Notion' },
  ],
  fr: [
    { group: 'Design et contenu', items: 'Canva, Adobe Creative Suite, CapCut' },
    { group: 'Réseaux sociaux', items: 'Meta Business Suite, TikTok, YouTube' },
    { group: 'Sites web', items: 'WordPress, Wix' },
    { group: 'Productivité', items: 'Microsoft Office, Notion' },
  ],
};

export const education: Localized<{ degree: string; school: string; year: string }[]> = {
  en: [
    { degree: 'Master’s degree in Marketing and Communications Management', school: 'ESCCOM', year: '2025' },
    { degree: 'Bachelor’s degree in Marketing and Communications', school: 'ESCCOM', year: '2023' },
  ],
  fr: [
    { degree: 'Master Management du marketing et de la communication', school: 'ESCCOM', year: '2025' },
    { degree: 'Bachelor Marketing et communication', school: 'ESCCOM', year: '2023' },
  ],
};

export const languages: Localized<{ name: string; level: string }[]> = {
  en: [
    { name: 'French', level: 'Native' },
    { name: 'English', level: 'Working proficiency' },
  ],
  fr: [
    { name: 'Français', level: 'Langue maternelle' },
    { name: 'Anglais', level: 'Courant professionnel' },
  ],
};

export type Experience = {
  id: string;
  company: string;
  role: string;
  period: string;
  location: string;
  points: string[];
  caseSlug?: string;
};

export const experience: Localized<Experience[]> = {
  en: [
    {
      id: 'operation-lifeline',
      company: 'Operation Lifeline',
      role: 'Marketing, Communications and Administrative Support',
      period: '2026 – present',
      location: 'Jacksonville, Florida',
      points: [
        'Support marketing and administrative work for a nonprofit focused on veterans and community initiatives.',
        'Contribute to digital content, website projects and communication materials, with leadership and partners.',
      ],
      caseSlug: 'operation-lifeline',
    },
    {
      id: 'amc-cape-grace',
      company: 'AMC Cape Grace',
      role: 'Guest Services and Operations Coordinator',
      period: 'Jul. – Sep. 2025',
      location: 'Saint-Raphaël, France',
      points: [
        'Handled guest inquiries, reservations, scheduling and day-to-day operational requests.',
        'Point of contact between clients, crews and administrative staff, including last-minute changes.',
        'A client I had worked for at [Com’ d’Azur](work/com-dazur/), seen from the inside.',
      ],
    },
    {
      id: 'com-dazur',
      company: 'Com’ d’Azur',
      role: 'Junior Marketing and Communications Project Manager',
      period: 'Oct. 2023 – Oct. 2025',
      location: 'Saint-Raphaël, France',
      points: [
        'Worked on 360° marketing and communications strategies for [AMC Cape Grace](experience/#amc-cape-grace) (tourism, hospitality and services).',
        'Marketing audits, competitive research and strategic analysis behind client recommendations.',
        'Client meetings and strategy presentations alongside agency leadership.',
        'Coordinated digital and print projects: editorial strategies, calendars, campaign materials.',
        'Two-person team on a key account covering three businesses.',
      ],
      caseSlug: 'com-dazur',
    },
    {
      id: 'virage-media',
      company: 'Virage Media',
      role: 'Social Media Manager',
      period: 'Sep. 2022 – Sep. 2023',
      location: 'Saint-Raphaël, France',
      points: [
        'Managed eight client accounts at the same time: real estate, construction, psychology and education.',
        'Editorial strategies, content calendars and communication plans for each brand.',
        'Community engagement, moderation, performance monitoring and influencer campaigns.',
      ],
      caseSlug: 'virage-media',
    },
  ],
  fr: [
    {
      id: 'operation-lifeline',
      company: 'Operation Lifeline',
      role: 'Marketing, communication et support administratif',
      period: '2026 – aujourd’hui',
      location: 'Jacksonville, Floride',
      points: [
        'Soutien aux activités marketing et administratives d’une association dédiée aux vétérans et aux initiatives locales.',
        'Contenus digitaux, projets web et supports de communication, avec la direction et les partenaires.',
      ],
      caseSlug: 'operation-lifeline',
    },
    {
      id: 'amc-cape-grace',
      company: 'AMC Cape Grace',
      role: 'Coordinatrice accueil clients et opérations',
      period: 'juil. – sept. 2025',
      location: 'Saint-Raphaël, France',
      points: [
        'Gestion des demandes clients, réservations, plannings et besoins opérationnels au quotidien.',
        'Interface entre clients, équipages et équipes administratives, y compris pour les changements de dernière minute.',
        'Un client pour lequel j’avais travaillé chez [Com’ d’Azur](work/com-dazur/), vu de l’intérieur.',
      ],
    },
    {
      id: 'com-dazur',
      company: 'Com’ d’Azur',
      role: 'Cheffe de projet junior marketing et communication',
      period: 'oct. 2023 – oct. 2025',
      location: 'Saint-Raphaël, France',
      points: [
        'Stratégies marketing et communication 360° pour [AMC Cape Grace](experience/#amc-cape-grace) (tourisme, hôtellerie et services).',
        'Audits marketing, veille concurrentielle et analyses stratégiques à l’appui des recommandations.',
        'Réunions clients et présentations stratégiques aux côtés de la direction de l’agence.',
        'Coordination de projets digitaux et print : stratégies éditoriales, calendriers, supports de campagne.',
        'Binôme sur un compte clé regroupant trois entreprises.',
      ],
      caseSlug: 'com-dazur',
    },
    {
      id: 'virage-media',
      company: 'Virage Media',
      role: 'Social Media Manager',
      period: 'sept. 2022 – sept. 2023',
      location: 'Saint-Raphaël, France',
      points: [
        'Gestion de huit comptes clients en parallèle : immobilier, construction, psychologie et éducation.',
        'Stratégies éditoriales, calendriers de contenus et plans de communication pour chaque marque.',
        'Animation de communauté, modération, suivi des performances et campagnes d’influence.',
      ],
      caseSlug: 'virage-media',
    },
  ],
};

// Case studies. To add a real visual, drop the image in public/work/ and set
// `image: 'work/your-file.jpg'` on the matching slot (in both languages).
// The first visual is also used as the project's cover on the cards.
export type Visual = { label: string; image?: string };

export type CaseStudy = {
  slug: string;
  no: string;
  company: string;
  title: string;
  years: string;
  summary: string;
  role: string;
  period: string;
  location: string;
  sector: string;
  context: string[];
  mission: string[];
  deliverables: string[];
  afterword?: string;
  visuals: Visual[];
};

export const caseStudies: Localized<CaseStudy[]> = {
  en: [
    {
      slug: 'com-dazur',
      no: '01',
      company: 'Com’ d’Azur',
      title: '360° strategy for AMC Cape Grace',
      years: '2023 – 2025',
      summary:
        'Two years at a communications agency in Saint-Raphaël, working on the marketing and communications strategy of a client in tourism and hospitality.',
      role: 'Junior Marketing and Communications Project Manager',
      period: 'Oct. 2023 – Oct. 2025',
      location: 'Saint-Raphaël, France',
      sector: 'Tourism, hospitality and services',
      context: [
        'Com’ d’Azur is a marketing and communications agency in Saint-Raphaël, on the French Riviera. One of its clients, [AMC Cape Grace](experience/#amc-cape-grace), works in tourism, hospitality and services, and needed a communication strategy that was consistent across digital and print.',
        'At the same agency I also worked, in a team of two, on a key account that covered three businesses.',
      ],
      mission: [
        'Helped build and present 360° marketing and communications strategies for AMC Cape Grace.',
        'Ran marketing audits, competitive research and strategic analysis to support the recommendations.',
        'Took part in client meetings and strategy presentations with the agency’s leadership, from planning to implementation.',
        'Coordinated digital and print projects: editorial strategies, communication calendars and campaign materials.',
      ],
      deliverables: [
        'Marketing audits',
        'Competitive analyses',
        'Strategy presentations',
        'Editorial strategies',
        'Communication calendars',
        'Digital and print campaign materials',
      ],
      afterword:
        'In the summer of 2025 I joined [AMC Cape Grace](experience/#amc-cape-grace) directly, as Guest Services and Operations Coordinator, and saw from the inside the brand I had been working on.',
      visuals: [
        { label: 'Strategy presentation' },
        { label: 'Print campaign' },
        { label: 'Social media content' },
        { label: 'Communication calendar' },
      ],
    },
    {
      slug: 'virage-media',
      no: '02',
      company: 'Virage Media',
      title: 'Social media for eight clients',
      years: '2022 – 2023',
      summary:
        'One year managing the social media accounts of eight clients at the same time, in real estate, construction, psychology and education.',
      role: 'Social Media Manager',
      period: 'Sep. 2022 – Sep. 2023',
      location: 'Saint-Raphaël, France',
      sector: 'Real estate, construction, psychology, education',
      context: [
        'Virage Media manages social media for local businesses in very different fields. A real-estate agency, a construction company, a psychology practice and a school do not address the same people, or in the same way.',
        'Each account needed its own editorial line, and all eight had to stay on schedule.',
      ],
      mission: [
        'Managed a portfolio of eight client accounts at the same time.',
        'Wrote editorial strategies, content calendars and communication plans for each brand.',
        'Handled community engagement, content moderation and performance monitoring.',
        'Took part in influencer marketing campaigns.',
      ],
      deliverables: [
        'Editorial strategies',
        'Content calendars',
        'Brand communication plans',
        'Community management',
        'Performance monitoring',
        'Influencer campaigns',
      ],
      afterword:
        'Next, I moved to [Com’ d’Azur](work/com-dazur/), where I worked on full 360° strategies, not just social media.',
      visuals: [
        { label: 'Instagram feed' },
        { label: 'Short video' },
        { label: 'Content calendar' },
        { label: 'Influencer campaign' },
      ],
    },
    {
      slug: 'operation-lifeline',
      no: '03',
      company: 'Operation Lifeline',
      title: 'Communications for a nonprofit',
      years: '2026 –',
      summary:
        'Marketing, digital content and website projects for a Jacksonville nonprofit that supports veterans and community initiatives.',
      role: 'Marketing, Communications and Administrative Support',
      period: '2026 – present',
      location: 'Jacksonville, Florida',
      sector: 'Nonprofit, veterans and community',
      context: [
        'Operation Lifeline is a nonprofit organization in Jacksonville, Florida, that supports veterans and community initiatives.',
        'It is my first position in the United States, after [two years in an agency](work/com-dazur/) on the French Riviera.',
      ],
      mission: [
        'Support the organization’s marketing and administrative work.',
        'Contribute to digital content, website projects and communication materials.',
        'Work with the organization’s leadership and its partners.',
      ],
      deliverables: ['Digital content', 'Website projects', 'Communication materials', 'Administrative coordination'],
      visuals: [{ label: 'Website' }, { label: 'Social media content' }, { label: 'Communication materials' }],
    },
  ],
  fr: [
    {
      slug: 'com-dazur',
      no: '01',
      company: 'Com’ d’Azur',
      title: 'Stratégie 360° pour AMC Cape Grace',
      years: '2023 – 2025',
      summary:
        'Deux ans dans une agence de communication de Saint-Raphaël, sur la stratégie marketing et communication d’un client du tourisme et de l’hôtellerie.',
      role: 'Cheffe de projet junior marketing et communication',
      period: 'oct. 2023 – oct. 2025',
      location: 'Saint-Raphaël, France',
      sector: 'Tourisme, hôtellerie et services',
      context: [
        'Com’ d’Azur est une agence de marketing et de communication installée à Saint-Raphaël. L’un de ses clients, [AMC Cape Grace](experience/#amc-cape-grace), intervient dans le tourisme, l’hôtellerie et les services, et avait besoin d’une stratégie de communication cohérente entre le digital et le print.',
        'Dans la même agence, j’ai aussi travaillé en binôme sur un compte clé regroupant trois entreprises.',
      ],
      mission: [
        'Participation à l’élaboration et à la présentation de stratégies marketing et communication 360° pour AMC Cape Grace.',
        'Audits marketing, veille concurrentielle et analyses stratégiques à l’appui des recommandations.',
        'Participation aux réunions clients et présentations stratégiques avec la direction de l’agence, de la planification à la mise en œuvre.',
        'Coordination de projets digitaux et print : stratégies éditoriales, calendriers de communication et supports de campagne.',
      ],
      deliverables: [
        'Audits marketing',
        'Analyses concurrentielles',
        'Présentations stratégiques',
        'Stratégies éditoriales',
        'Calendriers de communication',
        'Supports de campagne digitaux et print',
      ],
      afterword:
        'À l’été 2025, j’ai rejoint [AMC Cape Grace](experience/#amc-cape-grace) en direct, comme coordinatrice accueil clients et opérations, et découvert de l’intérieur la marque sur laquelle j’avais travaillé.',
      visuals: [
        { label: 'Présentation stratégique' },
        { label: 'Campagne print' },
        { label: 'Contenus réseaux sociaux' },
        { label: 'Calendrier de communication' },
      ],
    },
    {
      slug: 'virage-media',
      no: '02',
      company: 'Virage Media',
      title: 'Les réseaux sociaux de huit clients',
      years: '2022 – 2023',
      summary:
        'Un an à gérer en parallèle les réseaux sociaux de huit clients, dans l’immobilier, la construction, la psychologie et l’éducation.',
      role: 'Social Media Manager',
      period: 'sept. 2022 – sept. 2023',
      location: 'Saint-Raphaël, France',
      sector: 'Immobilier, construction, psychologie, éducation',
      context: [
        'Virage Media gère les réseaux sociaux d’entreprises locales aux métiers très différents. Une agence immobilière, une entreprise du bâtiment, un cabinet de psychologie et une école ne s’adressent ni aux mêmes personnes, ni de la même façon.',
        'Chaque compte avait besoin de sa propre ligne éditoriale, et les huit devaient tenir leurs délais.',
      ],
      mission: [
        'Gestion d’un portefeuille de huit comptes clients en parallèle.',
        'Rédaction des stratégies éditoriales, calendriers de contenus et plans de communication de chaque marque.',
        'Animation de communauté, modération des contenus et suivi des performances.',
        'Participation à des campagnes de marketing d’influence.',
      ],
      deliverables: [
        'Stratégies éditoriales',
        'Calendriers de contenus',
        'Plans de communication de marque',
        'Community management',
        'Suivi des performances',
        'Campagnes d’influence',
      ],
      afterword:
        'J’ai ensuite rejoint [Com’ d’Azur](work/com-dazur/), pour travailler sur des stratégies 360° complètes, au-delà des réseaux sociaux.',
      visuals: [
        { label: 'Feed Instagram' },
        { label: 'Vidéo courte' },
        { label: 'Calendrier de contenus' },
        { label: 'Campagne d’influence' },
      ],
    },
    {
      slug: 'operation-lifeline',
      no: '03',
      company: 'Operation Lifeline',
      title: 'La communication d’une association',
      years: '2026 –',
      summary:
        'Marketing, contenus digitaux et projets web pour une association de Jacksonville qui soutient les vétérans et des initiatives locales.',
      role: 'Marketing, communication et support administratif',
      period: '2026 – aujourd’hui',
      location: 'Jacksonville, Floride',
      sector: 'Associatif, vétérans et communauté',
      context: [
        'Operation Lifeline est une association à but non lucratif de Jacksonville, en Floride, qui soutient les vétérans et des initiatives locales.',
        'C’est mon premier poste aux États-Unis, après [deux ans en agence](work/com-dazur/) sur la Côte d’Azur.',
      ],
      mission: [
        'Soutien aux activités marketing et administratives de l’association.',
        'Contribution aux contenus digitaux, aux projets web et aux supports de communication.',
        'Travail avec la direction de l’association et ses partenaires.',
      ],
      deliverables: ['Contenus digitaux', 'Projets web', 'Supports de communication', 'Coordination administrative'],
      visuals: [{ label: 'Site web' }, { label: 'Contenus réseaux sociaux' }, { label: 'Supports de communication' }],
    },
  ],
};
