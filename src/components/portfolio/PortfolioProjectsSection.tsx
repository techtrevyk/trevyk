import { useRef } from "react";
import { ArrowUpRight, Lock } from "lucide-react";
import { Link } from "react-router-dom";
import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "motion/react";
import {
  PORTFOLIO_FAQS,
  PORTFOLIO_PROJECTS,
  type PortfolioProject,
  type PortfolioStatus,
} from "../../data/portfolio";
import { soundEngine } from "../../utils/audioEngine";
import { WorkGuideFaqSection } from "../work/WorkGuideFaqSection";

const PUBLIC_PROJECTS = PORTFOLIO_PROJECTS.filter((p) => !p.confidential);
const CONFIDENTIAL_COUNT = PORTFOLIO_PROJECTS.filter((p) => p.confidential)
  .length;

const easeOut = [0.16, 1, 0.3, 1] as const;

function statusTone(status: PortfolioStatus): string {
  if (status === "live")
    return "border-[#7dcea0]/45 bg-[#1a2e24]/90 text-[#a8e6c1]";
  if (status === "under-development")
    return "border-[#E8A9C2]/45 bg-[#2A1830]/95 text-[#E8A9C2]";
  if (status === "confidential")
    return "border-[#B9A6D1]/35 bg-[#1a0f18]/95 text-[#B9A6D1]";
  return "border-[#B9A6D1]/45 bg-[#1E1024]/90 text-[#D8CCE6]";
}

function sectionTone(status: PortfolioStatus): string {
  if (status === "live") return "bg-[#0f1412]";
  if (status === "client") return "bg-[#120a14]";
  if (status === "under-development") return "bg-[#160a1c]";
  return "bg-[#0e0a12]";
}

function ProjectCta({
  cta,
  primary,
}: {
  cta: PortfolioProject["primaryCta"];
  primary?: boolean;
}) {
  const reduceMotion = useReducedMotion() ?? false;
  const className = primary
    ? "group relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-full bg-gradient-to-r from-[#E8A9C2] to-[#d892ad] px-5 py-2.5 font-heading text-sm font-semibold text-[#1E1024] shadow-[0_8px_26px_rgba(232,169,194,0.28)]"
    : "group inline-flex items-center gap-2 rounded-full border border-[#B9A6D1]/38 bg-[#1E1024]/50 px-5 py-2.5 font-heading text-sm font-semibold text-[#F8F6FB] transition hover:border-[#E8A9C2]/50 hover:text-[#E8A9C2]";

  const inner = (
    <>
      {primary && !reduceMotion ? (
        <motion.span
          className="pointer-events-none absolute inset-0 bg-gradient-to-r from-transparent via-white/35 to-transparent"
          initial={{ x: "-120%" }}
          whileHover={{ x: "120%" }}
          transition={{ duration: 0.55 }}
          aria-hidden
        />
      ) : null}
      <span className="relative">{cta.label}</span>
      <ArrowUpRight
        className="relative h-3.5 w-3.5 shrink-0 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
        aria-hidden
      />
    </>
  );

  if (cta.external) {
    return (
      <motion.a
        href={cta.href}
        target="_blank"
        rel="noopener noreferrer"
        onClick={() => soundEngine.playClick("soft")}
        className={className}
        whileHover={reduceMotion ? undefined : { scale: 1.04, y: -2 }}
        whileTap={reduceMotion ? undefined : { scale: 0.97 }}
      >
        {inner}
      </motion.a>
    );
  }

  return (
    <motion.div
      whileHover={reduceMotion ? undefined : { scale: 1.04, y: -2 }}
      whileTap={reduceMotion ? undefined : { scale: 0.97 }}
      className="inline-flex"
    >
      <Link
        to={cta.href}
        onClick={() => soundEngine.playClick("soft")}
        className={className}
      >
        {inner}
      </Link>
    </motion.div>
  );
}

