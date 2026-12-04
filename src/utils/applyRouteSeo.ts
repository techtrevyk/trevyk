import {
  absoluteUrl,
  KIDUART_URL,
  SITE_NAME,
  SITE_TAGLINE,
  SITE_URL,
} from "../config/site";
import {
  breadcrumbJsonLd,
  faqPageMainEntity,
  getRouteSeo,
  getSocialImageAlt,
  getSocialImagePath,
  isIndexablePath,
  normalizeSeoPath,
  webPageJsonLd,
} from "../config/seo";
import { SERVICES_DATA } from "../data/services";
import { getGuide } from "../data/guides";
import { AI_HUB_FAQS } from "../data/aiHub";
import { PORTFOLIO_FAQS } from "../data/portfolio";
import {
  AI_DEMO,
  CONTACT_OFFER_FAQS,
  GROWTH_AUDIT,
  SEO_AUDIT,
  WEB_SEO_AUDIT,
} from "../data/offers";

function upsertMeta(
  selector: string,
  attr: string,
  value: string,
  createAttrs?: Record<string, string>,
) {
  let el = document.querySelector(selector) as HTMLMetaElement | null;
  if (!el && createAttrs) {
    el = document.createElement("meta");
    Object.entries(createAttrs).forEach(([k, v]) => el!.setAttribute(k, v));
    document.head.appendChild(el);
  }
  if (el) el.setAttribute(attr, value);
}

function upsertLink(rel: string, href: string) {
  let el = document.querySelector(
    `link[rel="${rel}"]`,
  ) as HTMLLinkElement | null;
  if (!el) {
    el = document.createElement("link");
    el.setAttribute("rel", rel);
    document.head.appendChild(el);
  }
  el.setAttribute("href", href);
}

function upsertJsonLd(id: string, data: Record<string, unknown>) {
  let el = document.getElementById(id) as HTMLScriptElement | null;
  if (!el) {
    el = document.createElement("script");
    el.type = "application/ld+json";
    el.id = id;
    document.head.appendChild(el);
  }
  el.textContent = JSON.stringify(data);
}

/**
 * Per-route SEO: title, description, OG/Twitter, canonical, JSON-LD.
 * Client-side for SPA; keep index.html home defaults for first paint / no-JS.
 */
