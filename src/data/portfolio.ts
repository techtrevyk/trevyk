/**
 * Portfolio = shipped / in-progress case studies (client + product builds).
 * Products catalogue (`/our-products`) = what we sell — keep those lanes separate.
 */
export type PortfolioStatus =
  | "live"
  | "under-development"
  | "client"
  | "confidential";

export type PortfolioProject = {
  id: string;
  index: string;
  name: string;
  tagline: string;
  status: PortfolioStatus;
  statusLabel: string;
  /** Meta rail — agency case-study style */
  meta: {
    type: string;
    year: string;
    role: string;
    duration: string;
    stack: string[];
  };
  brief: string;
  approach: string;
  delivered: string[];
  modulesOrScope: string[];
  visualSrc: string;
  visualAlt: string;
  gallery?: { src: string; alt: string }[];
  visualNote?: string;
  liveUrl?: string;
  primaryCta: { label: string; href: string; external?: boolean };
  secondaryCta?: { label: string; href: string; external?: boolean };
  confidential?: boolean;
};

export const PORTFOLIO_INTRO = {
  eyebrow: "Portfolio · Case studies",
  title: "Selected work.",
  lead: "Software and website case studies from Trevyk—school ERP, client sites, and products in build. Each study lists stack, duration, and status. Sellable products stay on Our Products.",
} as const;

/** Visible FAQ — keep in sync with FAQPage JSON-LD on /portfolio. */
export const PORTFOLIO_FAQS = [
  {
    question: "What is on the Trevyk portfolio page?",
    answer:
      "Case studies of shipped and in-progress work: KIDUART school ERP (live on kiduart.com), the AGL Creatives client website, Sports Academy Management (under development), and confidential engagements under NDA. Stack, role, duration, and status are listed on each study.",
  },
  {
    question: "Is the portfolio the same as Our Products?",
    answer:
      "No. /portfolio shows how we built and delivered work. /our-products is the catalogue of products Trevyk sells (KIDUART and Sports Academy in build). Client sites and NDA work appear only on the portfolio.",
  },
  {
    question: "Can I see KIDUART before talking to Trevyk?",
    answer:
      "Yes. Book a demo and explore the live product on kiduart.com. This portfolio page explains the build story; kiduart.com is the product experience.",
  },
  {
    question: "Do you publish every client project?",
    answer:
      "Only with permission. Some engagements stay confidential. We can walk through fit on a discovery call without naming restricted clients.",
  },
] as const;