/** Slim jump index — public work only (not a second products catalogue). */
function PortfolioIndex() {
  const reduceMotion = useReducedMotion() ?? false;

  return (
    <section
      id="portfolio-index"
      aria-labelledby="portfolio-index-heading"
      className="relative scroll-mt-24 border-t border-[#B9A6D1]/12 bg-[#160a1c] py-12 sm:py-14"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between"
          initial={reduceMotion ? false : { opacity: 0, y: 24 }}
          whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.65, ease: easeOut }}
        >
          <div>
            <p className="font-mono-accent text-[11px] uppercase tracking-[0.24em] text-[#E8A9C2]">
              Featured case studies
            </p>
            <h2
              id="portfolio-index-heading"
              className="mt-2 font-heading text-2xl font-bold text-[#F8F6FB] sm:text-3xl"
            >
              Jump to a study
            </h2>
            <p className="mt-2 max-w-xl text-sm leading-relaxed text-[#B9A6D1]">
              Public proof first. Full write-ups with stack and duration scroll
              below—products we sell stay on{" "}
              <Link
                to="/our-products"
                className="text-[#E8A9C2] underline-offset-2 hover:underline"
              >
                Our Products
              </Link>
              .
            </p>
          </div>
          {CONFIDENTIAL_COUNT > 0 ? (
            <p className="font-mono-accent text-[11px] uppercase tracking-[0.16em] text-[#8f7aa8]">
              + {CONFIDENTIAL_COUNT} confidential below
            </p>
          ) : null}
        </motion.div>

        <ul className="mt-8 divide-y divide-[#B9A6D1]/15 border-y border-[#B9A6D1]/15">
          {PUBLIC_PROJECTS.map((project, i) => (
            <motion.li
              key={project.id}
              initial={
                reduceMotion
                  ? false
                  : { opacity: 0, x: -28, filter: "blur(6px)" }
              }
              whileInView={
                reduceMotion
                  ? undefined
                  : { opacity: 1, x: 0, filter: "blur(0px)" }
              }
              viewport={{ once: true, amount: 0.35 }}
              transition={{ duration: 0.55, delay: i * 0.1, ease: easeOut }}
            >
              <motion.a
                href={`#${project.id}`}
                onClick={() => soundEngine.playClick("soft")}
                className="group relative grid grid-cols-[4.5rem_1fr_auto] items-center gap-3 py-4 sm:grid-cols-[5.5rem_6.5rem_1fr_auto_auto] sm:gap-5 sm:py-5"
                whileHover={reduceMotion ? undefined : { x: 8 }}
                transition={{ type: "spring", stiffness: 320, damping: 26 }}
              >
                <span
                  className="pointer-events-none absolute inset-y-2 left-0 w-0 rounded-full bg-[#E8A9C2]/50 transition-all duration-300 group-hover:w-[3px]"
                  aria-hidden
                />
                <span className="font-mono-accent text-sm text-[#E8A9C2]">
                  {project.index}
                </span>
                <span className="hidden overflow-hidden rounded-lg border border-[#B9A6D1]/25 sm:block">
                  <motion.img
                    src={project.visualSrc}
                    alt=""
                    className={`aspect-[16/10] w-full ${
                      project.id === "agl-creatives"
                        ? "object-contain bg-[#0f0c1c] p-1.5"
                        : "object-cover"
                    }`}
                    loading="lazy"
                    whileHover={
                      reduceMotion ? undefined : { scale: 1.12 }
                    }
                    transition={{ duration: 0.5, ease: easeOut }}
                  />
                </span>
                <span className="min-w-0">
                  <span className="block font-heading text-base font-semibold text-[#F8F6FB] transition group-hover:text-[#E8A9C2] sm:text-lg">
                    {project.name}
                  </span>
                  <span className="mt-0.5 block truncate text-xs text-[#B9A6D1] sm:text-sm">
                    {project.meta.type} · {project.tagline}
                  </span>
                </span>
                <span
                  className={`hidden rounded-full border px-2.5 py-1 font-mono-accent text-[10px] uppercase tracking-[0.12em] sm:inline-flex ${statusTone(project.status)}`}
                >
                  {project.statusLabel}
                </span>
                <ArrowUpRight className="h-4 w-4 text-[#B9A6D1] transition group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:text-[#E8A9C2]" />
              </motion.a>
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function CaseStudyVisual({
  project,
  reduceMotion,
  flip,
}: {
  project: PortfolioProject;
  reduceMotion: boolean;
  flip: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const rawY = useTransform(scrollYProgress, [0, 1], [36, -36]);
  const rawScale = useTransform(scrollYProgress, [0, 0.45, 1], [0.92, 1, 1.03]);
  const y = useSpring(rawY, { stiffness: 90, damping: 22 });
  const scale = useSpring(rawScale, { stiffness: 90, damping: 22 });

  return (
    <motion.div
      ref={ref}
      className={`relative flex items-center justify-center lg:col-span-5 ${
        flip ? "lg:order-2" : "lg:order-1"
      }`}
      initial={
        reduceMotion
          ? false
          : { opacity: 0, x: flip ? 48 : -48, rotate: flip ? 2 : -2 }
      }
      whileInView={
        reduceMotion ? undefined : { opacity: 1, x: 0, rotate: 0 }
      }
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.85, ease: easeOut }}
    >
      {project.confidential ? (
        <motion.div
          className="flex aspect-[4/3] w-full max-w-md flex-col items-center justify-center gap-4 rounded-3xl border border-[#B9A6D1]/25 bg-[#120a14]"
          whileHover={reduceMotion ? undefined : { scale: 1.02 }}
        >
          <motion.div
            className="flex h-16 w-16 items-center justify-center rounded-2xl border border-[#B9A6D1]/35 bg-[#1E1024] text-[#E8A9C2]"
            animate={
              reduceMotion
                ? undefined
                : { rotate: [0, -6, 6, 0], scale: [1, 1.05, 1] }
            }
            transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut" }}
          >
            <Lock className="h-7 w-7" aria-hidden />
          </motion.div>
          <p className="font-mono-accent text-xs uppercase tracking-[0.22em] text-[#B9A6D1]">
            NDA locked
          </p>
        </motion.div>
      ) : (
        <div className="relative w-full max-w-md">
          <motion.div
            className="pointer-events-none absolute -inset-6 rounded-[2rem] bg-[#6B4A87]/28 blur-3xl"
            animate={
              reduceMotion
                ? undefined
                : { opacity: [0.35, 0.7, 0.35], scale: [0.96, 1.05, 0.96] }
            }
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            aria-hidden
          />
          <motion.div
            className="relative overflow-hidden rounded-2xl border border-[#B9A6D1]/28 bg-[#1E1024]/80 p-3 shadow-[0_24px_60px_rgba(0,0,0,0.4)] sm:p-4"
            style={reduceMotion ? undefined : { y, scale }}
            whileHover={
              reduceMotion
                ? undefined
                : { y: -10, rotate: flip ? -1.5 : 1.5, scale: 1.03 }
            }
            transition={{ type: "spring", stiffness: 220, damping: 18 }}
          >
            <motion.div
              className="overflow-hidden rounded-xl"
              initial={
                reduceMotion
                  ? false
                  : { clipPath: "inset(12% 12% 12% 12% round 12px)" }
              }
              whileInView={
                reduceMotion
                  ? undefined
                  : { clipPath: "inset(0% 0% 0% 0% round 12px)" }
              }
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.9, ease: easeOut, delay: 0.1 }}
            >
              <img
                src={project.visualSrc}
                alt={project.visualAlt}
                className={`mx-auto h-auto w-full rounded-xl ${
                  project.id === "agl-creatives"
                    ? "max-h-[280px] object-contain bg-[#0f0c1c] p-6 sm:max-h-[320px]"
                    : "max-h-[320px] object-contain object-center sm:max-h-[360px]"
                }`}
                loading="lazy"
              />
            </motion.div>
          </motion.div>
        </div>
      )}
    </motion.div>
  );
}

