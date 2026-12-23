import type {
  AglJourneyStage,
  BusinessChallenge,
  CapabilityGroup,
  CompanyContactDetails,
  ComplimentaryOffer,
  ConfigurableField,
  ConfirmedTechItem,
  CorePrinciple,
  DeliveryStage,
  EngagementModel,
  EngineeringStandard,
  FounderProfile,
  IndustryItem,
  KiduartCapability,
  KiduartEngineeringPoint,
  OngoingInitiative,
  PortfolioChapter,
  ServiceCategory,
  SolutionPillar,
  SupportPillar,
  UseCaseMapping,
  WhyTrevykReason,
} from './portfolio.types';

export const PORTFOLIO_CHAPTERS: PortfolioChapter[] = [
  {
    id: 'chapter-01-about',
    number: '01',
    label: 'About Trevyk',
    shortLabel: 'About',
    subtitle: 'Company introduction, purpose and leadership',
    pdfPages: '03–05',
  },
  {
    id: 'chapter-02-challenges',
    number: '02',
    label: 'Challenges & Solutions',
    shortLabel: 'Challenges',
    subtitle: 'Business challenges and our solution ecosystem',
    pdfPages: '06–07',
  },
  {
    id: 'chapter-03-services',
    number: '03',
    label: 'Services & Capabilities',
    shortLabel: 'Services',
    subtitle: 'Software, web, AI, automation, design, growth and infrastructure',
    pdfPages: '08–14',
  },
  {
    id: 'chapter-04-industries',
    number: '04',
    label: 'Industries & Use Cases',
    shortLabel: 'Industries',
    subtitle: 'Target industries and practical solutions',
    pdfPages: '15–16',
  },
  {
    id: 'chapter-05-selected-work',
    number: '05',
    label: 'Selected Work',
    shortLabel: 'Work',
    subtitle: 'KIDUART and AGL Creatives',
    pdfPages: '17–22',
  },
  {
    id: 'chapter-06-innovation',
    number: '06',
    label: 'Product Innovation',
    shortLabel: 'Innovation',
    subtitle: 'Ongoing development',
    pdfPages: '23',
  },
  {
    id: 'chapter-07-technology',
    number: '07',
    label: 'Technology & Engineering',
    shortLabel: 'Technology',
    subtitle: 'Technology stack and engineering standards',
    pdfPages: '24–25',
  },
  {
    id: 'chapter-08-delivery',
    number: '08',
    label: 'Delivery & Collaboration',
    shortLabel: 'Delivery',
    subtitle: 'Process, support, engagement models and why Trevyk',
    pdfPages: '26–29',
  },
  {
    id: 'chapter-09-complimentary',
    number: '09',
    label: 'Complimentary Business Services',
    shortLabel: 'Free Audits',
    subtitle: 'Free audits and AI demonstration',
    pdfPages: '30',
  },
  {
    id: 'chapter-10-contact',
    number: '10',
    label: 'Contact',
    shortLabel: 'Contact',
    subtitle: 'Start the conversation',
    pdfPages: '31',
  },
];

export const HERO_DATA = {
  brandName: 'Trevyk Technologies',
  eyebrow: 'Company Portfolio & Capabilities',
  headline: 'Turning Vision Into Progress.',
  subheadline: 'Building purposeful technology solutions for evolving businesses.',
  disciplines: ['Software', 'Intelligence', 'Design', 'Digital Growth'],
  intro:
    'Established in September 2026, Trevyk Technologies connects business objectives with purposeful software engineering, artificial intelligence, design, and digital growth.',
  primaryCta: 'Explore Our Work',
  secondaryCta: 'Discuss Your Project',
  websiteDisplay: 'www.trevyk.in',
  websiteUrl: 'https://www.trevyk.in',
  heroImage: '/images/hero-trevyk-sculpture.jpg',
  heroImageAlt:
    'Trevyk Technologies architectural 3D sculpture featuring balanced plum geometric pillars, brushed metallic ring, and luminous sphere',
};

export const ABOUT_DATA = {
  chapterTitle: 'About Trevyk',
  introEyebrow: 'Who We Are',
  introHeading: 'Technology That Earns Its Keep.',
  introLead: 'Clearer growth paths, built around the way your business works.',
  paragraphs: [
    'Trevyk Technologies partners with schools and businesses that want clearer growth paths. We start with the real problem, then bring together websites, software, search and campaigns, and practical AI to move it forward.',
    'The work can mean getting found by the right people, turning enquiries into action, simplifying day-to-day operations, or applying AI where it genuinely helps. The mix is shaped around how your organisation works, not a fixed package.',
  ],
  visualImage: '/illustrations/about-trevyk-pillars.jpg',
  visualAlt: 'Balanced architectural pillars and sphere illustrating connected business technology',
  visualCaption: 'One technology partner. Multiple business possibilities.',
  confirmedMeta: [
    {
      label: 'Delivery Model',
      value: 'Remote-first collaboration',
      isConfirmed: true,
    },
  ] as ConfigurableField[],
  /**
   * Configurable unconfirmed company fields from PDF Page 3.
   * Set isConfirmed: true and supply real values to display them.
   */
  configurableMeta: {
    headquarters: {
      label: 'Headquarters',
      value: '',
      isConfirmed: false,
    },
    serviceCoverage: {
      label: 'Service Coverage',
      value: '',
      isConfirmed: false,
    },
  },
  purposeEyebrow: 'What Drives Us',
  purposeHeading: 'Turning Ideas Into Real Progress.',
  vision:
    'To make purposeful technology accessible to schools and businesses, helping them grow with systems that fit how they work.',
  mission:
    'To deliver practical, reliable software, digital growth support and intelligent automation that address real business challenges.',
};

