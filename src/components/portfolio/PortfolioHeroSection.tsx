import { useRef, type PointerEvent } from "react";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "motion/react";
import { PORTFOLIO_INTRO, PORTFOLIO_PROJECTS } from "../../data/portfolio";
import { soundEngine } from "../../utils/audioEngine";

/** AI-page style: floating product visual, object-contain — not a stretched photo card. */
const HERO_IMAGE = "/images/portfolio/portfolio-hero-impact.jpg";

const TITLE_WORDS = PORTFOLIO_INTRO.title.split(" ");

const spring = { stiffness: 120, damping: 18, mass: 0.4 };

export function PortfolioHeroSection() {
  const reduceMotion = useReducedMotion() ?? false;
  const publicCount = PORTFOLIO_PROJECTS.filter((p) => !p.confidential).length;
  const confidentialCount = PORTFOLIO_PROJECTS.filter(
    (p) => p.confidential,
  ).length;

  const visualRef = useRef<HTMLDivElement>(null);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, spring);
  const sy = useSpring(my, spring);
  const rotateX = useTransform(sy, [-40, 40], [8, -8]);
  const rotateY = useTransform(sx, [-40, 40], [-10, 10]);
  const glowX = useTransform(sx, [-40, 40], [35, 65]);
  const glowY = useTransform(sy, [-40, 40], [30, 70]);
  const glowBg = useMotionTemplate`radial-gradient(circle at ${glowX}% ${glowY}%, rgba(232,169,194,0.45), rgba(107,74,135,0.2) 42%, transparent 68%)`;

  const onPointerMove = (e: PointerEvent<HTMLDivElement>) => {
    if (reduceMotion || !visualRef.current) return;
    const rect = visualRef.current.getBoundingClientRect();
    const px = ((e.clientX - rect.left) / rect.width - 0.5) * 80;
    const py = ((e.clientY - rect.top) / rect.height - 0.5) * 80;
    mx.set(px);
    my.set(py);
  };

  const onPointerLeave = () => {
    mx.set(0);
    my.set(0);
  };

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
              animate={{ rotate: 360, scale: [1, 1.08, 1] }}
              transition={{
                rotate: { duration: 70, repeat: Infinity, ease: "linear" },
                scale: { duration: 5, repeat: Infinity, ease: "easeInOut" },
              }}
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
          <div
            ref={visualRef}
            onPointerMove={onPointerMove}
            onPointerLeave={onPointerLeave}
            className="relative order-1 flex min-w-0 items-center justify-center lg:col-span-6 lg:order-1 lg:justify-start"
            style={{ perspective: 1000 }}
          >
            <motion.div
              initial={
                reduceMotion ? false : { opacity: 0, scale: 0.86, y: 36 }
              }
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
              className="relative"
              style={
                reduceMotion
                  ? undefined
                  : { rotateX, rotateY, transformStyle: "preserve-3d" }
              }
            >
              <motion.div
                className="pointer-events-none absolute -inset-10 rounded-full blur-3xl"
                style={{ background: glowBg }}
                animate={
                  reduceMotion
                    ? undefined
                    : { opacity: [0.55, 0.9, 0.55], scale: [0.95, 1.05, 0.95] }
                }
                transition={{
                  duration: 4.5,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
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
                    : { y: [0, -14, 0], rotate: [0, 1.2, 0] }
                }
                transition={{
                  duration: 5.5,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                whileHover={
                  reduceMotion ? undefined : { scale: 1.04, transition: { duration: 0.35 } }
                }
              />
              <motion.div
                className="absolute -bottom-2 left-1/2 z-20 -translate-x-1/2 rounded-full border border-[#E8A9C2]/40 bg-[#1E1024]/90 px-3 py-1.5 font-mono-accent text-[10px] uppercase tracking-[0.16em] text-[#E8A9C2] shadow-lg backdrop-blur-sm"
                initial={reduceMotion ? false : { opacity: 0, y: 14, scale: 0.9 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ delay: 0.7, duration: 0.5, type: "spring" }}
              >
                Live case studies
              </motion.div>
            </motion.div>
          </div>

          <div className="order-2 min-w-0 text-left lg:col-span-6 lg:order-2">
            <motion.div
              initial={reduceMotion ? false : { opacity: 0, x: -16 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.55 }}
              className="inline-flex w-fit items-center gap-2 rounded-full border border-[#B9A6D1]/40 bg-[#1E1024]/90 px-4 py-1.5 font-mono-accent text-[11px] uppercase tracking-[0.2em] text-[#E8A9C2]"
            >
              <motion.span
                className="h-2 w-2 shrink-0 rounded-full bg-[#E8A9C2]"
                animate={
                  reduceMotion
                    ? undefined
                    : {
                        boxShadow: [
                          "0 0 0 0 rgba(232,169,194,0.7)",
                          "0 0 0 10px rgba(232,169,194,0)",
                          "0 0 0 0 rgba(232,169,194,0)",
                        ],
                      }
                }
                transition={{ duration: 2.2, repeat: Infinity }}
                aria-hidden
              />
              {PORTFOLIO_INTRO.eyebrow}
            </motion.div>

            <h1
              id="portfolio-hero-heading"
              className="mt-5 font-heading text-[clamp(2.4rem,6vw,4.25rem)] font-bold leading-[0.98] tracking-tight text-[#F8F6FB]"
            >
              {TITLE_WORDS.map((word, i) => (
                <motion.span
                  key={`${word}-${i}`}
                  className="mr-[0.28em] inline-block"
                  initial={
                    reduceMotion ? false : { opacity: 0, y: 36, filter: "blur(8px)" }
                  }
                  animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                  transition={{
                    duration: 0.7,
                    delay: 0.12 + i * 0.1,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                >
                  {word}
                </motion.span>
              ))}
            </h1>

            <motion.p
              initial={
                reduceMotion ? false : { opacity: 0, y: 18, filter: "blur(4px)" }
              }
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              transition={{ duration: 0.7, delay: 0.38 }}
              className="mt-5 max-w-lg text-base leading-relaxed text-[#D8CCE6] sm:text-lg"
            >
              {PORTFOLIO_INTRO.lead}
            </motion.p>

            <motion.div
              initial={reduceMotion ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.48 }}
              className="mt-7 flex flex-wrap items-center gap-5 font-mono-accent text-[11px] uppercase tracking-[0.18em] text-[#B9A6D1]"
            >
              {[
                `${publicCount} public`,
                `${confidentialCount} confidential`,
              ].map((label, i) => (
                <motion.span
                  key={label}
                  initial={reduceMotion ? false : { opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.52 + i * 0.08 }}
                  className="inline-flex items-center gap-5"
                >
                  {i > 0 ? (
                    <span className="h-3 w-px bg-[#B9A6D1]/35" aria-hidden />
                  ) : null}
                  {label}
                </motion.span>
              ))}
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
              initial={reduceMotion ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.58, duration: 0.45 }}
              whileHover={reduceMotion ? undefined : { scale: 1.04, x: 2 }}
              whileTap={reduceMotion ? undefined : { scale: 0.98 }}
              onClick={() => soundEngine.playClick("soft")}
              className="group relative mt-10 inline-flex w-fit items-center gap-2 overflow-hidden rounded-full border border-[#B9A6D1]/35 bg-[#1E1024]/60 px-5 py-2.5 font-heading text-sm font-semibold text-[#F8F6FB]"
            >
              {!reduceMotion ? (
                <motion.span
                  className="pointer-events-none absolute inset-0 bg-gradient-to-r from-transparent via-[#E8A9C2]/20 to-transparent"
                  animate={{ x: ["-120%", "120%"] }}
                  transition={{
                    duration: 2.4,
                    repeat: Infinity,
                    ease: "easeInOut",
                    repeatDelay: 1.2,
                  }}
                  aria-hidden
                />
              ) : null}
              <span className="relative">Browse projects</span>
              <ArrowDown
                className="relative h-4 w-4 animate-bounce"
                aria-hidden
              />
            </motion.a>
          </div>
        </div>
      </div>
    </section>
  );
}