function CaseStudy({
  project,
  reduceMotion,
  flip,
}: {
  project: PortfolioProject;
  reduceMotion: boolean;
  flip: boolean;
}) {
  return (
    <motion.article
      id={project.id}
      className={`scroll-mt-28 border-t border-[#B9A6D1]/12 ${sectionTone(project.status)}`}
      initial={reduceMotion ? false : { opacity: 0 }}
      whileInView={reduceMotion ? undefined : { opacity: 1 }}
      viewport={{ once: true, amount: 0.08 }}
      transition={{ duration: 0.5 }}
    >
      <motion.div
        className="border-b border-[#B9A6D1]/12 bg-black/25"
        initial={reduceMotion ? false : { opacity: 0, y: -12 }}
        whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.45, ease: easeOut }}
      >
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center gap-3">
            <motion.span
              className="font-mono-accent text-sm text-[#E8A9C2]"
              initial={reduceMotion ? false : { scale: 0.7, opacity: 0 }}
              whileInView={reduceMotion ? undefined : { scale: 1, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ type: "spring", stiffness: 260, damping: 16 }}
            >
              {project.index}
            </motion.span>
            <span className="h-4 w-px bg-[#B9A6D1]/30" aria-hidden />
            <span className="font-heading text-sm font-semibold text-[#F8F6FB]">
              {project.name}
            </span>
            <span
              className={`rounded-full border px-2.5 py-1 font-mono-accent text-[10px] uppercase tracking-[0.12em] ${statusTone(project.status)}`}
            >
              {project.statusLabel}
            </span>
          </div>
          <p className="font-mono-accent text-[10px] uppercase tracking-[0.16em] text-[#B9A6D1]">
            {project.meta.type} · {project.meta.year}
          </p>
        </div>
      </motion.div>

      <div className="mx-auto grid max-w-7xl items-center gap-8 px-4 py-10 sm:gap-10 sm:px-6 sm:py-14 lg:grid-cols-12 lg:gap-12 lg:px-8 lg:py-16">
        <CaseStudyVisual
          project={project}
          reduceMotion={reduceMotion}
          flip={flip}
        />

        <motion.div
          className={`flex flex-col justify-center lg:col-span-7 ${
            flip ? "lg:order-1" : "lg:order-2"
          }`}
          initial={
            reduceMotion
              ? false
              : { opacity: 0, y: 36, filter: "blur(8px)" }
          }
          whileInView={
            reduceMotion
              ? undefined
              : { opacity: 1, y: 0, filter: "blur(0px)" }
          }
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.75, delay: 0.08, ease: easeOut }}
        >
          <h3 className="font-heading text-3xl font-bold tracking-tight text-[#F8F6FB] sm:text-4xl">
            {project.name}
          </h3>
          <p className="mt-2 text-base text-[#D8CCE6] sm:text-lg">
            {project.tagline}
          </p>

          <dl className="mt-8 grid grid-cols-2 gap-4">
            {(
              [
                ["Type", project.meta.type],
                ["Year", project.meta.year],
                ["Role", project.meta.role],
                ["Duration", project.meta.duration],
              ] as const
            ).map(([label, value], i) => (
              <motion.div
                key={label}
                className="rounded-xl border border-[#B9A6D1]/18 bg-[#1E1024]/55 px-3.5 py-3"
                initial={
                  reduceMotion ? false : { opacity: 0, y: 18, scale: 0.96 }
                }
                whileInView={
                  reduceMotion ? undefined : { opacity: 1, y: 0, scale: 1 }
                }
                viewport={{ once: true }}
                transition={{ delay: 0.14 + i * 0.07, duration: 0.45, ease: easeOut }}
                whileHover={
                  reduceMotion
                    ? undefined
                    : { y: -3, borderColor: "rgba(232,169,194,0.45)" }
                }
              >
                <dt className="font-mono-accent text-[10px] uppercase tracking-[0.16em] text-[#B9A6D1]">
                  {label}
                </dt>
                <dd className="mt-1.5 font-heading text-sm font-semibold leading-snug text-[#F8F6FB]">
                  {value}
                </dd>
              </motion.div>
            ))}
          </dl>

          <div className="mt-5">
            <p className="font-mono-accent text-[10px] uppercase tracking-[0.16em] text-[#B9A6D1]">
              Stack
            </p>
            <div className="mt-2 flex flex-wrap gap-2">
              {project.meta.stack.map((item, i) => (
                <motion.span
                  key={item}
                  className="rounded-full border border-[#B9A6D1]/28 bg-[#1E1024]/80 px-2.5 py-1 font-mono-accent text-[10px] text-[#D8CCE6]"
                  initial={reduceMotion ? false : { opacity: 0, scale: 0.8 }}
                  whileInView={
                    reduceMotion ? undefined : { opacity: 1, scale: 1 }
                  }
                  viewport={{ once: true }}
                  transition={{ delay: 0.2 + i * 0.05, type: "spring", stiffness: 280, damping: 18 }}
                  whileHover={
                    reduceMotion
                      ? undefined
                      : { scale: 1.08, borderColor: "rgba(232,169,194,0.55)" }
                  }
                >
                  {item}
                </motion.span>
              ))}
            </div>
          </div>

          <motion.p
            className="mt-7 text-[15px] leading-relaxed text-[#E7E1F0]"
            initial={reduceMotion ? false : { opacity: 0, y: 12 }}
            whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2, duration: 0.5 }}
          >
            <span className="font-semibold text-[#E8A9C2]">Brief. </span>
            {project.brief}
          </motion.p>
          <motion.p
            className="mt-4 text-[15px] leading-relaxed text-[#D8CCE6]"
            initial={reduceMotion ? false : { opacity: 0, y: 12 }}
            whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.28, duration: 0.5 }}
          >
            <span className="font-semibold text-[#E8A9C2]">Approach. </span>
            {project.approach}
          </motion.p>

          {!project.confidential ? (
            <>
              <h4 className="mt-7 font-heading text-xs font-semibold uppercase tracking-[0.16em] text-[#F8F6FB]">
                Delivered
              </h4>
              <ul className="mt-3 grid gap-2 sm:grid-cols-2">
                {project.delivered.map((item, i) => (
                  <motion.li
                    key={item}
                    className="flex gap-2 text-sm leading-snug text-[#C4B4D8]"
                    initial={reduceMotion ? false : { opacity: 0, x: -10 }}
                    whileInView={
                      reduceMotion ? undefined : { opacity: 1, x: 0 }
                    }
                    viewport={{ once: true }}
                    transition={{ delay: 0.15 + i * 0.05, duration: 0.35 }}
                  >
                    <motion.span
                      className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#E8A9C2]"
                      initial={reduceMotion ? false : { scale: 0 }}
                      whileInView={reduceMotion ? undefined : { scale: 1 }}
                      viewport={{ once: true }}
                      transition={{
                        delay: 0.2 + i * 0.05,
                        type: "spring",
                        stiffness: 400,
                      }}
                    />
                    {item}
                  </motion.li>
                ))}
              </ul>

              <h4 className="mt-7 font-heading text-xs font-semibold uppercase tracking-[0.16em] text-[#F8F6FB]">
                Scope
              </h4>
              <ul className="mt-3 flex flex-wrap gap-2">
                {project.modulesOrScope.map((item, i) => (
                  <motion.li
                    key={item}
                    className="rounded-full border border-[#B9A6D1]/28 bg-[#2A1830]/70 px-3 py-1.5 font-mono-accent text-[11px] text-[#D8CCE6]"
                    initial={reduceMotion ? false : { opacity: 0, y: 8 }}
                    whileInView={
                      reduceMotion ? undefined : { opacity: 1, y: 0 }
                    }
                    viewport={{ once: true }}
                    transition={{ delay: 0.12 + i * 0.04 }}
                    whileHover={
                      reduceMotion ? undefined : { y: -2, scale: 1.05 }
                    }
                  >
                    {item}
                  </motion.li>
                ))}
              </ul>
            </>
          ) : null}

          {project.visualNote ? (
            <p className="mt-6 rounded-xl border border-[#B9A6D1]/25 bg-[#1E1024]/70 px-4 py-3 font-mono-accent text-[11px] leading-relaxed text-[#B9A6D1]">
              {project.visualNote}
            </p>
          ) : null}

          <motion.div
            className="mt-8 flex flex-wrap gap-3"
            initial={reduceMotion ? false : { opacity: 0, y: 14 }}
            whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.25, duration: 0.45 }}
          >
            <ProjectCta cta={project.primaryCta} primary />
            {project.secondaryCta ? (
              <ProjectCta cta={project.secondaryCta} />
            ) : null}
            {project.liveUrl ? (
              <motion.a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => soundEngine.playClick("soft")}
                className="inline-flex items-center gap-2 rounded-full border border-[#F8F6FB]/25 px-4 py-2.5 font-heading text-xs font-semibold text-[#F8F6FB]"
                whileHover={
                  reduceMotion
                    ? undefined
                    : { borderColor: "rgba(232,169,194,1)", color: "#E8A9C2", y: -2 }
                }
              >
                Live site
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden />
              </motion.a>
            ) : null}
          </motion.div>
        </motion.div>
      </div>

      {project.gallery?.length ? (
        <div className="border-t border-[#B9A6D1]/10 px-4 py-10 sm:px-6 lg:px-8">
          <div className="mx-auto grid max-w-7xl gap-4 sm:grid-cols-3">
            {project.gallery.map((shot, i) => (
              <motion.figure
                key={shot.src}
                className="group overflow-hidden rounded-2xl border border-[#B9A6D1]/20 bg-[#1E1024]/50"
                initial={
                  reduceMotion
                    ? false
                    : { opacity: 0, y: 28, rotate: i % 2 === 0 ? -1.5 : 1.5 }
                }
                whileInView={
                  reduceMotion
                    ? undefined
                    : { opacity: 1, y: 0, rotate: 0 }
                }
                viewport={{ once: true, amount: 0.3 }}
                transition={{ delay: i * 0.1, duration: 0.55, ease: easeOut }}
                whileHover={
                  reduceMotion ? undefined : { y: -10, scale: 1.03 }
                }
              >
                <motion.img
                  src={shot.src}
                  alt={shot.alt}
                  className="aspect-[16/10] w-full object-cover"
                  loading="lazy"
                  whileHover={
                    reduceMotion ? undefined : { scale: 1.1 }
                  }
                  transition={{ duration: 0.55, ease: easeOut }}
                />
              </motion.figure>
            ))}
          </div>
        </div>
      ) : null}
    </motion.article>
  );
}