export const PORTFOLIO_PROJECTS: PortfolioProject[] = [
  {
    id: "kiduart",
    index: "01",
    name: "KIDUART",
    tagline: "Cloud school ERP — Kids’ Smart Aura",
    status: "live",
    statusLabel: "Live product",
    meta: {
      type: "Proprietary product",
      year: "Live",
      role: "Product design & full-stack engineering",
      duration: "Ongoing product (multi-year modules)",
      stack: [
        "React / TypeScript",
        "Node.js",
        "PostgreSQL",
        "Role-based access",
        "Cloud hosting",
      ],
    },
    brief:
      "Indian schools were running the year across spreadsheets, WhatsApp groups, and paper registers—admissions, fees, attendance, exams, and parent updates never shared one record.",
    approach:
      "We built KIDUART as a cloud school management system that follows the real school calendar: enquiry → student profile → classes → attendance → exams → fees → parent communication, with role permissions and audit trails. Product demos and the full journey live on kiduart.com.",
    delivered: [
      "12-step school-year journey in the live product",
      "Admissions pipeline with enquiry → registration",
      "Fees ledger with online + counter payments",
      "Attendance with same-day parent visibility",
      "Exams, report cards, transport, library, HR modules",
      "Parent communication with delivery trail",
    ],
    modulesOrScope: [
      "Admissions",
      "Student records",
      "Attendance",
      "Exams & results",
      "Fees & finance",
      "Parent apps / notices",
      "Transport",
      "Library",
      "HR & payroll",
      "Multi-campus HQ",
    ],
    visualSrc: "/images/portfolio/kiduart-hero.jpg",
    visualAlt:
      "School ERP dashboard on laptop — portfolio visual for KIDUART case study",
    visualNote:
      "Portfolio presentation visual of a school ERP desk (modules match what KIDUART ships). Live product UI and demos: kiduart.com.",
    gallery: [
      {
        src: "/images/portfolio/kiduart-frame.jpg",
        alt: "KIDUART brand frame — school lab and product character from kiduart.com",
      },
      {
        src: "/images/portfolio/kiduart-gallery-campus.jpg",
        alt: "Modern learning campus atmosphere used in KIDUART marketing",
      },
      {
        src: "/images/portfolio/kiduart-gallery-finance.jpg",
        alt: "Fees and payments theme illustration from KIDUART brand set",
      },
    ],
    liveUrl: "https://kiduart.com",
    primaryCta: {
      label: "Open kiduart.com",
      href: "https://kiduart.com",
      external: true,
    },
    secondaryCta: {
      label: "Product page on Trevyk",
      href: "/our-products",
    },
  },
  {
    id: "agl-creatives",
    index: "02",
    name: "AGL Creatives",
    tagline: "Design · Print · Pack — client website",
    status: "client",
    statusLabel: "Client project",
    meta: {
      type: "Client website",
      year: "2025–2026",
      role: "UI/UX, front-end, content structure",
      duration: "Scoped marketing site build",
      stack: ["React", "Vite", "Motion / scroll UX", "Responsive layout"],
    },
    brief:
      "AGL Creatives (Faridabad) needed a public site that sells packaging with purpose—custom boxes, precision print, eco materials, and a clear path to a quote—without a cluttered brochure maze.",
    approach:
      "We structured the story around three disciplines (design, print, pack), product formats, a production process, and enquiry CTAs. Dark premium brand language matches their packaging positioning. Live site: aglcreatives.in.",
    delivered: [
      "Hero + brand trust strip for packaged brands",
      "Discipline pages: packaging design, commercial print, finishing",
      "Format catalogue entry points (boxes, labels, retail/e-com)",
      "Process steps from sizing → sample → print → dispatch",
      "Quote / contact flows with WhatsApp and email paths",
    ],
    modulesOrScope: [
      "Brand storytelling",
      "Service disciplines",
      "Format explorer",
      "Quote & contact",
      "Mobile-first layout",
    ],
    visualSrc: "/images/portfolio/agl-gallery-site.jpg",
    visualAlt:
      "AGL Creatives packaging website on laptop — custom boxes and print formats",
    gallery: [
      {
        src: "/images/portfolio/agl-hero.jpg",
        alt: "Live AGL Creatives homepage — Shelf presence, made tangible",
      },
      {
        src: "/images/portfolio/agl-gallery-boxes.jpg",
        alt: "Premium custom packaging boxes — packaging category AGL serves",
      },
      {
        src: "/images/portfolio/agl-gallery-print.jpg",
        alt: "Commercial print production — offset and finishing context",
      },
    ],
    liveUrl: "https://www.aglcreatives.in/",
    primaryCta: {
      label: "Visit AGL Creatives",
      href: "https://www.aglcreatives.in/",
      external: true,
    },
    secondaryCta: {
      label: "Discuss a similar site",
      href: "/contact",
    },
  },
  {
    id: "sports-academy",
    index: "03",
    name: "Sports Academy Management",
    tagline: "Batches, memberships, coaches — product in build",
    status: "under-development",
    statusLabel: "Under development",
    meta: {
      type: "Product in build",
      year: "In progress",
      role: "Product + engineering",
      duration: "Phased releases (not production adoption)",
      stack: ["Web app", "Workflow modules", "Role views", "Enquiry → enrolment"],
    },
    brief:
      "Sports academies need one place for batches, memberships, session schedules, and coach workflows—without stitching three tools together.",
    approach:
      "We are shipping a management product in stages: enrolment and batches first, then session attendance and staff views. Status is clearly under development—this is not a claim of live academy rollouts.",
    delivered: [
      "Batch & membership workflow design (in build)",
      "Session scheduling model",
      "Coach / staff view structure",
      "Enquiry → enrolment path",
    ],
    modulesOrScope: [
      "Batches",
      "Memberships",
      "Schedules",
      "Coach views",
      "Enquiries",
    ],
    visualSrc: "/images/portfolio/sports-academy-hero.jpg",
    visualAlt:
      "Sports academy management app on tablet and phone — product-direction visual",
    visualNote:
      "Product-direction visuals (batches, schedule, memberships)—not a live academy rollout screenshot. Under development.",
    gallery: [
      {
        src: "/images/portfolio/sports-gallery-attendance.jpg",
        alt: "Coach attendance check-in screen — product direction",
      },
      {
        src: "/images/portfolio/sports-gallery-schedule.jpg",
        alt: "Weekly batch schedule calendar — product direction",
      },
      {
        src: "/images/portfolio/sports-gallery-membership.jpg",
        alt: "Membership plans on mobile — product direction",
      },
    ],
    primaryCta: {
      label: "Ask about this build",
      href: "/contact",
    },
  },
  {
    id: "confidential-a",
    index: "04",
    name: "Confidential engagement",
    tagline: "Under NDA — details on request",
    status: "confidential",
    statusLabel: "Confidential",
    meta: {
      type: "Client / product (NDA)",
      year: "Active",
      role: "Scoped engineering",
      duration: "Undisclosed",
      stack: ["Custom stack", "Private delivery"],
    },
    brief:
      "A live engagement we cannot name publicly. Scope, screens, and outcomes stay behind NDA.",
    approach:
      "We share a walkthrough only after a discovery call and mutual confidentiality.",
    delivered: ["Scoped delivery under NDA"],
    modulesOrScope: ["Private"],
    visualSrc: "/images/portfolio/confidential-1.jpg",
    visualAlt: "Confidential project visual placeholder",
    confidential: true,
    primaryCta: {
      label: "Request a private brief",
      href: "/contact",
    },
  },
  {
    id: "confidential-b",
    index: "05",
    name: "Confidential engagement",
    tagline: "Under NDA — details on request",
    status: "confidential",
    statusLabel: "Confidential",
    meta: {
      type: "Client / product (NDA)",
      year: "Active",
      role: "Scoped engineering",
      duration: "Undisclosed",
      stack: ["Custom stack", "Private delivery"],
    },
    brief:
      "Second confidential lane—kept off the public catalogue so we never overclaim proof we cannot show.",
    approach:
      "Happy to discuss fit on a call without naming the client until permission exists.",
    delivered: ["Scoped delivery under NDA"],
    modulesOrScope: ["Private"],
    visualSrc: "/images/portfolio/confidential-2.jpg",
    visualAlt: "Confidential project visual placeholder",
    confidential: true,
    primaryCta: {
      label: "Request a private brief",
      href: "/contact",
    },
  },
];
