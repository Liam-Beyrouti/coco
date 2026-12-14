// All the text of the site, in English and French.
// Edit here: every page reads from this file.

export type Lang = 'en' | 'fr';

export const profile = {
  name: 'Cora Oudin',
  fullName: 'Coraline Oudin',
  email: 'cora.odn@gmail.com',
  phone: '+1 (904) 662-9355',
  phoneHref: 'tel:+19046629355',
  linkedin: 'https://www.linkedin.com/in/coraline-oudin/',
  resume: 'Cora_Oudin_Resume.pdf',
};

export const ui = {
  en: {
    meta: {
      title: 'Cora Oudin · Marketing & Project Manager',
      description:
        'Cora Oudin, marketing and communications project manager. 360° strategies, project coordination and social media, from the French Riviera to Jacksonville, FL.',
    },
    nav: { about: 'About', work: 'Work', experience: 'Experience', contact: 'Contact' },
    switchLang: 'FR',
    switchLangLabel: 'Voir le site en français',
    hero: {
      eyebrow: 'Marketing Strategy · Project Management · Communications',
      role: 'Marketing & Project Manager',
      lede: 'I turn marketing goals into clear strategies and well-run projects, from the first audit to the final campaign.',
      location: 'French Riviera → Jacksonville, FL',
      ctaWork: 'See my work',
      ctaResume: 'Download résumé',
      photoAlt: 'Portrait of Cora Oudin',
    },
    figures: [
      { value: '8', label: 'client accounts managed at the same time' },
      { value: '360°', label: 'communication strategies, digital & print' },
      { value: '3+', label: 'years in agency & client-side roles' },
      { value: 'FR · EN', label: 'bilingual, international perspective' },
    ],
    about: {
      kicker: 'About me',
      title: 'Strategy on paper, <em>details in motion</em>',
      paragraphs: [
        "Hi, I'm Coraline, Cora for short. I'm a French marketing and communications professional, now based in Jacksonville, Florida.",
        "I hold a Master's degree in Marketing & Communications Management from ESCCOM, and spent the past few years agency-side on the French Riviera: building 360° strategies for hospitality clients, running social media for eight brands at once, and coordinating projects from the first brief to launch day.",
        'What I enjoy most is the in-between: turning research and audits into recommendations a client can act on, then keeping calendars, people and details moving until it ships.',
      ],
    },
    process: {
      kicker: 'How I work',
      title: 'Four steps, <em>no guesswork</em>',
      steps: [
        { title: 'Audit', text: 'Market, competitive and brand audits to understand where things really stand.' },
        { title: 'Strategy', text: 'Positioning and actionable recommendations, presented clearly to decision-makers.' },
        { title: 'Plan', text: 'Editorial strategies, communication calendars and campaign roadmaps.' },
        { title: 'Deliver & measure', text: 'Coordinating teams, partners and content through launch, then tracking performance.' },
      ],
    },
    work: {
      kicker: 'Selected work',
      title: 'Case <em>studies</em>',
      read: 'Read the case study',
    },
    experience: {
      kicker: 'Experience',
      title: 'Where I have <em>worked</em>',
      caseLink: 'Case study',
    },
    skills: {
      kicker: 'Skills',
      title: 'Expertise & <em>toolbox</em>',
      expertise: 'Expertise',
      tools: 'Tools',
      education: 'Education',
      languages: 'Languages',
    },
    contact: {
      kicker: 'Contact',
      title: "Let's <em>talk</em>",
      text: "Have a project, a role or a question? I'd love to hear from you.",
      email: 'Email',
      phone: 'Phone',
      linkedin: 'LinkedIn',
      resume: 'Download my résumé (PDF)',
    },
    caseStudy: {
      back: 'Back to all work',
      role: 'Role',
      period: 'Period',
      location: 'Location',
      sector: 'Sector',
      context: 'Context',
      mission: 'My role',
      approach: 'Approach',
      deliverables: 'Deliverables',
      gallery: 'Gallery',
      visualSoon: 'Visual coming soon',
      next: 'Next case study',
      contactCta: 'Work with me',
    },
    footer: 'Designed for Cora, with love.',
  },
  fr: {
    meta: {
      title: 'Cora Oudin · Chef de projet marketing',
      description:
        'Cora Oudin, cheffe de projet marketing et communication. Stratégies 360°, coordination de projets et réseaux sociaux, de la Côte d’Azur à Jacksonville (Floride).',
    },
    nav: { about: 'À propos', work: 'Projets', experience: 'Parcours', contact: 'Contact' },
    switchLang: 'EN',
    switchLangLabel: 'View the site in English',
    hero: {
      eyebrow: 'Stratégie marketing · Gestion de projet · Communication',
      role: 'Cheffe de projet marketing & communication',
      lede: 'Je transforme des objectifs marketing en stratégies claires et en projets bien menés, du premier audit à la dernière campagne.',
      location: 'Côte d’Azur → Jacksonville, Floride',
      ctaWork: 'Voir mes projets',
      ctaResume: 'Télécharger mon CV',
      photoAlt: 'Portrait de Cora Oudin',
    },
    figures: [
      { value: '8', label: 'comptes clients gérés en simultané' },
      { value: '360°', label: 'stratégies de communication, digital & print' },
      { value: '3+', label: 'ans en agence et côté client' },
      { value: 'FR · EN', label: 'bilingue, regard international' },
    ],
    about: {
      kicker: 'À propos',
      title: 'La stratégie sur le papier, <em>les détails en mouvement</em>',
      paragraphs: [
        'Bonjour, je suis Coraline, Cora pour faire court. Professionnelle française du marketing et de la communication, je vis aujourd’hui à Jacksonville, en Floride.',
        'Diplômée d’un Master en Management du Marketing et de la Communication (ESCCOM), j’ai passé ces dernières années en agence sur la Côte d’Azur : stratégies 360° pour des clients de l’hôtellerie, réseaux sociaux de huit marques en parallèle, et coordination de projets du premier brief au jour du lancement.',
        'Ce que je préfère, c’est l’entre-deux : transformer recherches et audits en recommandations concrètes, puis faire avancer les plannings, les équipes et les détails jusqu’à la livraison.',
      ],
    },
    process: {
      kicker: 'Ma méthode',
      title: 'Quatre étapes, <em>zéro improvisation</em>',
      steps: [
        { title: 'Auditer', text: 'Audits de marché, de concurrence et de marque pour comprendre la situation réelle.' },
        { title: 'Recommander', text: 'Positionnement et recommandations actionnables, présentés clairement aux décideurs.' },
        { title: 'Planifier', text: 'Stratégies éditoriales, calendriers de communication et feuilles de route de campagne.' },
        { title: 'Déployer & mesurer', text: 'Coordination des équipes, partenaires et contenus jusqu’au lancement, puis suivi des performances.' },
      ],
    },
    work: {
      kicker: 'Projets choisis',
      title: 'Études de <em>cas</em>',
      read: 'Lire l’étude de cas',
    },
    experience: {
      kicker: 'Parcours',
      title: 'Mes <em>expériences</em>',
      caseLink: 'Étude de cas',
    },
    skills: {
      kicker: 'Compétences',
      title: 'Expertise & <em>outils</em>',
      expertise: 'Expertise',
      tools: 'Outils',
      education: 'Formation',
      languages: 'Langues',
    },
    contact: {
      kicker: 'Contact',
      title: 'Parlons-<em>en</em>',
      text: 'Un projet, un poste ou une question ? Écrivez-moi, je serai ravie d’échanger.',
      email: 'Email',
      phone: 'Téléphone',
      linkedin: 'LinkedIn',
      resume: 'Télécharger mon CV (PDF, en anglais)',
    },
    caseStudy: {
      back: 'Retour aux projets',
      role: 'Poste',
      period: 'Période',
      location: 'Lieu',
      sector: 'Secteur',
      context: 'Contexte',
      mission: 'Mon rôle',
      approach: 'Démarche',
      deliverables: 'Livrables',
      gallery: 'Galerie',
      visualSoon: 'Visuel à venir',
      next: 'Étude de cas suivante',
      contactCta: 'Travailler ensemble',
    },
    footer: 'Conçu pour Cora, avec amour.',
  },
} as const;

