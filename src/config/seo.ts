import { getGuide } from "../data/guides";
import { absoluteUrl, SITE_NAME, SITE_ROUTES, SITE_URL } from "./site";

export interface RouteSeo {
  title: string;
  description: string;
  /** Short crumb label for UI + BreadcrumbList */
  crumb: string;
  keywords?: string;
}

export const ROUTE_SEO: Record<string, RouteSeo> = {
  "/": {
    title: "Custom Website, AI Agents, Software & Growth | Trevyk",
    description:
      "Trevyk (Noida / Delhi NCR) builds custom websites, AI agents, RAG assistants, GenAI apps, and software for growing businesses—plus SEO. Free Growth Audit. Remote-ready worldwide.",
    crumb: "Home",
    keywords:
      "custom website development Noida, AI agent development India, RAG knowledge assistants, generative AI apps, free business growth audit, Delhi NCR software company, Trevyk Technologies",
  },
  "/what-we-do": {
    title: "Websites, AI Agents, SEO & Software | What We Do | Trevyk",
    description:
      "Custom websites, AI agents, RAG, GenAI, SEO, campaigns, and software for SMBs and startups. Noida HQ; India and remote. Start with a free Growth Audit.",
    crumb: "What we do",
    keywords:
      "custom website development, AI agents for business, SEO services India, custom software Noida, digital growth for SMBs, Trevyk services",
  },
  "/ai": {
    title: "Custom AI Agents, RAG & GenAI Apps | Trevyk",
    description:
      "Practical AI for business: custom agents with tool calling, RAG knowledge assistants, GenAI/LLM apps, and scoped ML. Free AI demo on your docs (limited slots). Noida + remote.",
    crumb: "AI",
    keywords:
      "custom AI agent development India, RAG assistants, generative AI app development, LLM workflow automation, AI for business Noida, Trevyk AI",
  },
  "/portfolio": {
    title:
      "Software & Website Case Studies | Portfolio | Trevyk",
    description:
      "Verified Trevyk work: KIDUART school ERP (live), AGL Creatives client website, Sports Academy software in build, plus NDA projects. Stack, duration, and status—Noida HQ, remote-friendly.",
    crumb: "Portfolio",
    keywords:
      "software development portfolio India, web development case studies Noida, school ERP case study, custom website portfolio Delhi NCR, Kiduart school ERP, Trevyk portfolio",
  },
  "/solutions": {
    title:
      "Industry Solutions | Interior, Beauty, Manufacturing, Agencies | Trevyk",
    description:
      "Industry paths for interior & architecture, beauty & wellness, manufacturing, and marketing agenciesportfolio sites, booking, ops modules, and white-label partnerships.",
    crumb: "Solutions",
    keywords:
      "industry software solutions, interior architecture website, beauty wellness booking, manufacturing ERP modules, white label agency development",
  },
  "/technology": {
    title: "AI, Web & Software Architecture | Technology | Trevyk",
    description:
      "How Trevyk designs maintainable websites, web apps, and AI (LLM/RAG agents): modular architecture, documented handoff, and security we actually ship. Noida practice.",
    crumb: "Technology",
    keywords:
      "software architecture India, AI engineering stack, RAG architecture, LLM integration patterns, modular systems Trevyk",
  },
  "/our-products": {
    title: "Kiduart School ERP | TREVYK Technologies",
    description:
      "Kiduart is Trevyk’s school ERP for the Indian school year  admissions to parent updates. Explore modules, then book a demo on kiduart.com.",
    crumb: "Our products",
    keywords: "Kiduart, school ERP, school management system, Indian schools",
  },
  "/process": {
    title: "How We Deliver | TREVYK Technologies",
    description:
      "A five-stage path for a website, web app, SEO plan, or campaign: listen, agree the plan, build in slices, launch, then support.",
    crumb: "Process",
    keywords: "software delivery process, scoped builds, Trevyk engineering",
  },
  "/who-we-are": {
    title: "About Trevyk Technologies | Noida Software & AI Team",
    description:
      "Trevyk Technologies (HQ Noida) helps businesses grow with websites, software, SEO, and practical AI. LinkedIn: linkedin.com/company/trevyk. Email contact@trevyk.com. Honest claims only.",
    crumb: "Who we are",
    keywords:
      "Trevyk Technologies Noida, about Trevyk, software company Delhi NCR, Kiduart school ERP builder, contact@trevyk.com, LinkedIn Trevyk",
  },
  "/contact": {
    title:
      "Book Free Growth Audit | Contact Trevyk Technologies",
    description:
      "Book a free Business Automation & Growth Audit—30 minutes, 3 automation ideas, 3 lead-leak spots, written roadmap in 48 hours. Or enquire about websites, SEO, software, or AI. Reply within one business day.",
    crumb: "Contact",
    keywords:
      "free business growth audit, free automation audit, contact Trevyk, book free audit Noida, AI for business enquiry, website SEO audit India, Kiduart demo",
  },
  "/sitemap": {
    title: "Site map | Trevyk Technologies",
    description:
      "Every public Trevyk page: portfolio, services, AI solutions, technology, process, about, Kiduart, contact, and guides for websites, software, SEO, AI, campaigns, social media, and video.",
    crumb: "Site map",
    keywords:
      "Trevyk sitemap, website services, SEO, custom software, AI agents",
  },
};