export function applyRouteSeo(pathname: string) {
  const indexable = isIndexablePath(pathname);
  const path = normalizeSeoPath(pathname);
  const meta = getRouteSeo(path);
  const url = indexable ? absoluteUrl(pathname) : `${SITE_URL}${pathname}`;
  const image = absoluteUrl(getSocialImagePath(path));
  const imageAlt = getSocialImageAlt(path);
  const fallbackImage = absoluteUrl("/trevyk-logo.png");

  document.title = meta.title;
  document.documentElement.lang = "en-IN";

  upsertMeta('meta[name="description"]', "content", meta.description, {
    name: "description",
  });
  if (meta.keywords) {
    upsertMeta('meta[name="keywords"]', "content", meta.keywords, {
      name: "keywords",
    });
  }
  upsertMeta(
    'meta[name="robots"]',
    "content",
    indexable
      ? "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1"
      : "noindex, follow",
    { name: "robots" },
  );
  upsertMeta('meta[name="author"]', "content", SITE_NAME, { name: "author" });
  upsertMeta('meta[name="theme-color"]', "content", "#2A1830", {
    name: "theme-color",
  });

  upsertMeta('meta[property="og:locale"]', "content", "en_IN", {
    property: "og:locale",
  });
  upsertMeta('meta[property="og:title"]', "content", meta.title, {
    property: "og:title",
  });
  upsertMeta('meta[property="og:description"]', "content", meta.description, {
    property: "og:description",
  });
  upsertMeta('meta[property="og:type"]', "content", "website", {
    property: "og:type",
  });
  upsertMeta('meta[property="og:url"]', "content", url, {
    property: "og:url",
  });
  upsertMeta('meta[property="og:image"]', "content", image, {
    property: "og:image",
  });
  upsertMeta('meta[property="og:image:alt"]', "content", imageAlt, {
    property: "og:image:alt",
  });
  upsertMeta('meta[property="og:site_name"]', "content", SITE_NAME, {
    property: "og:site_name",
  });

  upsertMeta('meta[name="twitter:card"]', "content", "summary_large_image", {
    name: "twitter:card",
  });
  upsertMeta('meta[name="twitter:title"]', "content", meta.title, {
    name: "twitter:title",
  });
  upsertMeta('meta[name="twitter:description"]', "content", meta.description, {
    name: "twitter:description",
  });
  upsertMeta('meta[name="twitter:image"]', "content", image, {
    name: "twitter:image",
  });

  upsertLink("canonical", url);

  upsertJsonLd("ld-organization", {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: SITE_NAME,
    alternateName: "Trevyk",
    slogan: SITE_TAGLINE,
    url: SITE_URL,
    logo: fallbackImage,
    image: image,
    description:
      "Trevyk Technologies helps businesses grow with modern technologyenquiries, online presence, software, and practical AI. Headquarters in Noida, India; clients across India and remotely worldwide.",
    address: {
      "@type": "PostalAddress",
      addressLocality: "Noida",
      addressRegion: "Uttar Pradesh",
      addressCountry: "IN",
    },
    areaServed: [
      { "@type": "Country", name: "India" },
      { "@type": "Place", name: "Worldwide" },
    ],
    sameAs: [
      KIDUART_URL,
      "https://www.linkedin.com/company/trevyk-technologies",
    ],
    contactPoint: [
      {
        "@type": "ContactPoint",
        contactType: "sales",
        email: "contact@trevyk.com",
        availableLanguage: ["English", "Hindi"],
      },
      {
        "@type": "ContactPoint",
        contactType: "customer support",
        telephone: "+91-92175-34128",
        email: "support@kiduart.com",
        areaServed: "IN",
        availableLanguage: ["English", "Hindi"],
      },
    ],
  });

  upsertJsonLd("ld-website", {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: SITE_NAME,
    url: SITE_URL,
    description: getRouteSeo("/").description,
    inLanguage: "en-IN",
    publisher: { "@type": "Organization", name: SITE_NAME, url: SITE_URL },
  });

  upsertJsonLd("ld-webpage", webPageJsonLd(path));
  if (indexable) {
    upsertJsonLd("ld-breadcrumbs", breadcrumbJsonLd(path));
  } else {
    document.getElementById("ld-breadcrumbs")?.remove();
  }
  upsertJsonLd("ld-offers", {
    "@context": "https://schema.org",
    "@type": "OfferCatalog",
    name: "Trevyk services",
    itemListElement: SERVICES_DATA.map((service, index) => ({
      "@type": "Offer",
      position: index + 1,
      name: service.title,
      description: service.tagline,
      url: absoluteUrl("/what-we-do"),
    })),
  });

  if (path === "/portfolio") {
    upsertJsonLd("ld-portfolio", {
      "@context": "https://schema.org",
      "@type": "CollectionPage",
      name: "Software & website portfolio | Trevyk Technologies",
      url: absoluteUrl("/portfolio"),
      description: getRouteSeo("/portfolio").description,
      about: [
        "software development portfolio India",
        "web development case studies",
        "school ERP case study",
      ],
      hasPart: [
        {
          "@type": "SoftwareApplication",
          name: "Kiduart School ERP",
          applicationCategory: "BusinessApplication",
          url: KIDUART_URL,
          creativeWorkStatus: "Published",
          description:
            "Cloud school ERP case study — admissions, fees, attendance, exams, parent communication.",
        },
        {
          "@type": "WebSite",
          name: "AGL Creatives client website",
          url: "https://www.aglcreatives.in/",
          description:
            "Client marketing site for packaging design, print, and pack.",
        },
        {
          "@type": "SoftwareApplication",
          name: "Sports Academy Management Software",
          applicationCategory: "BusinessApplication",
          url: absoluteUrl("/portfolio#sports-academy"),
          creativeWorkStatus: "Incomplete",
          description:
            "Batches, memberships, and coach workflows — product under development.",
        },
      ],
      mainEntity: {
        "@type": "ItemList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "KIDUART",
            url: absoluteUrl("/portfolio#kiduart"),
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "AGL Creatives",
            url: absoluteUrl("/portfolio#agl-creatives"),
          },
          {
            "@type": "ListItem",
            position: 3,
            name: "Sports Academy Management",
            url: absoluteUrl("/portfolio#sports-academy"),
          },
        ],
      },
    });
  } else {
    document.getElementById("ld-portfolio")?.remove();
  }

  if (path === "/our-products") {
    upsertJsonLd("ld-software", {
      "@context": "https://schema.org",
      "@type": "SoftwareApplication",
      name: "Kiduart School ERP",
      applicationCategory: "BusinessApplication",
      operatingSystem: "Web",
      url: KIDUART_URL,
      description:
        "Cloud school ERP and school management system for Indian schools  admissions, fees, attendance, exams, and parent communication.",
      offers: {
        "@type": "Offer",
        url: KIDUART_URL,
        availability: "https://schema.org/InStock",
      },
      provider: {
        "@type": "Organization",
        name: SITE_NAME,
        url: SITE_URL,
      },
      isRelatedTo: {
        "@type": "WebPage",
        url: absoluteUrl("/our-products"),
        name: "Kiduart on TREVYK Technologies",
      },
    });
  } else {
    document.getElementById("ld-software")?.remove();
  }

  if (path.startsWith("/work/")) {
    const guide = getGuide(path.replace("/work/", ""));
    if (guide?.faqs && guide.faqs.length > 0) {
      upsertJsonLd("ld-faq", {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: faqPageMainEntity(guide.faqs),
      });
    } else {
      document.getElementById("ld-faq")?.remove();
    }
  } else if (path === "/ai") {
    upsertJsonLd("ld-faq", {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: faqPageMainEntity(AI_HUB_FAQS),
    });
  } else if (path === "/portfolio") {
    upsertJsonLd("ld-faq", {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: faqPageMainEntity(PORTFOLIO_FAQS),
    });
  } else if (path === "/contact") {
    upsertJsonLd("ld-faq", {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: faqPageMainEntity(CONTACT_OFFER_FAQS),
    });
  } else {
    document.getElementById("ld-faq")?.remove();
  }

  if (path === "/contact") {
    const offeredBy = {
      "@type": "Organization" as const,
      name: SITE_NAME,
      url: SITE_URL,
    };
    const freeOffers = [GROWTH_AUDIT, AI_DEMO, WEB_SEO_AUDIT, SEO_AUDIT];
    upsertJsonLd("ld-growth-offer", {
      "@context": "https://schema.org",
      "@type": "OfferCatalog",
      name: "Trevyk free scoping offers",
      itemListElement: freeOffers.map((o, i) => ({
        "@type": "ListItem",
        position: i + 1,
        item: {
          "@type": "Offer",
          name: o.title,
          description: o.lead,
          url: absoluteUrl(o.href),
          price: 0,
          priceCurrency: "INR",
          availability: "https://schema.org/InStock",
          category: "Business consultation",
          offeredBy,
        },
      })),
    });
  } else {
    document.getElementById("ld-growth-offer")?.remove();
  }
}
