import { ArrowDown, ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import { motion, useReducedMotion } from "motion/react";
import { PORTFOLIO_INTRO, PORTFOLIO_PROJECTS } from "../../data/portfolio";
import { soundEngine } from "../../utils/audioEngine";

const HERO_IMAGE = "/images/portfolio/portfolio-hero-devices.jpg";

const PREVIEW_STACK = PORTFOLIO_PROJECTS.filter((p) => !p.confidential).slice(
  0,
  3,
);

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
      className="relative min-h-[min(100dvh,920px)] w-full overflow-hidden pt-28 sm:pt-32 lg:pt-36"
    >
      <div className="pointer-events-none absolute inset-0" aria-hidden>
        <div className="absolute inset-0 bg-[#120a14]" />
        <div
          className="absolute inset-0 opacity-90"
          style={{
            background:
              "radial-gradient(ellipse 65% 50% at 18% 35%, rgba(107,74,135,0.42), transparent 55%), radial-gradient(ellipse 50% 40% at 88% 70%, rgba(232,169,194,0.16), transparent 50%)",
          }}
        />
        <div className="absolute inset-0 bg-noise opacity-30" />
      </div>

      <div className="relative z-10 mx-auto flex min-h-[calc(min(100dvh,920px)-7rem)] w-full max-w-[94rem] items-center px-4 pb-14 sm:px-6 lg:px-8">
        <div className="grid w-full grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-8 xl:gap-10">
          {/* Visual — left on desktop (portfolio collage) */}
          <div className="relative order-1 min-w-0 lg:col-span-6 lg:order-1">
            <motion.div
              initial={reduceMotion ? false : { opacity: 0, x: -24 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              className="relative mx-auto w-full max-w-xl lg:max-w-none"
            >
              <div className="absolute -inset-3 rounded-[2rem] bg-gradient-to-br from-[#E8A9C2]/25 via-transparent to-[#6B4A87]/35 blur-2xl" />

              <div className="relative overflow-hidden rounded-[1.75rem] border border-[#B9A6D1]/30 bg-[#1E1024]/80 shadow-[0_30px_80px_rgba(0,0,0,0.45)]">
                <img
                  src={HERO_IMAGE}
                  alt=""
                  className="aspect-[4/3] w-full object-cover object-center"
                  fetchPriority="high"
                  decoding="async"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-[#120a14]/75 via-transparent to-[#6B4A87]/25" />

                {/* Floating project preview cards */}
                <div className="absolute inset-x-3 bottom-3 flex gap-2 sm:inset-x-4 sm:bottom-4 sm:gap-3">
                  {PREVIEW_STACK.map((project, i) => (
                    <motion.a
                      key={project.id}
                      href={`#${project.id}`}
                      onClick={() => soundEngine.playClick("soft")}
                      initial={reduceMotion ? false : { opacity: 0, y: 16 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.35 + i * 0.1, duration: 0.5 }}
                      className="group pointer-events-auto min-w-0 flex-1 overflow-hidden rounded-xl border border-white/20 bg-[#1E1024]/85 shadow-lg backdrop-blur-md transition hover:border-[#E8A9C2]/55"
                    >
                      <div className="aspect-[16/10] overflow-hidden">
                        <img
                          src={project.visualSrc}
                          alt=""
                          className={`h-full w-full transition duration-500 group-hover:scale-105 ${
                            project.id === "agl-creatives"
                              ? "object-contain bg-[#0f0c1c] p-2"
                              : "object-cover"
                          }`}
                          loading="lazy"
                        />
                      </div>
                      <div className="px-2 py-1.5 sm:px-2.5 sm:py-2">
                        <p className="truncate font-mono-accent text-[9px] uppercase tracking-[0.14em] text-[#E8A9C2]">
                          {project.index} · {project.statusLabel}
                        </p>
                        <p className="truncate font-heading text-[11px] font-semibold text-[#F8F6FB] sm:text-xs">
                          {project.name}
                        </p>
                      </div>
                    </motion.a>
                  ))}
                </div>
              </div>

              <motion.div
                className="absolute -right-2 -top-3 hidden rounded-full border border-[#E8A9C2]/40 bg-[#1E1024]/90 px-3 py-1.5 font-mono-accent text-[10px] uppercase tracking-[0.16em] text-[#E8A9C2] shadow-lg sm:block"
                animate={
                  reduceMotion ? undefined : { y: [0, -6, 0] }
                }
                transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
              >
                Case studies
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
              initial={reduceMotion ? false : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.08 }}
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
              initial={reduceMotion ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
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