export const SOLUTION_PILLARS: SolutionPillar[] = [
  {
    number: '01',
    title: 'Software & Product Engineering',
    summary: 'Build systems around your operations.',
    targetServiceId: 'service-software-engineering',
    addressesChallenges: ['Disconnected Systems', 'Scaling Limitations'],
  },
  {
    number: '02',
    title: 'AI & Intelligent Automation',
    summary: 'Simplify repetitive workflows.',
    targetServiceId: 'service-ai',
    addressesChallenges: ['Manual Operations', 'Underutilized Data'],
  },
  {
    number: '03',
    title: 'Design & Creative Experiences',
    summary: 'Improve usability and brand communication.',
    targetServiceId: 'service-design',
    addressesChallenges: ['Complex Workflows', 'Weak Digital Presence'],
  },
  {
    number: '04',
    title: 'Digital Marketing & Growth',
    summary: 'Strengthen discovery and customer engagement.',
    targetServiceId: 'service-marketing',
    addressesChallenges: ['Weak Digital Presence'],
  },
  {
    number: '05',
    title: 'Technology & Infrastructure',
    summary: 'Support reliable digital operations.',
    targetServiceId: 'service-infrastructure',
    addressesChallenges: ['Scaling Limitations', 'Disconnected Systems'],
  },
];

export const CORE_PRINCIPLES: CorePrinciple[] = [
  {
    number: '01',
    title: 'Business First',
    description: 'Understand the challenge, the users and the goals before defining the solution.',
  },
  {
    number: '02',
    title: 'Purposeful Innovation',
    description: 'Use technology and AI where they create clear, practical value.',
  },
  {
    number: '03',
    title: 'Transparency',
    description: 'Keep scope, decisions and progress clear throughout delivery.',
  },
  {
    number: '04',
    title: 'Continuous Evolution',
    description: 'Build reliable foundations that can improve as needs change.',
  },
];

/**
 * Configurable Founders & Leadership records (PDF Page 5).
 * Entries with isConfirmed: false are hidden from the rendered page until
 * confirmed details are provided.
 */
export const DEFAULT_FOUNDERS: FounderProfile[] = [
  {
    id: 'founder-01',
    name: '',
    designation: '',
    biography: '',
    responsibilities: [],
    linkedinUrl: '',
    isConfirmed: false,
  },
  {
    id: 'founder-02',
    name: '',
    designation: '',
    biography: '',
    responsibilities: [],
    linkedinUrl: '',
    isConfirmed: false,
  },
];

export const BUSINESS_CHALLENGES: BusinessChallenge[] = [
  {
    id: 'manual-operations',
    title: 'Manual Operations',
    description: 'Repetitive work and inefficient processes.',
    iconKey: 'manual',
    solvedByPillars: ['02'],
  },
  {
    id: 'disconnected-systems',
    title: 'Disconnected Systems',
    description: 'Fragmented information and limited visibility.',
    iconKey: 'disconnected',
    solvedByPillars: ['01', '05'],
  },
  {
    id: 'weak-digital-presence',
    title: 'Weak Digital Presence',
    description: 'Missed discovery and enquiry opportunities.',
    iconKey: 'presence',
    solvedByPillars: ['03', '04'],
  },
  {
    id: 'complex-workflows',
    title: 'Complex Workflows',
    description: 'Difficult coordination across teams.',
    iconKey: 'workflows',
    solvedByPillars: ['03', '01'],
  },
  {
    id: 'underutilized-data',
    title: 'Underutilized Data',
    description: 'Limited operational insights.',
    iconKey: 'data',
    solvedByPillars: ['02'],
  },
  {
    id: 'scaling-limitations',
    title: 'Scaling Limitations',
    description: 'Existing systems unable to adapt to growth.',
    iconKey: 'scaling',
    solvedByPillars: ['01', '05'],
  },
];