export function PortfolioProjectsSection() {
  const reduceMotion = useReducedMotion() ?? false;

  return (
    <>
      <PortfolioIndex />
      {PORTFOLIO_PROJECTS.map((project, i) => (
        <CaseStudy
          key={project.id}
          project={project}
          reduceMotion={reduceMotion}
          flip={i % 2 === 1}
        />
      ))}

      <WorkGuideFaqSection faqs={[...PORTFOLIO_FAQS]} />

      <motion.section
        className="border-t border-[#B9A6D1]/12 bg-[#160a1c] px-4 py-16 text-center sm:px-6 sm:py-20"
        initial={reduceMotion ? false : { opacity: 0, y: 28 }}
        whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.35 }}
        transition={{ duration: 0.65, ease: easeOut }}
      >
        <p className="font-mono-accent text-[11px] uppercase tracking-[0.24em] text-[#E8A9C2]">
          Next
        </p>
        <h2 className="mt-3 font-heading text-2xl font-bold text-[#F8F6FB] sm:text-3xl">
          Have a project like these?
        </h2>
        <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-[#B9A6D1]">
          Tell us the business problem. Products we sell stay on Our Products;
          custom builds and partnerships start with a clear scope.
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <motion.div
            whileHover={reduceMotion ? undefined : { scale: 1.05, y: -2 }}
            whileTap={reduceMotion ? undefined : { scale: 0.97 }}
          >
            <Link
              to="/contact"
              onClick={() => soundEngine.playClick("soft")}
              className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#E8A9C2] to-[#d892ad] px-6 py-3 font-heading text-sm font-semibold text-[#1E1024]"
            >
              Discuss your project
              <ArrowUpRight className="h-4 w-4" aria-hidden />
            </Link>
          </motion.div>
          <motion.div
            whileHover={reduceMotion ? undefined : { scale: 1.04, y: -2 }}
            whileTap={reduceMotion ? undefined : { scale: 0.97 }}
          >
            <Link
              to="/our-products"
              onClick={() => soundEngine.playClick("soft")}
              className="inline-flex items-center gap-2 rounded-full border border-[#B9A6D1]/40 px-6 py-3 font-heading text-sm font-semibold text-[#F8F6FB]"
            >
              View products
            </Link>
          </motion.div>
        </div>
      </motion.section>
    </>
  );
}
