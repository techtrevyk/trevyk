import { ArrowDown, ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import { motion, useReducedMotion } from "motion/react";
import { PORTFOLIO_INTRO, PORTFOLIO_PROJECTS } from "../../data/portfolio";
import { soundEngine } from "../../utils/audioEngine";

/** AI-page style: floating product visual, object-contain — not a stretched photo card. */
const HERO_IMAGE = "/images/portfolio/portfolio-hero-impact.jpg";

export function PortfolioHeroSection() {
  const reduceMotion = useReducedMotion() ?? false;
  const publicCount = PORTFOLIO_PROJECTS.filter((p) => !p.confidential).length;
  const confidentialCount = PORTFOLIO_PROJECTS.filter(
    (p) => p.confidential,
  ).length;

  return (
    <section
      id="portfolio-hero"
      aria-labelledby="portfolio-hero-heading"
      className="relative min-h-[min(100dvh,900px)] w-full overflow-hidden pt-28 sm:pt-32 lg:pt-36"
    >
      <div className="pointer-events-none absolute inset-0" aria-hidden>
        <div className="absolute inset-0 bg-[#120a14]" />
        <div
          className="absolute inset-0 opacity-95"
          style={{
            background:
              "radial-gradient(ellipse 55% 50% at 22% 40%, rgba(107,74,135,0.5), transparent 58%), radial-gradient(ellipse 45% 40% at 85% 65%, rgba(232,169,194,0.2), transparent 52%)",
          }}
        />
        <div className="absolute inset-0 bg-noise opacity-30" />
        {!reduceMotion ? (
          <>
            <motion.div
              className="absolute left-[8%] top-[28%] h-40 w-40 rounded-full border border-[#B9A6D1]/15"
              animate={{ rotate: 360 }}
              transition={{ duration: 70, repeat: Infinity, ease: "linear" }}
            />
            <motion.div
              className="absolute bottom-[18%] right-[12%] h-28 w-28 rounded-full border border-[#E8A9C2]/18"
              animate={{ rotate: -360 }}
              transition={{ duration: 55, repeat: Infinity, ease: "linear" }}
            />
          </>
        ) : null}
      </div>

      <div className="relative z-10 mx-auto flex min-h-[calc(min(100dvh,900px)-7rem)] w-full max-w-[94rem] items-center px-4 pb-14 sm:px-6 lg:px-8">
        <div className="grid w-full grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-6 xl:gap-8">
          {/* Visual — floating like AI brain (object-contain) */}
          <div className="relative order-1 flex min-w-0 items-center justify-center lg:col-span-6 lg:order-1 lg:justify-start">
            <motion.div
              initial={reduceMotion ? false : { opacity: 0, scale: 0.92, y: 18 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
              className="relative"
            >
              <div
                className="pointer-events-none absolute -inset-8 rounded-full bg-[#6B4A87]/35 blur-3xl"
                aria-hidden
              />
              <motion.img
                src={HERO_IMAGE}
                alt=""
                className="relative z-10 h-auto w-full max-w-[min(100%,22rem)] object-contain drop-shadow-[0_28px_60px_rgba(0,0,0,0.55)] sm:max-w-[26rem] lg:max-h-[min(54vh,30rem)] lg:max-w-full xl:max-h-[min(58vh,32rem)]"
                fetchPriority="high"
                decoding="async"
                animate={
                  reduceMotion
                    ? undefined
                    : { y: [0, -10, 0], rotate: [0, 0.6, 0] }
                }
                transition={{
                  duration: 6.5,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              />
              <motion.div
                className="absolute -bottom-2 left-1/2 z-20 -translate-x-1/2 rounded-full border border-[#E8A9C2]/40 bg-[#1E1024]/90 px-3 py-1.5 font-mono-accent text-[10px] uppercase tracking-[0.16em] text-[#E8A9C2] shadow-lg backdrop-blur-sm"
                initial={reduceMotion ? false : { opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.55, duration: 0.45 }}
              >
                Live case studies
              </motion.div>
            </motion.div>
          </div>

          {/* Copy */}
          <div className="order-2 min-w-0 text-left lg:col-span-6 lg:order-2">
            <motion.div
              initial={reduceMotion ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55 }}
              className="inline-flex w-fit items-center gap-2 rounded-full border border-[#B9A6D1]/40 bg-[#1E1024]/90 px-4 py-1.5 font-mono-accent text-[11px] uppercase tracking-[0.2em] text-[#E8A9C2]"
            >
              <span
                className="h-2 w-2 shrink-0 rounded-full bg-[#E8A9C2] shadow-[0_0_10px_rgba(232,169,194,0.85)]"
                aria-hidden
              />
              {PORTFOLIO_INTRO.eyebrow}
            </motion.div>

            <motion.h1
              id="portfolio-hero-heading"
              initial={reduceMotion ? false : { opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.08 }}
              className="mt-5 font-heading text-[clamp(2.4rem,6vw,4.25rem)] font-bold leading-[0.98] tracking-tight text-[#F8F6FB]"
            >
              {PORTFOLIO_INTRO.title}
            </motion.h1>

            <motion.p
              initial={reduceMotion ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.16 }}
              className="mt-5 max-w-lg text-base leading-relaxed text-[#D8CCE6] sm:text-lg"
            >
              {PORTFOLIO_INTRO.lead}
            </motion.p>

            <motion.div
              initial={reduceMotion ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.24 }}
              className="mt-7 flex flex-wrap items-center gap-5 font-mono-accent text-[11px] uppercase tracking-[0.18em] text-[#B9A6D1]"
            >
              <span>{publicCount} public</span>
              <span className="h-3 w-px bg-[#B9A6D1]/35" aria-hidden />
              <span>{confidentialCount} confidential</span>
              <span className="h-3 w-px bg-[#B9A6D1]/35" aria-hidden />
              <Link
                to="/our-products"
                onClick={() => soundEngine.playClick("soft")}
                className="inline-flex items-center gap-1 text-[#E8A9C2] transition hover:text-[#F8F6FB]"
              >
                Products
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden />
              </Link>
            </motion.div>

            <motion.a
              href="#portfolio-index"
              initial={reduceMotion ? false : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.45 }}
              onClick={() => soundEngine.playClick("soft")}
              className="mt-10 inline-flex w-fit items-center gap-2 rounded-full border border-[#B9A6D1]/35 bg-[#1E1024]/60 px-5 py-2.5 font-heading text-sm font-semibold text-[#F8F6FB] transition hover:border-[#E8A9C2]/50 hover:text-[#E8A9C2]"
            >
              Browse projects
              <ArrowDown className="h-4 w-4 animate-bounce" aria-hidden />
            </motion.a>
          </div>
        </div>
      </div>
    </section>
  );
}