export const SERVICE_CATEGORIES: ServiceCategory[] = [
  {
    id: 'service-software-engineering',
    number: '01',
    title: 'Software & Product Engineering',
    eyebrow: 'Build Better Systems',
    headline: 'Software That Works the Way Your Business Does.',
    lead: 'Custom-built applications designed around your operations, users and business goals.',
    theme: 'dark',
    illustrationSrc: '/illustrations/software-engineering.jpg',
    illustrationAlt: 'Modular 3D architectural blocks symbolizing custom software engineering',
    services: [
      {
        number: '01',
        title: 'Custom Software Development',
        description:
          'Applications built around your processes, user roles and business rules, replacing manual steps and disconnected tools.',
      },
      {
        number: '02',
        title: 'SaaS Product Development',
        description:
          'Product foundations for software sold as a service: user accounts, roles, tenant separation and room for new features.',
      },
      {
        number: '03',
        title: 'ERP & Management Systems',
        description:
          'Centralized modules for records, scheduling, finance and HR, so teams work from one source of information.',
      },
      {
        number: '04',
        title: 'Business Dashboards',
        description:
          'Role-based views of operational data that make status, workloads and trends visible without manual reporting.',
      },
      {
        number: '05',
        title: 'Customer & Employee Portals',
        description:
          'Secure self-service portals where customers, staff or partners access the information and actions relevant to them.',
      },
      {
        number: '06',
        title: 'API & System Integrations',
        description:
          'REST API development and third-party integrations, so data moves between applications without re-entry.',
      },
    ],
    businessValue: 'Simplify operations. Improve visibility. Support future growth.',
    tagsLabel: 'Core Focus',
    tags: ['Custom Software', 'SaaS', 'ERP', 'APIs', 'Business Applications'],
  },
  {
    id: 'service-web-mobile',
    number: '02',
    title: 'Web & Mobile Development',
    eyebrow: 'Build Your Digital Presence',
    headline: 'Digital Experiences Built for Every Screen.',
    lead: 'Responsive websites and applications that connect businesses with their audiences.',
    theme: 'light',
    illustrationSrc: '/illustrations/web-mobile-devices.jpg',
    illustrationAlt: 'Desktop, tablet, and mobile screens illustrating responsive web and mobile development',
    businessValue: 'A stronger digital presence and more accessible business experiences.',
    services: [
      {
        number: '01',
        title: 'Custom Websites',
        description:
          'Business and corporate websites, landing pages, product catalogues and portfolio platforms, structured for clear navigation and enquiries.',
      },
      {
        number: '02',
        title: 'Web Applications',
        description:
          'Booking systems, dashboards, customer portals and internal business tools, built on maintainable component architecture.',
      },
      {
        number: '03',
        title: 'Mobile Applications',
        description:
          'Android and iOS app development using cross-platform technology, designed around customer, staff or field workflows and connected to your existing systems.',
      },
    ],
    tagsLabel: 'Development Priorities',
    tags: ['Responsive Design', 'Performance', 'Accessibility', 'Usability', 'Maintainability'],
  },
  {
    id: 'service-ai',
    number: '03',
    title: 'Artificial Intelligence',
    eyebrow: 'Applied Intelligence',
    headline: 'Make Intelligence Part of Your Business.',
    lead: 'Practical AI solutions designed around real operational requirements.',
    theme: 'dark',
    illustrationSrc: '/illustrations/artificial-intelligence.jpg',
    illustrationAlt: 'Translucent luminous ribbons flowing around a central orb representing applied artificial intelligence',
    services: [
      {
        number: '01',
        title: 'Custom AI Agents',
        description:
          'Agents that complete multi-step tasks — gathering information, drafting responses, updating records — within defined permissions.',
      },
      {
        number: '02',
        title: 'Generative AI',
        description:
          'Drafting, summarizing and transforming business content such as replies, descriptions and reports, with review steps set by each project’s requirements.',
      },
      {
        number: '03',
        title: 'LLM Applications',
        description:
          'Language-model features inside products: search, question answering, classification and conversational interfaces.',
      },
      {
        number: '04',
        title: 'AI Copilots',
        description:
          'In-app assistants that give employees contextual answers, guidance and suggested next steps while they work.',
      },
      {
        number: '05',
        title: 'AI Integrations',
        description:
          'Connecting AI capabilities to existing applications, databases and workflows through APIs.',
      },
      {
        number: '06',
        title: 'Machine Learning',
        description:
          'Data-driven models such as prediction and classification, explored where your data supports them.',
      },
    ],
    closingNote:
      'AI designed around business value, with review and approval steps matched to each project.',
    tagsLabel: 'Capabilities',
    tags: ['AI Agents', 'LLMs', 'Generative AI', 'Machine Learning', 'AI Integration'],
  },
  {
    id: 'service-automation',
    number: '04',
    title: 'Automation & Knowledge Systems',
    eyebrow: 'Work Smarter',
    headline: 'Less Repetition. More Meaningful Work.',
    lead: 'Connect business knowledge, applications and workflows through intelligent automation.',
    theme: 'light',
    knowledgeSteps: [
      {
        number: '01',
        title: 'Your Documents & Data',
        description: 'Policies, manuals, records and forms: the knowledge your business already holds.',
      },
      {
        number: '02',
        title: 'Document Intelligence',
        description: 'Reads documents and pulls out the key details in a structured, usable form.',
      },
      {
        number: '03',
        title: 'Embeddings & Vector Retrieval',
        description:
          'Indexes content by meaning, so related information is found even when the wording differs.',
      },
      {
        number: '04',
        title: 'RAG (Retrieval-Augmented Generation)',
        description: 'Finds the most relevant passages first, then writes an answer based on them.',
      },
      {
        number: '05',
        title: 'Tool Calling',
        description:
          'Lets the assistant act in connected systems, with approval steps where your process requires them.',
        isHighlighted: true,
      },
    ],
    services: [
      {
        number: '01',
        title: 'Workflow Automation',
        description:
          'Rule-based workflows and integrations that handle repetitive steps such as data entry, notifications and approvals.',
      },
      {
        number: '02',
        title: 'Private Knowledge Assistants',
        description:
          'Assistants that answer from your own documents, policies and manuals, using retrieval to keep responses grounded.',
      },
      {
        number: '03',
        title: 'Document Intelligence',
        description:
          'Extracting fields and structure from documents such as forms and invoices into usable, structured data.',
      },
      {
        number: '04',
        title: 'Operational AI Assistants',
        description:
          'Support for customer service, internal operations and employee help desks, with approval steps where the process requires them.',
      },
    ],
    businessValue: 'Reduce unnecessary manual effort and make business information easier to access.',
  },
  {
    id: 'service-design',
    number: '05',
    title: 'Design & Creative Experiences',
    eyebrow: 'Design With Intention',
    headline: 'Make Every Digital Interaction Count.',
    lead: 'Thoughtful design that connects business identity with user expectations.',
    theme: 'light',
    hasDesignSpecimen: true,
    services: [
      {
        number: '01',
        title: 'UI/UX Design',
        description:
          'User journeys, wireframes, interface design and interactive prototypes, validated before development begins.',
      },
      {
        number: '02',
        title: 'Design Systems',
        description:
          'Reusable components, typography and colour tokens that keep products consistent and faster to extend.',
      },
      {
        number: '03',
        title: 'Digital Brand Experiences',
        description:
          'Consistent visual communication across websites, social channels and other digital touchpoints.',
      },
      {
        number: '04',
        title: 'Video, Scripts & Explainers',
        description:
          'Product walkthroughs, explainer scripts and digital content planning that make offerings easy to understand.',
      },
    ],
    tagsLabel: 'Disciplines',
    tags: ['UI/UX', 'Prototyping', 'Design Systems', 'Visual Storytelling', 'Creative Content'],
  },
  {
    id: 'service-marketing',
    number: '06',
    title: 'Digital Marketing & Growth',
    eyebrow: 'Grow With Direction',
    headline: 'Be Visible. Be Relevant. Be Discoverable.',
    lead: 'Digital growth strategies aligned with your audience and business objectives.',
    theme: 'dark',
    illustrationSrc: '/illustrations/digital-growth.jpg',
    illustrationAlt: 'Ascending plum architectural steps with a continuous ribbon symbolizing digital growth',
    services: [
      {
        number: '01',
        title: 'Search Engine Optimization',
        description:
          'Technical SEO audits, on-page optimization, keyword research and site-structure improvements for search visibility.',
      },
      {
        number: '02',
        title: 'Digital Marketing & Campaigns',
        description:
          'Audience-focused campaigns, landing page strategy and performance monitoring against agreed goals.',
      },
      {
        number: '03',
        title: 'Social Media Management',
        description:
          'Content calendars, profile optimization, brand communication and engagement planning across channels.',
      },
      {
        number: '04',
        title: 'Modern Search Readiness',
        description:
          'Structured content and schema that help your business appear in traditional search, answer engines and AI-assisted discovery.',
      },
    ],
    businessValue: 'Support relevant discovery, audience engagement and enquiry opportunities.',
    searchTerms: [
      {
        acronym: 'SEO',
        fullName: 'Search Engine Optimization',
        description: 'Improving how your website ranks in search results.',
      },
      {
        acronym: 'AEO',
        fullName: 'Answer Engine Optimization',
        description:
          'Structuring content so it can appear as direct answers, such as featured snippets and voice responses.',
      },
      {
        acronym: 'GEO',
        fullName: 'Generative Engine Optimization',
        description: 'Presenting clear, credible content that AI assistants can find and reference.',
      },
      {
        acronym: 'SXO',
        fullName: 'Search Experience Optimization',
        description: 'Improving the on-page experience so search visits turn into enquiries.',
      },
    ],
  },
  {
    id: 'service-infrastructure',
    number: '07',
    title: 'Technology & Infrastructure',
    eyebrow: 'Build on Strong Foundations',
    headline: 'Reliable Technology Behind Every Experience.',
    lead: 'Engineering foundations designed to support secure and maintainable digital solutions.',
    theme: 'light',
    services: [
      {
        number: '01',
        title: 'Cloud & DevOps',
        description:
          'Deployment pipelines, environment setup, infrastructure planning and controlled release management.',
      },
      {
        number: '02',
        title: 'Security & Data Protection',
        description:
          'Authentication, role-based permissions, secure data handling and security-conscious application design.',
      },
      {
        number: '03',
        title: 'IT Consulting & Advisory',
        description:
          'Technology selection, architecture planning and practical digital transformation guidance.',
      },
      {
        number: '04',
        title: 'System Integrations',
        description:
          'API connectivity, third-party service integration and structured data exchange between systems.',
      },
    ],
    tagsLabel: 'Foundations',
    tags: ['Cloud', 'DevOps', 'CI/CD', 'Security', 'Consulting', 'Integrations'],
    infrastructureLayers: [
      {
        name: 'Experiences',
        details: 'Web · Mobile · Portals',
        tone: 'lightest',
      },
      {
        name: 'Applications & APIs',
        details: 'Business logic · Integrations',
        tone: 'soft',
      },
      {
        name: 'Data',
        details: 'Databases · Structured exchange',
        tone: 'muted',
      },
      {
        name: 'Cloud & DevOps',
        details: 'Deployment · CI/CD · Releases',
        tone: 'deep',
      },
    ],
    infrastructureCrossCuttingLabel: 'Security & Access',
    infrastructureCaption: 'Conceptual layers — each solution is planned around its own requirements.',
  },
];