export const NOT_FOUND_SEO: RouteSeo = {
  title: "Page not found | Trevyk Technologies",
  description:
    "That URL is not a public page on trevyk.in. Open the site map or return home.",
  crumb: "Not found",
};

export function isIndexablePath(pathname: string): boolean {
  if ((SITE_ROUTES as readonly string[]).includes(pathname)) return true;
  if (pathname.startsWith("/work/")) {
    return Boolean(getGuide(pathname.replace("/work/", "")));
  }
  return false;
}

export function normalizeSeoPath(pathname: string): string {
  if (isIndexablePath(pathname)) return pathname;
  return "/404";
}

export function getRouteSeo(pathname: string): RouteSeo {
  const normalizedPath =
    pathname === "/about"
      ? "/who-we-are"
      : pathname === "/services"
        ? "/what-we-do"
        : pathname === "/kiduart"
          ? "/our-products"
          : pathname;
  const path = normalizeSeoPath(normalizedPath);
  if (path.startsWith("/work/")) {
    const guide = getGuide(path.replace("/work/", ""));
    if (guide) {
      return {
        title: `${guide.title} | Trevyk`,
        description: guide.description,
        crumb: guide.kicker,
        keywords: guide.keywords,
      };
    }
  }
  if (path === "/404") return NOT_FOUND_SEO;
  return ROUTE_SEO[path] || NOT_FOUND_SEO;
}

/** Shared social / OG image path so prerender HTML and client SEO stay aligned. */
const ROUTE_SOCIAL_IMAGES: Record<string, string> = {
  "/ai": "/images/ai-hub-systems.jpg",
  "/what-we-do": "/images/what-we-do/hero-backdrop.jpg",
  "/contact": "/images/contact/hero-backdrop.jpg",
  "/technology": "/images/technology/hero-backdrop.jpg",
  "/process": "/images/studio-process.jpg",
  "/who-we-are": "/images/studio-about.jpg",
  "/our-products": "/images/studio-kiduart.jpg",
  "/portfolio": "/images/portfolio/kiduart-hero.jpg", // case-study OG: school ERP desk visual
  "/solutions": "/images/work/portfolio-hero.jpg",
};

export function getSocialImagePath(pathname: string): string {
  const path = normalizeSeoPath(pathname);
  if (path.startsWith("/work/")) {
    const guide = getGuide(path.replace("/work/", ""));
    if (guide?.image) return guide.image;
  }
  return ROUTE_SOCIAL_IMAGES[path] || "/trevyk-logo-on-dark.png";
}

export function getSocialImageAlt(pathname: string): string {
  const path = normalizeSeoPath(pathname);
  if (path.startsWith("/work/")) {
    const guide = getGuide(path.replace("/work/", ""));
    if (guide?.alt) return guide.alt;
  }
  if (path === "/ai") {
    return "Painterly diagram of connected AI systems and workflow nodes";
  }
  if (ROUTE_SOCIAL_IMAGES[path]) {
    return `${SITE_NAME}  ${getRouteSeo(path).crumb}`;
  }
  return `${SITE_NAME} logo`;
}

export function buildBreadcrumbItems(pathname: string) {
  const path = normalizeSeoPath(pathname);
  const items: { name: string; path: string }[] = [
    { name: ROUTE_SEO["/"].crumb, path: "/" },
  ];
  if (path === "/404" || !isIndexablePath(pathname)) {
    items.push({ name: NOT_FOUND_SEO.crumb, path: pathname });
    return items;
  }
  if (path.startsWith("/work/")) {
    items.push({ name: "Guides", path: "/sitemap" });
  }
  if (path !== "/") {
    items.push({ name: getRouteSeo(path).crumb, path });
  }
  return items;
}

export function breadcrumbJsonLd(pathname: string) {
  const items = buildBreadcrumbItems(pathname);
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

/** FAQPage `mainEntity`  keep JSON-LD aligned with visible FAQ copy. */
export function faqPageMainEntity(
  faqs: readonly { question: string; answer: string }[],
) {
  return faqs.map((faq) => ({
    "@type": "Question" as const,
    name: faq.question,
    acceptedAnswer: {
      "@type": "Answer" as const,
      text: faq.answer,
    },
  }));
}

export function webPageJsonLd(pathname: string) {
  const path = normalizeSeoPath(pathname);
  const seo = getRouteSeo(path);
  return {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: seo.title,
    description: seo.description,
    url: absoluteUrl(path),
    isPartOf: {
      "@type": "WebSite",
      name: SITE_NAME,
      url: SITE_URL,
    },
    inLanguage: "en-IN",
  };
}
