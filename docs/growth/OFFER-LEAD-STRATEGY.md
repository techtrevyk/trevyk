# Trevyk offer & lead capture strategy

**Status:** Weeks 1–2 live · Weeks 3–4 overlays shipped in code (2026-12-04) — deploy required  
**Site:** https://www.trevyk.in  
**Rule:** Honest free offers only (no “free website” as the site-wide hero offer).  
**Positioning:** Technology built around your business — audit/scoping first, then quote.

---

## Verdict on the attached R&D

| Idea | Decision | Why |
| --- | --- | --- |
| Site-wide **Free Business Automation & Growth Audit** | **Ship as primary** | Fits AI + software + web + SEO; matches “scope before quote” |
| Page-specific offers | **Yes, same family** | Intent is page-based, not day-based |
| Day-of-week rotating offers | **Do not ship** | Traffic too low; confuses return visitors; kills A/B learning |
| “Free Website” as main offer | **Reject as primary** | Positions us as a website shop only |
| One popup per session | **Yes** | B2B trust + Google interstitial risk on mobile |
| Inline form always present | **Yes (critical)** | Many people close popups but still convert in-page |

**Gap today (code-confirmed):** Home CTAs say “Discuss your project” / “Book consultation” → `/contact`. No named free offer, no site-wide lead magnet, no soft capture before leaving.

---

## Offer architecture (what we can run)

### A — Primary (every page family)

**Name:** Free Business Automation & Growth Audit  

**Promise (honest):**  
30-minute call → 3 workflows that AI/software can automate + 3 places you may be losing leads → short written roadmap within 48 hours.

**CTA label:** `Book free audit`  
**UTM / lane:** `offer=growth_audit`

### B — Page overlays (same form shell, different headline)

| Route family | Offer | Lane |
| --- | --- | --- |
| `/`, default | Growth Audit | `growth_audit` |
| `/ai`, `/work/ai-*`, RAG, GenAI | Free AI assistant demo on **your** 5 docs (limited slots/month — state capacity honestly) | `ai_demo` |
| `/work/custom-websites`, `/work/website-development-noida` | Free Website + SEO Audit *(optional later: design credit inside a paid Growth Package — terms in writing)* | `web_seo_audit` |
| `/work/seo`, digital marketing, social | Free SEO + Google Business Profile checklist call | `seo_audit` |
| `/work/web-applications`, `/work/remote-software-ai-team` | Free scoping call + rough estimate in 48h | `scope_estimate` |
| `/solutions`, industry `/work/*` | “5 jobs AI can automate in your industry” call / 1-pager | `industry_ai` |
| `/work/ai-for-schools` | School AI demo call; ERP demos → kiduart.com | `school_ai` |
| Guides / compare pages | Checklist PDF **or** Growth Audit | `guide_upgrade` |

### C — What not to do (month 1)

- Stack 5 offers in one modal  
- Daily rotating banners  
- Fake scarcity (“only 2 left”) unless slots are real  
- Full-screen mobile interstitial on entry  

---

## Design system (2025–26 B2B, brand-aligned)

Use existing Trevyk tokens: `#120a14` / `#1E1024` / `#E8A9C2` / `#B9A6D1` / heading font — **not** generic purple SaaS chrome.

### Pattern 1 — Soft bottom sheet (mobile) / side card (desktop)

- **Desktop:** right or center card ~420–480px, glass border `border-[#B9A6D1]/30`, soft radial glow, no bounce  
- **Mobile:** bottom sheet (max ~55vh), large close hit-target, content still partly visible  
- Entry: 180–220ms fade + 12px slide; no bounce  
- One primary CTA (coral gradient), one text dismiss (“Maybe later”)

### Pattern 2 — Inline “Offer strip” (every money page)

End-of-page block (and optional mid-page after first proof section):