export const TARGET_INDUSTRIES: IndustryItem[] = [
  {
    number: '01',
    name: 'Education & Institutions',
    description: 'School ERP, academic workflows and AI assistants.',
    experienceNote: 'KIDUART · proprietary product',
    experienceType: 'proprietary-live',
  },
  {
    number: '02',
    name: 'Printing & Packaging',
    description: 'Product catalogues, quotation enquiries and brand-led business websites.',
    experienceNote: 'AGL Creatives · client project',
    experienceType: 'client-live',
  },
  {
    number: '03',
    name: 'Interior & Architecture',
    description: 'Project showcases, client portals and quotation workflows.',
  },
  {
    number: '04',
    name: 'Beauty & Wellness',
    description: 'Appointment systems, service websites and digital visibility.',
  },
  {
    number: '05',
    name: 'Manufacturing & Industrial',
    description: 'Inventory workflows, operational systems and automation.',
  },
  {
    number: '06',
    name: 'Marketing & Technology Agencies',
    description: 'White-label engineering and technical partnerships.',
  },
  {
    number: '07',
    name: 'Sports & Academies',
    description: 'Memberships, scheduling and academy operations.',
    experienceNote: 'Product in development',
    experienceType: 'in-development',
  },
];

export const CONFIRMED_INDUSTRY_EXPERIENCE = [
  {
    industry: 'Education',
    detail: 'KIDUART — proprietary product, live',
  },
  {
    industry: 'Printing & Packaging',
    detail: 'AGL Creatives — client website, live',
  },
];

