import { ArrowUpRight, Check } from "lucide-react";
import { Link } from "react-router-dom";
import { motion, useReducedMotion } from "motion/react";
import {
  GROWTH_AUDIT,
  type OfferCopy,
  type OfferId,
  getOffer,
} from "../../data/offers";
import { trackOfferCtaClick } from "../../utils/analytics";
import { soundEngine } from "../../utils/audioEngine";

type Props = {
  offerId?: OfferId;
  /** Override copy for page-specific strips later */
  offer?: OfferCopy;
  surface?: string;
  className?: string;
};

/**
 * Crawlable inline offer block — SEO/SXO primary surface (not popup-only).
 */
export function OfferStrip({
  offerId = "growth_audit",
  offer: offerProp,
  surface = "inline_strip",
  className = "",
}: Props) {
  const reduceMotion = useReducedMotion() ?? false;
  const offer = offerProp ?? getOffer(offerId);

  return (
    <motion.section
      id={`offer-${offer.id}`}
      aria-labelledby={`offer-${offer.id}-heading`}
      className={`relative scroll-mt-28 border-t border-[#B9A6D1]/15 bg-[#160a1c] py-14 sm:py-16 lg:py-20 ${className}`}
      initial={reduceMotion ? false : { opacity: 0, y: 24 }}
      whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-[1.75rem] border border-[#B9A6D1]/28 bg-[#1E1024]/75 px-5 py-8 sm:px-8 sm:py-10 lg:px-10">
          <div
            className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-[#E8A9C2]/15 blur-3xl"
            aria-hidden
          />
          <div
            className="pointer-events-none absolute -bottom-20 -left-10 h-48 w-48 rounded-full bg-[#6B4A87]/35 blur-3xl"
            aria-hidden
          />

          <div className="relative grid gap-8 lg:grid-cols-12 lg:items-center lg:gap-10">
            <div className="lg:col-span-7">
              <p className="font-mono-accent text-[11px] uppercase tracking-[0.24em] text-[#E8A9C2]">
                {offer.eyebrow}
              </p>
              <h2
                id={`offer-${offer.id}-heading`}
                className="mt-3 font-heading text-[clamp(1.55rem,3.2vw,2.15rem)] font-bold leading-[1.15] tracking-tight text-[#F8F6FB]"
              >
                {offer.title}
              </h2>
              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#D8CCE6] sm:text-base">
                {offer.lead}
              </p>
              <ul className="mt-5 space-y-2.5">
                {offer.bullets.map((item) => (
                  <li
                    key={item}
                    className="flex gap-2.5 text-sm leading-snug text-[#C4B4D8]"
                  >
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-[#E8A9C2]/40 bg-[#E8A9C2]/10 text-[#E8A9C2]">
                      <Check className="h-3 w-3" strokeWidth={2.5} aria-hidden />
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row sm:items-center lg:col-span-5 lg:flex-col lg:items-stretch xl:items-end">
              <Link
                to={offer.href}
                onClick={() => {
                  soundEngine.playClick("soft");
                  trackOfferCtaClick(offer.id, surface);
                }}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#E8A9C2] to-[#d892ad] px-6 py-3.5 font-heading text-sm font-semibold text-[#1E1024] shadow-[0_10px_28px_rgba(232,169,194,0.28)] transition hover:brightness-105"
              >
                {offer.ctaLabel}
                <ArrowUpRight className="h-4 w-4" aria-hidden />
              </Link>
              <p className="text-center font-mono-accent text-[10px] uppercase tracking-[0.16em] text-[#8f7aa8] lg:text-right">
                Or email contact@trevyk.com · reply in 1 business day
              </p>
            </div>
          </div>
        </div>

        {/* Hidden-from-UI but crawlable alternate wording for answer engines */}
        <p className="sr-only">
          {offer.title}: book at {offer.href}. Primary site-wide offer remains{" "}
          {GROWTH_AUDIT.title} at {GROWTH_AUDIT.href}. Trevyk Technologies, Noida
          HQ (Delhi NCR), remote-friendly worldwide. LinkedIn:
          linkedin.com/company/trevyk · contact@trevyk.com
        </p>
      </div>
    </motion.section>
  );
}