- Eyebrow: `Free for qualified businesses`  
- H2: page-specific offer title  
- 3 bullet deliverables  
- CTA → opens same form (modal or `/contact?offer=…`)

### Pattern 3 — Sticky header CTA

Nav: primary pill `Book free audit` (always), secondary stays Portfolio/Contact as needed.

### Form UX (qualification-first)

**Step 1 — intent chips (required):**  
More leads · Save staff time (AI) · Custom software/app · Website or SEO · Not sure  

**Step 2 — short fields:**  
Name · WhatsApp · Business type · Optional email  

**Always:** consent checkbox + Privacy Policy link (DPDP-aware)  

Map chips → existing contact `need` lanes + GA4 `generate_lead` `lane` / `offer`.

---

## Trigger rules

| Surface | Trigger | Cap |
| --- | --- | --- |
| Home | After **12s** OR **45% scroll** (whichever first) | 1× / session; dismiss → 7 days |
| Service / industry / AI pages | After **40–50% scroll** | Page-offer variant; same session cap |
| Exit-intent | **Month 2+** only, desktop | Never with time popup same session |
| After form success | Suppress offer UI **90 days** | localStorage |

Exclude: already on `/contact`, thank-you state, `?offer=` deep-link open.

---

## Analytics (must ship with offers)

| Event | When |
| --- | --- |
| `offer_impression` | Sheet/strip shown (`offer`, `surface`) |
| `offer_dismiss` | Close / Maybe later |
| `offer_cta_click` | Book / continue |
| `generate_lead` | Form success — add `offer=` + existing `method` / `lane` |

Optional later: Microsoft Clarity heatmaps (free) for scroll/rage-click on offer UI.

---

## Rollout plan

### Weeks 1–2 (ship now)

1. Rename/position primary CTA → **Book free audit** (header + home hero + contact eyebrow).  
2. Contact form: intent chips + `?offer=` / `?lane=` prefill.  
3. Soft capture: home delay/scroll bottom-sheet + desktop card (primary audit only).  
4. Inline offer strip on home + AI + what-we-do + contact.  
5. Events: impression / dismiss / lead with `offer=growth_audit`.

### Weeks 3–4

6. AI cluster → `ai_demo` variant.  
7. SEO / website pages → `seo_audit` / `web_seo_audit`.  
8. A/B only **headline A vs B** for Growth Audit (2 weeks each), not day-of-week.

### Month 2

9. Industry overlays + exit-intent (desktop).  
10. Keep winning headline; kill losers.

### Month 3+

11. Put ad spend only on winning offer + page.  
12. Case-study consent still required before hard social proof claims.

---

## Copy bank (shippable)

**Primary headline A:** Free Business Automation & Growth Audit  
**Primary headline B:** Find 3 automations and 3 lead leaks — free 30-min audit  

**Sub:** No pitch deck dump. You leave with a short written roadmap in 48 hours.  

**CTA:** Book free audit  
**Dismiss:** Not now  

**AI page:** See an AI assistant on *your* 5 documents — free demo (limited slots this month).  

---

## Implementation checklist (engineering)

- [x] `src/data/offers.ts` — offer ids, copy, route matchers  
- [x] `OfferCapture` component — desktop card + mobile sheet  
- [x] localStorage keys: `trevyk_offer_dismiss_until`, `trevyk_offer_converted_until`  
- [x] Header + home CTA label swap  
- [x] Contact query-param + chip mapping + consent  
- [x] GA4 helpers for offer events  
- [x] Prerender/SEO/AEO: crawlable audit CTAs, contact FAQ + Offer JSON-LD, `llms.txt`  
- [x] Inline `OfferStrip` on home, AI, what-we-do, contact

---

## Honest constraints

- Free audit costs **your time** — cap weekly slots if needed (show real capacity).  
- AI demo needs a real sandbox path before promising “your 5 docs”.  
- Kiduart demos stay on kiduart.com; trevyk keeps services/AI lane clear.