export const USE_CASE_MAPPINGS: UseCaseMapping[] = [
  {
    requirement: 'Establish an online presence',
    solution: 'Corporate website',
  },
  {
    requirement: 'Showcase products and services',
    solution: 'Digital product catalogue',
  },
  {
    requirement: 'Manage business operations',
    solution: 'Custom ERP or management system',
  },
  {
    requirement: 'Simplify appointment management',
    solution: 'Booking application',
  },
  {
    requirement: 'Improve customer communication',
    solution: 'AI-powered support assistant',
  },
  {
    requirement: 'Access internal business knowledge',
    solution: 'Private RAG assistant',
  },
  {
    requirement: 'Connect existing applications',
    solution: 'API and workflow automation',
  },
  {
    requirement: 'Improve online discovery',
    solution: 'SEO and digital growth strategy',
  },
];

export const KIDUART_CASE_STUDY = {
  id: 'case-study-kiduart',
  name: 'KIDUART',
  tagline: 'Orchestrating Smart Kid Aura',
  category: 'Proprietary Product / Education Technology',
  status: 'Live Proprietary SaaS Product',
  headline: 'A Connected Ecosystem for Modern School Management.',
  challenge:
    'Schools often manage academic, administrative and operational activities through disconnected registers, spreadsheets and communication channels.',
  solution:
    'KIDUART is a cloud-based school ERP designed to centralize school operations through a structured, role-based digital platform.',
  scope: [
    'Product Planning',
    'UI/UX',
    'Frontend Engineering',
    'Backend Engineering',
    'Deployment',
  ],
  stack: ['Next.js', 'TypeScript', 'Node.js', 'MongoDB'],
  websiteUrl: 'https://www.kiduart.com',
  websiteDisplay: 'www.kiduart.com',
  logoSrc: '/projects/kiduart-logo.jpg',
  visualSrc: '/projects/kiduart-erp-hero.png',
  visualAlt:
    'KIDUART School ERP hero screen showing its school management platform for Indian schools',
  architectureSrc: '/projects/kiduart-architecture.jpg',
  architectureAlt: 'Modular layered SaaS platform stack representation',
  capabilitiesHeading: 'One Platform. A Connected School.',
  capabilitiesLead:
    'Structured workflows for academic, administrative and operational management — each module shares one role-based platform.',
  capabilities: [
    {
      number: '01',
      title: 'Student Management',
      description: 'Admissions, enrolment and student records.',
      iconKey: 'student',
    },
    {
      number: '02',
      title: 'Academic Management',
      description: 'Academic setup, timetables and examinations.',
      iconKey: 'academic',
    },
    {
      number: '03',
      title: 'Attendance',
      description: 'Student, teacher and staff attendance workflows.',
      iconKey: 'attendance',
    },
    {
      number: '04',
      title: 'Finance Management',
      description: 'Fee management and financial workflows.',
      iconKey: 'finance',
    },
    {
      number: '05',
      title: 'Human Resources',
      description: 'Teacher and staff management.',
      iconKey: 'hr',
    },
    {
      number: '06',
      title: 'Access Management',
      description: 'Role-based permissions and tenant-aware access.',
      iconKey: 'access',
    },
    {
      number: '07',
      title: 'Communication & Reporting',
      description: 'Connected information workflows.',
      iconKey: 'communication',
    },
    {
      number: '08',
      title: 'AI-Enabled Assistance',
      description: 'Intelligent assistance within the product ecosystem.',
      iconKey: 'ai',
    },
  ] as KiduartCapability[],
  engineeringHighlights: [
    'Multi-Tenant Architecture',
    'Role-Based Access',
    'Modular Workflows',
    'Responsive Interfaces',
  ],
  engineeringHeading: 'Engineering a Connected SaaS Platform.',
  engineeringLead:
    'Complex operational requirements translated into structured, practical product experiences.',
  engineeringPoints: [
    {
      number: '01',
      capability: 'Multi-Tenant SaaS',
      howItWorks: 'One platform serves multiple institutions, each with its own workspace.',
      whyItMatters: 'New institutions can be onboarded without separate installations.',
    },
    {
      number: '02',
      capability: 'Modular Workflows',
      howItWorks: 'Academic and administrative functions are organized as distinct modules.',
      whyItMatters: 'Institutions use the areas they need; the product grows module by module.',
    },
    {
      number: '03',
      capability: 'Role-Based Access',
      howItWorks: 'Interfaces and permissions are aligned with each user’s role.',
      whyItMatters: 'People see the information and actions relevant to their responsibilities.',
    },
    {
      number: '04',
      capability: 'Responsive Architecture',
      howItWorks: 'Interfaces adapt across desktop, tablet and mobile screens.',
      whyItMatters: 'Users can work from the device available to them.',
    },
    {
      number: '05',
      capability: 'AI-Enabled Capabilities',
      howItWorks: 'Intelligent assistance built into the product ecosystem.',
      whyItMatters: 'Support for everyday tasks within the same platform.',
    },
  ] as KiduartEngineeringPoint[],
  codebaseNote: 'A typed codebase that is easier to maintain and extend.',
};