type Localized<T> = Record<Lang, T>;

export const expertise: Localized<string[]> = {
  en: [
    'Marketing Strategy & Planning',
    'Project Coordination',
    'Client Relationship Support',
    'Marketing Audits & Strategic Recommendations',
    '360° Communications',
    'Brand Positioning',
    'Campaign Coordination',
    'Digital Content Strategy',
    'Performance Reporting',
  ],
  fr: [
    'Stratégie & planification marketing',
    'Coordination de projets',
    'Relation client',
    'Audits marketing & recommandations stratégiques',
    'Communication 360°',
    'Positionnement de marque',
    'Coordination de campagnes',
    'Stratégie de contenu digital',
    'Reporting de performance',
  ],
};

export const tools: Localized<{ group: string; items: string[] }[]> = {
  en: [
    { group: 'Design & content', items: ['Canva', 'Adobe Creative Suite', 'CapCut'] },
    { group: 'Social media', items: ['Meta Business Suite', 'TikTok', 'YouTube'] },
    { group: 'Websites', items: ['WordPress', 'Wix'] },
    { group: 'Project management', items: ['Microsoft Office', 'Notion'] },
  ],
  fr: [
    { group: 'Design & contenu', items: ['Canva', 'Adobe Creative Suite', 'CapCut'] },
    { group: 'Réseaux sociaux', items: ['Meta Business Suite', 'TikTok', 'YouTube'] },
    { group: 'Sites web', items: ['WordPress', 'Wix'] },
    { group: 'Gestion de projet', items: ['Microsoft Office', 'Notion'] },
  ],
};

