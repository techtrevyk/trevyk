/**
 * Lead offers — primary Growth Audit + page overlays (weeks 3–4).
 */

export type OfferId =
  | "growth_audit"
  | "ai_demo"
  | "web_seo_audit"
  | "seo_audit";

export type OfferIntent =
  | "more-leads"
  | "save-time-ai"
  | "custom-software"
  | "website-seo"
  | "not-sure";

/** Maps offer intent chips → contact form `need` values. */
export type ContactNeedFromOffer =
  | "custom-web"
  | "ai"
  | "growth"
  | "other";

export type OfferCopy = {
  id: OfferId;
  eyebrow: string;
  title: string;
  lead: string;
  bullets: readonly string[];
  ctaLabel: string;
  dismissLabel: string;
  /** Crawlable contact URL with offer query. */
  href: string;
};

export const PRIMARY_OFFER_ID: OfferId = "growth_audit";

export const GROWTH_AUDIT: OfferCopy = {
  id: "growth_audit",
  eyebrow: "Free for qualified businesses",
  title: "Free Business Automation & Growth Audit",
  lead: "In a 30-minute call we name 3 workflows AI or software can automate and 3 places you may be losing leads. You get a short written roadmap within 48 hours—no pitch-deck dump.",
  bullets: [
    "30-minute discovery call",
    "3 automation ideas + 3 lead-leak spots",
    "Written roadmap in 48 hours",
  ],
  ctaLabel: "Book free audit",
  dismissLabel: "Not now",
  href: "/contact?offer=growth_audit",
};

export const AI_DEMO: OfferCopy = {
  id: "ai_demo",
  eyebrow: "Limited slots each month",
  title: "Free AI assistant demo on your docs",
  lead: "Share up to 5 business documents (policies, FAQs, SOPs). We show a scoped retrieval demo on your material—so you see citations and limits before any build. Honest capacity: a few demos per month.",
  bullets: [
    "Up to 5 of your documents",
    "Live retrieval demo with citations",
    "Clear next-step scope if you want to build",
  ],
  ctaLabel: "Request AI demo",
  dismissLabel: "Not now",
  href: "/contact?offer=ai_demo",
};

export const WEB_SEO_AUDIT: OfferCopy = {
  id: "web_seo_audit",
  eyebrow: "For sites that need enquiries",
  title: "Free Website + SEO Audit",
  lead: "We review your current site (or lack of one): crawlability, title/meta gaps, mobile path to enquiry, and 5 concrete fixes. You get a short written checklist—no redesign pitch required.",
  bullets: [
    "Title, meta, and crawl gaps",
    "Mobile enquiry path check",
    "5 written fixes you can act on",
  ],
  ctaLabel: "Book website audit",
  dismissLabel: "Not now",
  href: "/contact?offer=web_seo_audit",
};

export const SEO_AUDIT: OfferCopy = {
  id: "seo_audit",
  eyebrow: "Local + organic clarity",
  title: "Free SEO checklist call",
  lead: "A focused call on search visibility for your offer: query intent, page gaps, and Google Business Profile readiness when you have a verifiable address. Written checklist after the call.",
  bullets: [
    "Intent vs page gap review",
    "Priority fixes ranked honestly",
    "GBP notes only when address is real",
  ],
  ctaLabel: "Book SEO checklist",
  dismissLabel: "Not now",
  href: "/contact?offer=seo_audit",
};

export const OFFER_BY_ID: Record<OfferId, OfferCopy> = {
  growth_audit: GROWTH_AUDIT,
  ai_demo: AI_DEMO,
  web_seo_audit: WEB_SEO_AUDIT,
  seo_audit: SEO_AUDIT,
};

const OFFER_IDS = new Set<string>(Object.keys(OFFER_BY_ID));

export const OFFER_INTENT_CHIPS: {
  id: OfferIntent;
  label: string;
  need: ContactNeedFromOffer;
}[] = [
  { id: "more-leads", label: "More leads", need: "growth" },
  { id: "save-time-ai", label: "Save staff time (AI)", need: "ai" },
  {
    id: "custom-software",
    label: "Custom software / app",
    need: "custom-web",
  },
  { id: "website-seo", label: "Website or SEO", need: "custom-web" },
  { id: "not-sure", label: "Not sure yet", need: "other" },
];

/** Visible FAQ — keep in sync with FAQPage JSON-LD on /contact. */
export const CONTACT_OFFER_FAQS = [
  {
    question: "What is the free Business Automation & Growth Audit?",
    answer:
      "A 30-minute call where Trevyk maps 3 workflows that AI or software can automate and 3 places your business may be losing leads. Within 48 hours you receive a short written roadmap. There is no obligation to buy.",
  },
  {
    question: "Who is the free audit for?",
    answer:
      "Founders and operators who want clearer next steps on websites, SEO, custom software, or practical AI—before a scoped commercial quote. HQ is in Noida; we work across India and remotely worldwide.",
  },
  {
    question: "How do I book the free audit?",
    answer:
      "Use Book free audit on any page or open /contact?offer=growth_audit. Tell us what you need help with, your WhatsApp number, and a short note on the business. We reply within one business day.",
  },
  {
    question: "Is this the same as a Kiduart school ERP demo?",
    answer:
      "No. School ERP product demos are on kiduart.com. The Growth Audit on trevyk.in is for technology and growth scoping across websites, software, SEO, and AI.",
  },
  {
    question: "What other free offers do you run?",
    answer:
      "On AI pages: a limited Free AI assistant demo on up to 5 of your docs. On website/SEO pages: a Free Website + SEO Audit or SEO checklist call. Same honest scoping rules—no fake scarcity.",
  },
] as const;

export const OFFER_STORAGE = {
  dismissUntil: "trevyk_offer_dismiss_until",
  convertedUntil: "trevyk_offer_converted_until",
} as const;

export function parseOfferId(
  value: string | null | undefined,
): OfferId | null {
  if (!value) return null;
  return OFFER_IDS.has(value) ? (value as OfferId) : null;
}

export function getOffer(id: OfferId = PRIMARY_OFFER_ID): OfferCopy {
  return OFFER_BY_ID[id] ?? GROWTH_AUDIT;
}

/** Page-family overlay: AI / web / SEO lanes; default Growth Audit. */
export function offerIdForPath(pathname: string): OfferId {
  const path = pathname.replace(/\/$/, "") || "/";
  if (
    path === "/ai" ||
    path.startsWith("/work/ai-") ||
    path.startsWith("/work/rag") ||
    path.startsWith("/work/generative-ai") ||
    path.startsWith("/work/ml-")
  ) {
    return "ai_demo";
  }
  if (
    path === "/work/custom-websites" ||
    path === "/work/website-development-noida"
  ) {
    return "web_seo_audit";
  }
  if (
    path === "/work/seo" ||
    path === "/work/digital-marketing" ||
    path === "/work/social-media"
  ) {
    return "seo_audit";
  }
  return "growth_audit";
}

export function contactHrefForOffer(
  offerId: OfferId = PRIMARY_OFFER_ID,
  intent?: OfferIntent,
): string {
  const params = new URLSearchParams({ offer: offerId });
  if (intent) params.set("intent", intent);
  return `/contact?${params.toString()}`;
}