export const AGL_CASE_STUDY = {
  id: 'case-study-agl',
  name: 'AGL Creatives',
  tagline: 'DESIGN. PRINT. PACK.',
  category: 'Client Project / Web Development',
  status: 'Live Client Website',
  headline: 'A digital showcase for a packaging and printing business.',
  challenge:
    'Presenting diverse packaging products and services through an organized, professional digital experience.',
  solution:
    'A responsive business website designed to support product discovery, service communication and quotation enquiries.',
  scope: [
    'Website Design',
    'Frontend Development',
    'Content Architecture',
    'Product Catalogue',
    'Responsive Layouts',
  ],
  atAGlance: [
    { label: 'Client', value: 'AGL Creatives' },
    { label: 'Industry', value: 'Printing & Packaging' },
    { label: 'Engagement', value: 'Client Project' },
    { label: 'Technology Stack', value: 'Next.js · TypeScript' },
    { label: 'Status', value: 'Live Client Website' },
    { label: 'Website', value: 'www.aglcreatives.in' },
  ],
  websiteUrl: 'https://www.aglcreatives.in',
  websiteDisplay: 'www.aglcreatives.in',
  logoSrc: '/projects/agl-logo.jpg',
  heroScreenshotSrc: '/projects/agl-hero-screenshot.jpg',
  heroScreenshotAlt:
    'AGL Creatives live website hero showcasing custom printed packaging boxes and quote enquiry navigation',
  journeyHeading: 'Making a Diverse Product Catalogue Easier to Explore.',
  journeyLead: 'Connecting visual brand presentation with structured product discovery.',
  journeyFlow: [
    'Homepage',
    'Product Catalogue',
    'Category',
    'Subcategory',
    'Product Details',
    'Quotation CTA',
  ],
  journeyClosing: 'Designed to support both product exploration and business communication.',
  journeyStages: [
    {
      number: '01',
      title: 'Product Catalogue',
      description: 'Organized product families.',
      screenshotSrc: '/projects/agl-catalogue-home.jpg',
      screenshotAlt: 'AGL Creatives product catalogue overview with organized packaging families',
      cropPosition: 'upper',
    },
    {
      number: '02',
      title: 'Category Navigation',
      description: 'Clear grouping of packaging offerings.',
      screenshotSrc: '/projects/agl-boxes-category.jpg',
      screenshotAlt: 'AGL Creatives available boxes category navigation screen',
      cropPosition: 'upper',
    },
    {
      number: '03',
      title: 'Subcategory Navigation',
      description: 'Exploration of specific packaging formats.',
      screenshotSrc: '/projects/agl-mailer-subcategory.jpg',
      screenshotAlt: 'AGL Creatives mailer boxes subcategory formats screen',
      cropPosition: 'upper',
    },
    {
      number: '04',
      title: 'Product Details',
      description: 'Features, applications and technical specifications.',
      screenshotSrc: '/projects/agl-product-details.jpg',
      screenshotAlt: 'AGL Creatives Roll End Tuck Top product detail features and specifications',
      cropPosition: 'upper',
    },
    {
      number: '05',
      title: 'Quotation Journey',
      description: 'Direct access to business enquiries.',
      screenshotSrc: '/projects/agl-product-details.jpg',
      screenshotAlt: 'AGL Creatives quotation enquiry call-to-action and technical specifications',
      cropPosition: 'lower',
    },
  ] as AglJourneyStage[],
};

export const ONGOING_INITIATIVES: OngoingInitiative[] = [
  {
    id: 'sports-academy-software',
    number: '01',
    statusLabel: 'Proprietary Product · In Development',
    title: 'Sports Academy Management Software',
    description:
      'A proprietary product initiative focused on simplifying sports academy operations through a centralized digital management platform.',
    illustrationSrc: '/images/Sports-Academy-Management.png',
    illustrationAlt:
      'Architectural sports track and gates illustrating the upcoming Sports Academy Management Software',
    capabilities: [
      'Memberships',
      'Enrolment',
      'Batch Management',
      'Coaches',
      'Scheduling',
      'Attendance',
    ],
  },
  {
    id: 'confidential-engagements',
    number: '02',
    statusLabel: 'In Development · Confidential',
    title: 'Confidential Client Engagements',
    description:
      'Trevyk is also working on client projects that are currently under development and have not been approved for public disclosure.',
    illustrationSrc: '/illustrations/confidential-engagements.jpg',
    illustrationAlt:
      'Translucent glass spiral around a geometric monolith representing confidential client engagements',
    confidentialityNote:
      'Project identities, interfaces and business requirements remain confidential.',
  },
];

