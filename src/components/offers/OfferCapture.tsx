import { useCallback, useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { Link, useLocation } from "react-router-dom";
import { ArrowUpRight, X } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import {
  OFFER_STORAGE,
  getOffer,
  offerIdForPath,
  type OfferId,
} from "../../data/offers";
import {
  trackOfferCtaClick,
  trackOfferDismiss,
  trackOfferImpression,
} from "../../utils/analytics";
import { soundEngine } from "../../utils/audioEngine";

const HOME_DELAY_MS = 12_000;
const HOME_SCROLL_RATIO = 0.45;
const DISMISS_DAYS = 7;
const CONVERTED_DAYS = 90;

function readUntil(key: string): number {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return 0;
    const n = Number(raw);
    return Number.isFinite(n) ? n : 0;
  } catch {
    return 0;
  }
}

function writeUntil(key: string, days: number) {
  try {
    localStorage.setItem(
      key,
      String(Date.now() + days * 24 * 60 * 60 * 1000),
    );
  } catch {
    /* ignore quota / private mode */
  }
}

function isSuppressed(): boolean {
  const now = Date.now();
  return (
    readUntil(OFFER_STORAGE.dismissUntil) > now ||
    readUntil(OFFER_STORAGE.convertedUntil) > now
  );
}

/**
 * Soft lead capture — desktop card / mobile bottom sheet.
 * One show per session; crawlable CTAs live in OfferStrip + nav (not only here).
 */
export function OfferCapture() {
  const location = useLocation();
  const reduceMotion = useReducedMotion() ?? false;
  const [open, setOpen] = useState(false);
  const [armed, setArmed] = useState(false);
  const offerId: OfferId = offerIdForPath(location.pathname);
  const offer = getOffer(offerId);
  const surface =
    location.pathname === "/" ? "home_soft_capture" : "route_soft_capture";

  const suppressForRoute =
    location.pathname === "/contact" ||
    location.pathname.startsWith("/contact/");

  const dismiss = useCallback(
    (track: boolean) => {
      setOpen(false);
      writeUntil(OFFER_STORAGE.dismissUntil, DISMISS_DAYS);
      try {
        sessionStorage.setItem("trevyk_offer_shown", "1");
      } catch {
        /* ignore */
      }
      if (track) trackOfferDismiss(offerId, surface);
    },
    [offerId, surface],
  );

  const show = useCallback(() => {
    if (suppressForRoute || isSuppressed()) return;
    try {
      if (sessionStorage.getItem("trevyk_offer_shown") === "1") return;
    } catch {
      /* ignore */
    }
    setOpen(true);
    trackOfferImpression(offerId, surface);
    try {
      sessionStorage.setItem("trevyk_offer_shown", "1");
    } catch {
      /* ignore */
    }
  }, [offerId, surface, suppressForRoute]);

  // Arm after mount when not suppressed
  useEffect(() => {
    if (suppressForRoute || isSuppressed()) {
      setArmed(false);
      return;
    }
    try {
      if (sessionStorage.getItem("trevyk_offer_shown") === "1") {
        setArmed(false);
        return;
      }
    } catch {
      /* ignore */
    }
    setArmed(true);
  }, [location.pathname, suppressForRoute]);

  // Home: time OR scroll; other pages: scroll 45%
  useEffect(() => {
    if (!armed || open) return;

    let shown = false;
    const tryShow = () => {
      if (shown) return;
      shown = true;
      show();
    };

    const onScroll = () => {
      const doc = document.documentElement;
      const max = doc.scrollHeight - window.innerHeight;
      if (max <= 0) return;
      if (window.scrollY / max >= HOME_SCROLL_RATIO) tryShow();
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    let timer: number | undefined;
    if (location.pathname === "/") {
      timer = window.setTimeout(tryShow, HOME_DELAY_MS);
    }

    return () => {
      window.removeEventListener("scroll", onScroll);
      if (timer) window.clearTimeout(timer);
    };
  }, [armed, open, location.pathname, show]);

  // Escape
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") dismiss(true);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, dismiss]);

  if (typeof document === "undefined") return null;

  return createPortal(
    <AnimatePresence>
      {open ? (
        <motion.div
          className="fixed inset-0 z-[70] flex items-end justify-center p-0 sm:items-center sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="offer-capture-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: reduceMotion ? 0.01 : 0.2 }}
        >
          <button
            type="button"
            className="absolute inset-0 bg-[#120a14]/65 backdrop-blur-[2px]"
            aria-label="Dismiss offer"
            onClick={() => {
              soundEngine.playClick("soft");
              dismiss(true);
            }}
          />

          <motion.div
            className="relative z-10 w-full max-w-md overflow-hidden rounded-t-3xl border border-[#B9A6D1]/30 bg-[#1E1024] shadow-[0_-12px_48px_rgba(0,0,0,0.45)] sm:rounded-3xl sm:shadow-[0_24px_64px_rgba(0,0,0,0.5)]"
            initial={
              reduceMotion
                ? false
                : { opacity: 0, y: 28, scale: 0.98 }
            }
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={
              reduceMotion
                ? { opacity: 0 }
                : { opacity: 0, y: 20, scale: 0.98 }
            }
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
          >
            <div
              className="pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full bg-[#E8A9C2]/18 blur-3xl"
              aria-hidden
            />

            <div className="relative px-5 pb-6 pt-5 sm:px-6 sm:pb-7 sm:pt-6">
              <div className="mb-4 flex items-start justify-between gap-3">
                <p className="font-mono-accent text-[10px] uppercase tracking-[0.22em] text-[#E8A9C2]">
                  {offer.eyebrow}
                </p>
                <button
                  type="button"
                  onClick={() => {
                    soundEngine.playClick("soft");
                    dismiss(true);
                  }}
                  className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#B9A6D1]/30 text-[#B9A6D1] transition hover:border-[#E8A9C2]/50 hover:text-[#E8A9C2]"
                  aria-label="Close"
                >
                  <X className="h-4 w-4" aria-hidden />
                </button>
              </div>

              <h2
                id="offer-capture-title"
                className="font-heading text-xl font-bold leading-snug tracking-tight text-[#F8F6FB] sm:text-2xl"
              >
                {offer.title}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#D8CCE6]">
                {offer.lead}
              </p>

              <ul className="mt-4 space-y-1.5 font-mono-accent text-[11px] text-[#B9A6D1]">
                {offer.bullets.map((b) => (
                  <li key={b}>· {b}</li>
                ))}
              </ul>

              <div className="mt-6 flex flex-col gap-2.5">
                <Link
                  to={offer.href}
                  onClick={() => {
                    soundEngine.playClick("hero");
                    trackOfferCtaClick(offerId, surface);
                    writeUntil(OFFER_STORAGE.dismissUntil, DISMISS_DAYS);
                    setOpen(false);
                  }}
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#E8A9C2] to-[#d892ad] px-5 py-3.5 font-heading text-sm font-semibold text-[#1E1024]"
                >
                  {offer.ctaLabel}
                  <ArrowUpRight className="h-4 w-4" aria-hidden />
                </Link>
                <button
                  type="button"
                  onClick={() => {
                    soundEngine.playClick("soft");
                    dismiss(true);
                  }}
                  className="py-2 font-heading text-sm font-semibold text-[#B9A6D1] transition hover:text-[#E8A9C2]"
                >
                  {offer.dismissLabel}
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>,
    document.body,
  );
}

/** Call after successful contact submit when offer was in play. */
export function markOfferConverted() {
  writeUntil(OFFER_STORAGE.convertedUntil, CONVERTED_DAYS);
}