export const education: Localized<{ degree: string; school: string; year: string }[]> = {
  en: [
    { degree: "Master's in Marketing & Communications Management", school: 'ESCCOM', year: '2025' },
    { degree: "Bachelor's in Marketing & Communications", school: 'ESCCOM', year: '2023' },
  ],
  fr: [
    { degree: 'Master Management du Marketing et de la Communication', school: 'ESCCOM', year: '2025' },
    { degree: 'Bachelor Marketing et Communication', school: 'ESCCOM', year: '2023' },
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
  company: string;
  role: string;
  period: string;
  location: string;
  text: string;
  caseSlug?: string;
};

export const experience: Localized<Experience[]> = {
  en: [
    {
      company: 'Operation Lifeline',
      role: 'Marketing, Communications & Administrative Support',
      period: '2026 – Present',
      location: 'Jacksonville, FL',
      text: 'Marketing, digital content and website projects for a nonprofit supporting veterans and community initiatives.',
      caseSlug: 'operation-lifeline',
    },
    {
      company: 'AMC Cape Grace',
      role: 'Guest Services & Operations Coordinator',
      period: 'Jul 2025 – Sep 2025',
      location: 'Saint-Raphaël, France',
      text: 'Point of contact between clients, crews and staff: reservations, scheduling and last-minute changes in a fast-paced season.',
    },
    {
      company: 'Com’ d’Azur',
      role: 'Junior Marketing & Communications Project Manager',
      period: 'Oct 2023 – Oct 2025',
      location: 'Saint-Raphaël, France',
      text: '360° marketing and communications strategies, audits and client presentations; digital and print projects from planning to implementation.',
      caseSlug: 'com-dazur',
    },
    {
      company: 'Virage Media',
      role: 'Social Media Manager',
      period: 'Sep 2022 – Sep 2023',
      location: 'Saint-Raphaël, France',
      text: 'Eight client social media accounts managed simultaneously across real estate, construction, psychology and education.',
      caseSlug: 'virage-media',
    },
  ],
  fr: [
    {
      company: 'Operation Lifeline',
      role: 'Marketing, communication & support administratif',
      period: '2026 – Aujourd’hui',
      location: 'Jacksonville, Floride',
      text: 'Marketing, contenus digitaux et projets web pour une association qui soutient les vétérans et des initiatives locales.',
      caseSlug: 'operation-lifeline',
    },
    {
      company: 'AMC Cape Grace',
      role: 'Coordinatrice accueil clients & opérations',
      period: 'Juil. 2025 – Sept. 2025',
      location: 'Saint-Raphaël, France',
      text: 'Interface entre clients, équipages et équipes administratives : réservations, plannings et imprévus en pleine saison.',
    },
    {
      company: 'Com’ d’Azur',
      role: 'Cheffe de projet junior marketing & communication',
      period: 'Oct. 2023 – Oct. 2025',
      location: 'Saint-Raphaël, France',
      text: 'Stratégies marketing et communication 360°, audits et présentations clients ; projets digitaux et print de la planification à la mise en œuvre.',
      caseSlug: 'com-dazur',
    },
    {
      company: 'Virage Media',
      role: 'Social Media Manager',
      period: 'Sept. 2022 – Sept. 2023',
      location: 'Saint-Raphaël, France',
      text: 'Huit comptes clients gérés en simultané : immobilier, construction, psychologie et éducation.',
      caseSlug: 'virage-media',
    },
  ],
};

// Case studies. To add a real visual to a gallery slot, drop the image in
// public/work/ and set `image: 'work/your-file.jpg'` on that slot.
export type Visual = { label: string; image?: string; wide?: boolean };

export type CaseStudy = {
  slug: string;
  index: string;
  company: string;
  client?: string;
  title: string;
  summary: string;
  role: string;
  period: string;
  location: string;
  sector: string;
  context: string[];
  mission: string[];
  approach: { title: string; text: string }[];
  deliverables: string[];
  note?: { title: string; text: string };
  visuals: Visual[];
};

export const caseStudies: Localized<CaseStudy[]> = {
  en: [
    {
      slug: 'com-dazur',
      index: '01',
      company: 'Com’ d’Azur',
      client: 'AMC Cape Grace',
      title: 'A 360° strategy for a hospitality brand',
      summary:
        'Two years at a Riviera communications agency, from marketing audits to the presentation and rollout of a 360° strategy for a client in tourism and hospitality.',
      role: 'Junior Marketing & Communications Project Manager',
      period: 'Oct 2023 – Oct 2025',
      location: 'Saint-Raphaël, France',
      sector: 'Tourism, hospitality & services',
      context: [
        'Com’ d’Azur is a marketing and communications agency in Saint-Raphaël, on the French Riviera. One of its clients, AMC Cape Grace, works across tourism, hospitality and services, and needed a communications strategy that held together on every channel.',
        'Alongside it, I worked in a two-person team on a key account spanning three businesses: one relationship, three brands, and a single plan to keep them all moving.',
      ],
      mission: [
        'Contributed to building and presenting 360° marketing and communications strategies for AMC Cape Grace.',
        'Ran marketing audits, competitive research and strategic analysis to ground every recommendation.',
        'Took part in client meetings and strategy presentations, working closely with agency leadership from planning to implementation.',
        'Coordinated digital and print projects: editorial strategies, communication calendars and campaign materials.',
      ],
      approach: [
        { title: 'Audit & research', text: 'Brand, market and competitor review to find where the client stood and where the openings were.' },
        { title: 'Recommendations', text: 'Turning findings into a clear, actionable 360° strategy and presenting it to the client.' },
        { title: 'Planning', text: 'Editorial lines and communication calendars across digital and print.' },
        { title: 'Execution', text: 'Coordinating content, suppliers and deadlines through to campaign delivery.' },
      ],
      deliverables: [
        'Marketing audits',
        'Competitive analysis',
        '360° strategy decks',
        'Editorial strategies',
        'Communication calendars',
        'Digital & print campaign materials',
      ],
      note: {
        title: 'Seeing both sides',
        text: 'In summer 2025 I joined AMC Cape Grace directly as Guest Services & Operations Coordinator: a rare chance to see, from the inside, the brand I had been helping to position.',
      },
      visuals: [
        { label: 'Strategy presentation', wide: true },
        { label: 'Print campaign' },
        { label: 'Social media content' },
        { label: 'Communication calendar', wide: true },
      ],
    },
    {
      slug: 'virage-media',
      index: '02',
      company: 'Virage Media',
      title: 'Eight brands, one editorial engine',
      summary:
        'Running social media for eight clients at the same time, each with its own voice, audience and calendar, across four very different industries.',
      role: 'Social Media Manager',
      period: 'Sep 2022 – Sep 2023',
      location: 'Saint-Raphaël, France',
      sector: 'Real estate, construction, psychology & education',
      context: [
        'Virage Media manages social media for businesses in very different fields. A real-estate agency, a construction company, a psychology practice and a school do not speak the same way, nor to the same people.',
        'The challenge: give each account its own editorial line while keeping the whole portfolio on schedule.',
      ],
      mission: [
        'Managed a portfolio of 8 client social media accounts simultaneously.',
        'Developed editorial strategies, content calendars and brand-specific communication plans.',
        'Supported community engagement, content moderation and performance monitoring.',
        'Took part in influencer marketing campaigns.',
      ],
      approach: [
        { title: 'One voice per brand', text: 'An editorial line and tone defined for each client, based on its audience and goals.' },
        { title: 'Shared calendars', text: 'Content calendars that keep eight accounts publishing on time.' },
        { title: 'Community', text: 'Engagement and moderation to keep every account active and safe.' },
        { title: 'Monitoring', text: 'Following performance to adjust content and report to clients.' },
      ],
      deliverables: [
        'Editorial strategies',
        'Content calendars',
        'Brand communication plans',
        'Community management',
        'Performance monitoring',
        'Influencer campaigns',
      ],
      note: {
        title: 'What it taught me',
        text: 'Juggling eight brands is project management in miniature: clear calendars, sharp priorities and consistent quality under deadline.',
      },
      visuals: [
        { label: 'Instagram feed', wide: true },
        { label: 'Short-form video' },
        { label: 'Content calendar' },
        { label: 'Influencer campaign', wide: true },
      ],
    },
    {
      slug: 'operation-lifeline',
      index: '03',
      company: 'Operation Lifeline',
      title: 'Communications with purpose',
      summary:
        'Supporting marketing, digital content and website projects for a Jacksonville nonprofit dedicated to veterans and community initiatives.',
      role: 'Marketing, Communications & Administrative Support',
      period: '2026 – Present',
      location: 'Jacksonville, FL',
      sector: 'Nonprofit · veterans & community',
      context: [
        'Operation Lifeline is a nonprofit organization focused on supporting veterans and community initiatives in Jacksonville, Florida.',
        'Like many nonprofits, it relies on clear, consistent communication to reach the people it serves and the partners who support it.',
      ],
      mission: [
        'Support marketing and administrative activities for the organization.',
        'Contribute to digital content, website-related projects and communication materials.',
        'Work in coordination with organizational leadership and partners.',
      ],
      approach: [
        { title: 'Listen', text: 'Understanding the mission, the audiences and the partners before producing anything.' },
        { title: 'Create', text: 'Digital content and communication materials that stay true to the cause.' },
        { title: 'Coordinate', text: 'Keeping leadership, partners and projects aligned day to day.' },
      ],
      deliverables: ['Digital content', 'Website projects', 'Communication materials', 'Administrative coordination'],
      note: {
        title: 'A new chapter',
        text: 'My first role in the United States: a new market, a new working language, and a cause worth communicating well.',
      },
      visuals: [
        { label: 'Website', wide: true },
        { label: 'Social media content' },
        { label: 'Communication materials' },
      ],
    },
  ],
  fr: [
    {
      slug: 'com-dazur',
      index: '01',
      company: 'Com’ d’Azur',
      client: 'AMC Cape Grace',
      title: 'Une stratégie 360° pour une marque de l’hospitalité',
      summary:
        'Deux ans dans une agence de communication de la Côte d’Azur, des audits marketing à la présentation et au déploiement d’une stratégie 360° pour un client du tourisme et de l’hôtellerie.',
      role: 'Cheffe de projet junior marketing & communication',
      period: 'Oct. 2023 – Oct. 2025',
      location: 'Saint-Raphaël, France',
      sector: 'Tourisme, hôtellerie & services',
      context: [
        'Com’ d’Azur est une agence de marketing et de communication basée à Saint-Raphaël. L’un de ses clients, AMC Cape Grace, intervient dans le tourisme, l’hôtellerie et les services, et avait besoin d’une stratégie de communication cohérente sur tous les canaux.',
        'En parallèle, j’ai travaillé en binôme sur un compte clé regroupant trois entreprises : une seule relation client, trois marques, et un plan commun pour les faire avancer.',
      ],
      mission: [
        'Participation à l’élaboration et à la présentation de stratégies marketing et communication 360° pour AMC Cape Grace.',
        'Audits marketing, veille concurrentielle et analyses stratégiques pour étayer chaque recommandation.',
        'Participation aux réunions clients et présentations stratégiques, aux côtés de la direction de l’agence, de la planification à la mise en œuvre.',
        'Coordination de projets digitaux et print : stratégies éditoriales, calendriers de communication et supports de campagne.',
      ],
      approach: [
        { title: 'Audit & recherche', text: 'Analyse de la marque, du marché et de la concurrence pour situer le client et repérer les opportunités.' },
        { title: 'Recommandations', text: 'Transformer les constats en une stratégie 360° claire et actionnable, présentée au client.' },
        { title: 'Planification', text: 'Lignes éditoriales et calendriers de communication, digital et print.' },
        { title: 'Exécution', text: 'Coordination des contenus, prestataires et délais jusqu’à la livraison des campagnes.' },
      ],
      deliverables: [
        'Audits marketing',
        'Analyses concurrentielles',
        'Présentations stratégiques 360°',
        'Stratégies éditoriales',
        'Calendriers de communication',
        'Supports de campagne digitaux & print',
      ],
      note: {
        title: 'Voir les deux côtés',
        text: 'À l’été 2025, j’ai rejoint directement AMC Cape Grace comme coordinatrice accueil clients et opérations : l’occasion rare de vivre de l’intérieur la marque que j’avais aidé à positionner.',
      },
      visuals: [
        { label: 'Présentation stratégique', wide: true },
        { label: 'Campagne print' },
        { label: 'Contenus réseaux sociaux' },
        { label: 'Calendrier de communication', wide: true },
      ],
    },
    {
      slug: 'virage-media',
      index: '02',
      company: 'Virage Media',
      title: 'Huit marques, une seule mécanique éditoriale',
      summary:
        'Gérer en parallèle les réseaux sociaux de huit clients, chacun avec sa voix, son audience et son calendrier, dans quatre secteurs très différents.',
      role: 'Social Media Manager',
      period: 'Sept. 2022 – Sept. 2023',
      location: 'Saint-Raphaël, France',
      sector: 'Immobilier, construction, psychologie & éducation',
      context: [
        'Virage Media gère les réseaux sociaux d’entreprises aux métiers très variés. Une agence immobilière, une entreprise du bâtiment, un cabinet de psychologie et une école ne parlent ni de la même façon, ni aux mêmes personnes.',
        'L’enjeu : donner à chaque compte sa propre ligne éditoriale tout en tenant les délais de l’ensemble du portefeuille.',
      ],
      mission: [
        'Gestion simultanée d’un portefeuille de 8 comptes clients sur les réseaux sociaux.',
        'Élaboration de stratégies éditoriales, de calendriers de contenus et de plans de communication propres à chaque marque.',
        'Animation de communauté, modération des contenus et suivi des performances.',
        'Participation à des campagnes de marketing d’influence.',
      ],
      approach: [
        { title: 'Une voix par marque', text: 'Ligne éditoriale et ton définis pour chaque client selon son audience et ses objectifs.' },
        { title: 'Calendriers partagés', text: 'Des plannings de contenus pour que huit comptes publient à l’heure.' },
        { title: 'Communauté', text: 'Animation et modération pour des comptes vivants et maîtrisés.' },
        { title: 'Suivi', text: 'Analyse des performances pour ajuster les contenus et rendre compte aux clients.' },
      ],
      deliverables: [
        'Stratégies éditoriales',
        'Calendriers de contenus',
        'Plans de communication de marque',
        'Community management',
        'Suivi des performances',
        'Campagnes d’influence',
      ],
      note: {
        title: 'Ce que j’en retiens',
        text: 'Jongler avec huit marques, c’est de la gestion de projet en miniature : des plannings clairs, des priorités nettes et une qualité constante malgré les délais.',
      },
      visuals: [
        { label: 'Feed Instagram', wide: true },
        { label: 'Vidéo courte' },
        { label: 'Calendrier de contenus' },
        { label: 'Campagne d’influence', wide: true },
      ],
    },
    {
      slug: 'operation-lifeline',
      index: '03',
      company: 'Operation Lifeline',
      title: 'Communiquer pour une cause',
      summary:
        'Soutien au marketing, aux contenus digitaux et aux projets web d’une association de Jacksonville engagée auprès des vétérans et des initiatives locales.',
      role: 'Marketing, communication & support administratif',
      period: '2026 – Aujourd’hui',
      location: 'Jacksonville, Floride',
      sector: 'Associatif · vétérans & communauté',
      context: [
        'Operation Lifeline est une association à but non lucratif qui soutient les vétérans et des initiatives locales à Jacksonville, en Floride.',
        'Comme beaucoup d’associations, elle a besoin d’une communication claire et régulière pour toucher les personnes qu’elle accompagne et les partenaires qui la soutiennent.',
      ],
      mission: [
        'Soutien aux activités marketing et administratives de l’association.',
        'Contribution aux contenus digitaux, aux projets liés au site web et aux supports de communication.',
        'Coordination avec la direction de l’association et ses partenaires.',
      ],
      approach: [
        { title: 'Écouter', text: 'Comprendre la mission, les publics et les partenaires avant de produire quoi que ce soit.' },
        { title: 'Créer', text: 'Des contenus digitaux et des supports fidèles à la cause.' },
        { title: 'Coordonner', text: 'Garder direction, partenaires et projets alignés au quotidien.' },
      ],
      deliverables: ['Contenus digitaux', 'Projets web', 'Supports de communication', 'Coordination administrative'],
      note: {
        title: 'Un nouveau chapitre',
        text: 'Mon premier poste aux États-Unis : un nouveau marché, une nouvelle langue de travail, et une cause qui mérite d’être bien racontée.',
      },
      visuals: [
        { label: 'Site web', wide: true },
        { label: 'Contenus réseaux sociaux' },
        { label: 'Supports de communication' },
      ],
    },
  ],
};