export const CONFIRMED_TECHNOLOGIES: ConfirmedTechItem[] = [
  {
    name: 'Next.js',
    role: 'Web application framework',
    usedIn: 'KIDUART · AGL Creatives',
    shortCode: 'N',
  },
  {
    name: 'TypeScript',
    role: 'Typed programming language',
    usedIn: 'KIDUART · AGL Creatives',
    shortCode: 'TS',
  },
  {
    name: 'Node.js',
    role: 'Server-side runtime and APIs',
    usedIn: 'KIDUART',
    shortCode: 'JS',
  },
  {
    name: 'MongoDB',
    role: 'Database',
    usedIn: 'KIDUART',
    shortCode: 'DB',
  },
];

export const BROADER_CAPABILITIES: CapabilityGroup[] = [
  {
    category: 'Frontend',
    items: ['React', 'JavaScript', 'Tailwind CSS'],
  },
  {
    category: 'Backend & APIs',
    items: ['REST APIs', 'Next.js Route Handlers'],
  },
  {
    category: 'Data',
    items: ['PostgreSQL', 'MongoDB'],
  },
  {
    category: 'AI Systems',
    items: ['LLM APIs', 'RAG', 'Embeddings', 'Vector Search'],
  },
  {
    category: 'AI Orchestration',
    items: ['LangChain', 'LangGraph'],
  },
  {
    category: 'Cloud & Delivery',
    items: ['Cloud Hosting', 'CI/CD'],
  },
  {
    category: 'Architecture',
    items: ['Multi-Tenant Systems', 'Modular Applications'],
  },
];

export const ENGINEERING_STANDARDS: EngineeringStandard[] = [
  {
    number: '01',
    title: 'TypeScript & Typed Code',
    description:
      'TypeScript and shared coding conventions help catch errors early and keep the codebase readable as it grows.',
  },
  {
    number: '02',
    title: 'Structured Code Reviews',
    description:
      'Changes are reviewed before they are merged, keeping quality and consistency across the codebase.',
  },
  {
    number: '03',
    title: 'Testing & Acceptance Reviews',
    description:
      'Functional testing during development, followed by an acceptance review with you before release.',
  },
  {
    number: '04',
    title: 'Staged Deployments',
    description:
      'Releases move through planned stages, so changes reach users in a controlled, predictable way.',
  },
  {
    number: '05',
    title: 'Documentation & Handover',
    description:
      'Technical documentation and a structured handover, so your team understands what was built.',
  },
  {
    number: '06',
    title: 'Modular Architecture',
    description:
      'Features organized into distinct modules, so new capabilities can be added without reworking the whole system.',
  },
  {
    number: '07',
    title: 'Reusable Components',
    description:
      'Shared interface and logic components that keep experiences consistent and reduce duplicated work.',
  },
  {
    number: '08',
    title: 'Security by Design',
    description:
      'Authentication, role-based permissions and controlled access considered from the start.',
  },
];

export const DELIVERY_STAGES: DeliveryStage[] = [
  {
    number: '01',
    title: 'Discovery & Scope',
    description: 'Understand your requirements, users, challenges and objectives.',
    outcome: 'A shared understanding of scope and priorities.',
  },
  {
    number: '02',
    title: 'Solution Agreement',
    description: 'Define deliverables, milestones, responsibilities and scope.',
    outcome: 'An agreed plan before development begins.',
  },
  {
    number: '03',
    title: 'Design & Development',
    description: 'Design and build in increments, with regular reviews and feedback.',
    outcome: 'Working features you can review as they are built.',
  },
  {
    number: '04',
    title: 'Validation & Controlled Release',
    description: 'Testing and acceptance review, followed by a staged deployment.',
    outcome: 'A release you have reviewed and approved.',
  },
  {
    number: '05',
    title: 'Operate & Evolve',
    description: 'Documentation, handover, support and planned improvements as agreed.',
    outcome: 'A documented solution and a clear path forward.',
    isFinal: true,
  },
];

export const SUPPORT_PILLARS: SupportPillar[] = [
  {
    number: '01',
    title: 'Post-launch Support',
    description: 'Technical assistance and issue resolution based on agreed scope.',
  },
  {
    number: '02',
    title: 'Continuous Improvements',
    description: 'Feature and interface enhancements.',
  },
  {
    number: '03',
    title: 'Maintenance',
    description: 'Planned updates and maintenance arrangements where agreed.',
  },
  {
    number: '04',
    title: 'Knowledge Handover',
    description: 'Relevant documentation and source-code handover according to project terms.',
  },
];

export const ENGAGEMENT_MODELS: EngagementModel[] = [
  {
    number: '01',
    model: 'Project-Based Development',
    howItWorks: 'A defined scope, agreed deliverables and a fixed delivery plan.',
    bestFor: 'Clearly scoped websites, applications and systems.',
  },
  {
    number: '02',
    model: 'Phased Product Development',
    howItWorks: 'Incremental development, with features released in planned phases.',
    bestFor: 'New products and platforms that will grow over time.',
  },
  {
    number: '03',
    model: 'White-Label Development',
    howItWorks: 'Scoped delivery under your brand, for your clients.',
    bestFor: 'Agencies and consultancies offering development services.',
  },
  {
    number: '04',
    model: 'Agency Collaboration',
    howItWorks: 'Technical support alongside your team on agency-led projects.',
    bestFor: 'Agencies that need engineering or AI capacity.',
  },
  {
    number: '05',
    model: 'AI & Automation Pilot',
    howItWorks: 'Discovery and a working prototype first, then staged implementation.',
    bestFor: 'Teams exploring AI or automation before a full rollout.',
  },
  {
    number: '06',
    model: 'Ongoing Digital Growth',
    howItWorks: 'Website, search and marketing initiatives on a continuing basis.',
    bestFor: 'Businesses building visibility and enquiries over time.',
  },
];

export const WHY_TREVYK_REASONS: WhyTrevykReason[] = [
  {
    number: '01',
    title: 'One Partner, Fewer Hand-offs',
    description:
      'Engineering, AI, design and digital growth from one team, so your project is not split across separate vendors.',
  },
  {
    number: '02',
    title: 'Product-Building Experience',
    description:
      'We build and run our own SaaS product, KIDUART, and bring that product thinking to client work.',
  },
  {
    number: '03',
    title: 'Built Around Your Workflows',
    description:
      'Solutions shaped to how your business operates, instead of forcing your process into a template.',
  },
  {
    number: '04',
    title: 'Practical, Business-Focused AI',
    description:
      'AI applied to specific workflows, with review and approval steps defined by each project’s requirements.',
  },
  {
    number: '05',
    title: 'Clear, Milestone-Based Delivery',
    description:
      'Agreed scope, milestones and incremental progress you can review throughout the project.',
  },
  {
    number: '06',
    title: 'Flexible Ways to Engage',
    description:
      'Project-based, phased, white-label or agency collaboration, structured around your needs.',
  },
];

export const COMPLIMENTARY_OFFERS: ComplimentaryOffer[] = [
  {
    number: '01',
    badge: 'Offer 01',
    title: 'Free Website & SEO Audit',
    bestFor: 'Businesses with an existing website',
    description:
      'Identify opportunities to improve your website experience, search readiness and enquiry journey.',
    includes: [
      'Website Review',
      'Mobile Experience',
      'SEO Assessment',
      'Actionable Recommendations',
    ],
    ctaLabel: 'Request Your Free Audit',
    illustrationSrc: '/illustrations/website-seo-audit.jpg',
    illustrationAlt: 'Architectural glass lens and frame representing website and SEO assessment',
    enquirySubject: 'Free Website & SEO Audit Request',
  },
  {
    number: '02',
    badge: 'Offer 02',
    title: 'Free Business Automation & Growth Audit',
    bestFor: 'Teams with manual or repetitive processes',
    description:
      'Explore operational challenges, repetitive workflows and potential digital growth opportunities.',
    includes: [
      'Business Discovery',
      'Workflow Review',
      'Automation Opportunities',
      'Growth Recommendations',
    ],
    ctaLabel: 'Request Your Growth Audit',
    illustrationSrc: '/illustrations/digital-growth.jpg',
    illustrationAlt: 'Rising architectural steps symbolizing operational automation and digital growth',
    enquirySubject: 'Free Business Automation & Growth Audit Request',
  },
  {
    number: '03',
    badge: 'Offer 03',
    title: 'Free AI Assistant Demo',
    bestFor: 'Teams exploring practical AI',
    description:
      'Discover how a scoped AI assistant could support your business knowledge or operational workflows.',
    includes: ['AI Discovery', 'Knowledge Assistance', 'Workflow Demonstration'],
    ctaLabel: 'Request Your AI Demo',
    illustrationSrc: '/illustrations/artificial-intelligence.jpg',
    illustrationAlt: 'Flowing luminous ribbons around a sphere representing a scoped AI assistant',
    enquirySubject: 'Free AI Assistant Demo Request',
  },
];

export const DEFAULT_CONTACT_DETAILS: CompanyContactDetails = {
  email: 'sales@trevyk.in',
  websiteUrl: 'https://www.trevyk.in',
  websiteDisplay: 'www.trevyk.in',
  linkedinUrl: 'https://www.linkedin.com/company/trevyk-technologies',
  linkedinDisplay: 'linkedin.com/company/trevyk-technologies',
  /**
   * Unconfirmed channels from PDF Page 31.
   * Set isConfirmed: true and supply real values to display them.
   */
  phone: { label: 'Phone / WhatsApp', value: '', isConfirmed: false },
  location: { label: 'Location', value: 'Greater Noida, Uttar Pradesh', isConfirmed: true },
  serviceCoverage: { label: 'Service Coverage', value: 'Greater Noida', isConfirmed: true },
  instagram: { label: 'Instagram', value: 'https://www.instagram.com/', isConfirmed: true },
  youtube: { label: 'YouTube', value: 'https://www.youtube.com/', isConfirmed: true },
  whatsapp: { label: 'WhatsApp Business', value: '', isConfirmed: false },
  otherChannels: { label: 'Other Channels', value: '', isConfirmed: false },
};

export const CONTACT_SECTION_DATA = {
  eyebrow: 'Your Next Step Starts Here',
  headline: "Let's Build Something Meaningful Together.",
  lead: "Whether you're launching a new idea, improving existing systems or exploring intelligent automation, let's discuss what's possible.",
  connectTopics: [
    'New Projects',
    'Business Solutions',
    'Technology Partnerships',
    'Digital Transformation',
  ],
  primaryCta: 'Discuss Your Project',
  qrCodeSrc: '/images/trevyk-qr-code.png',
  qrCodeAlt: 'QR code linking to www.trevyk.in',
  qrCaption: 'Scan to visit www.trevyk.in',
  colophon: 'Trevyk Technologies · Turning Vision Into Progress. · © 2026 Trevyk Technologies',
};
