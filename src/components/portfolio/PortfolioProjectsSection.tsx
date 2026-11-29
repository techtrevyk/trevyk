import { ArrowUpRight, Lock } from "lucide-react";
import { Link } from "react-router-dom";
import { motion, useReducedMotion } from "motion/react";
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
  const className = primary
    ? "group inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#E8A9C2] to-[#d892ad] px-5 py-2.5 font-heading text-sm font-semibold text-[#1E1024] shadow-[0_8px_26px_rgba(232,169,194,0.28)] transition hover:brightness-105"
    : "group inline-flex items-center gap-2 rounded-full border border-[#B9A6D1]/38 bg-[#1E1024]/50 px-5 py-2.5 font-heading text-sm font-semibold text-[#F8F6FB] transition hover:border-[#E8A9C2]/50 hover:text-[#E8A9C2]";

  const inner = (
    <>
      <span>{cta.label}</span>
      <ArrowUpRight className="h-3.5 w-3.5 shrink-0" aria-hidden />
    </>
  );

  if (cta.external) {
    return (
      <a
        href={cta.href}
        target="_blank"
        rel="noopener noreferrer"
        onClick={() => soundEngine.playClick("soft")}
        className={className}
      >
        {inner}
      </a>
    );
  }

  return (
    <Link
      to={cta.href}
      onClick={() => soundEngine.playClick("soft")}
      className={className}
    >
      {inner}
    </Link>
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
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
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
        </div>

        <ul className="mt-8 divide-y divide-[#B9A6D1]/15 border-y border-[#B9A6D1]/15">
          {PUBLIC_PROJECTS.map((project, i) => (
            <motion.li
              key={project.id}
              initial={reduceMotion ? false : { opacity: 0, y: 12 }}
              whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.4, delay: i * 0.05 }}
            >
              <a
                href={`#${project.id}`}
                onClick={() => soundEngine.playClick("soft")}
                className="group grid grid-cols-[4.5rem_1fr_auto] items-center gap-3 py-4 sm:grid-cols-[5.5rem_6.5rem_1fr_auto_auto] sm:gap-5 sm:py-5"
              >
                <span className="font-mono-accent text-sm text-[#E8A9C2]">
                  {project.index}
                </span>
                <span className="hidden overflow-hidden rounded-lg border border-[#B9A6D1]/25 sm:block">
                  <img
                    src={project.visualSrc}
                    alt=""
                    className={`aspect-[16/10] w-full ${
                      project.id === "agl-creatives"
                        ? "object-contain bg-[#0f0c1c] p-1.5"
                        : "object-cover"
                    }`}
                    loading="lazy"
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
                <ArrowUpRight className="h-4 w-4 text-[#B9A6D1] transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#E8A9C2]" />
              </a>
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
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
      initial={reduceMotion ? false : { opacity: 0, y: 36 }}
      whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="border-b border-[#B9A6D1]/12 bg-black/25">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center gap-3">
            <span className="font-mono-accent text-sm text-[#E8A9C2]">
              {project.index}
            </span>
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
      </div>

      <div className="mx-auto grid max-w-7xl items-center gap-8 px-4 py-10 sm:gap-10 sm:px-6 sm:py-14 lg:grid-cols-12 lg:gap-12 lg:px-8 lg:py-16">
        <motion.div
          className={`relative flex items-center justify-center lg:col-span-5 ${
            flip ? "lg:order-2" : "lg:order-1"
          }`}
          initial={reduceMotion ? false : { opacity: 0, x: flip ? 28 : -28 }}
          whileInView={reduceMotion ? undefined : { opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
        >
          {project.confidential ? (
            <div className="flex aspect-[4/3] w-full max-w-md flex-col items-center justify-center gap-4 rounded-3xl border border-[#B9A6D1]/25 bg-[#120a14]">
              <div className="flex h-16 w-16 items-center justify-center rounded-2xl border border-[#B9A6D1]/35 bg-[#1E1024] text-[#E8A9C2]">
                <Lock className="h-7 w-7" aria-hidden />
              </div>
              <p className="font-mono-accent text-xs uppercase tracking-[0.22em] text-[#B9A6D1]">
                NDA locked
              </p>
            </div>
          ) : (
            <div className="relative w-full max-w-md">
              <div
                className="pointer-events-none absolute -inset-6 rounded-[2rem] bg-[#6B4A87]/28 blur-3xl"
                aria-hidden
              />
              <motion.div
                className="relative overflow-hidden rounded-2xl border border-[#B9A6D1]/28 bg-[#1E1024]/80 p-3 shadow-[0_24px_60px_rgba(0,0,0,0.4)] sm:p-4"
                whileHover={
                  reduceMotion ? undefined : { y: -6, scale: 1.015 }
                }
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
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
            </div>
          )}
        </motion.div>

        <motion.div
          className={`flex flex-col justify-center lg:col-span-7 ${
            flip ? "lg:order-1" : "lg:order-2"
          }`}
          initial={reduceMotion ? false : { opacity: 0, y: 24 }}
          whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.65, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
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
                initial={reduceMotion ? false : { opacity: 0, y: 10 }}
                whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.12 + i * 0.06, duration: 0.4 }}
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
              {project.meta.stack.map((item) => (
                <span
                  key={item}
                  className="rounded-full border border-[#B9A6D1]/28 bg-[#1E1024]/80 px-2.5 py-1 font-mono-accent text-[10px] text-[#D8CCE6]"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>

          <p className="mt-7 text-[15px] leading-relaxed text-[#E7E1F0]">
            <span className="font-semibold text-[#E8A9C2]">Brief. </span>
            {project.brief}
          </p>
          <p className="mt-4 text-[15px] leading-relaxed text-[#D8CCE6]">
            <span className="font-semibold text-[#E8A9C2]">Approach. </span>
            {project.approach}
          </p>

          {!project.confidential ? (
            <>
              <h4 className="mt-7 font-heading text-xs font-semibold uppercase tracking-[0.16em] text-[#F8F6FB]">
                Delivered
              </h4>
              <ul className="mt-3 grid gap-2 sm:grid-cols-2">
                {project.delivered.map((item) => (
                  <li
                    key={item}
                    className="flex gap-2 text-sm leading-snug text-[#C4B4D8]"
                  >
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#E8A9C2]" />
                    {item}
                  </li>
                ))}
              </ul>

              <h4 className="mt-7 font-heading text-xs font-semibold uppercase tracking-[0.16em] text-[#F8F6FB]">
                Scope
              </h4>
              <ul className="mt-3 flex flex-wrap gap-2">
                {project.modulesOrScope.map((item) => (
                  <li
                    key={item}
                    className="rounded-full border border-[#B9A6D1]/28 bg-[#2A1830]/70 px-3 py-1.5 font-mono-accent text-[11px] text-[#D8CCE6]"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </>
          ) : null}

          {project.visualNote ? (
            <p className="mt-6 rounded-xl border border-[#B9A6D1]/25 bg-[#1E1024]/70 px-4 py-3 font-mono-accent text-[11px] leading-relaxed text-[#B9A6D1]">
              {project.visualNote}
            </p>
          ) : null}

          <div className="mt-8 flex flex-wrap gap-3">
            <ProjectCta cta={project.primaryCta} primary />
            {project.secondaryCta ? (
              <ProjectCta cta={project.secondaryCta} />
            ) : null}
            {project.liveUrl ? (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => soundEngine.playClick("soft")}
                className="inline-flex items-center gap-2 rounded-full border border-[#F8F6FB]/25 px-4 py-2.5 font-heading text-xs font-semibold text-[#F8F6FB] transition hover:border-[#E8A9C2] hover:text-[#E8A9C2]"
              >
                Live site
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden />
              </a>
            ) : null}
          </div>
        </motion.div>
      </div>

      {project.gallery?.length ? (
        <div className="border-t border-[#B9A6D1]/10 px-4 py-10 sm:px-6 lg:px-8">
          <div className="mx-auto grid max-w-7xl gap-4 sm:grid-cols-3">
            {project.gallery.map((shot, i) => (
              <motion.figure
                key={shot.src}
                className="overflow-hidden rounded-2xl border border-[#B9A6D1]/20 bg-[#1E1024]/50"
                initial={reduceMotion ? false : { opacity: 0, y: 16 }}
                whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ delay: i * 0.08, duration: 0.45 }}
                whileHover={reduceMotion ? undefined : { y: -6, scale: 1.02 }}
              >
                <img
                  src={shot.src}
                  alt={shot.alt}
                  className="aspect-[16/10] w-full object-cover"
                  loading="lazy"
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

      <section className="border-t border-[#B9A6D1]/12 bg-[#160a1c] px-4 py-16 text-center sm:px-6 sm:py-20">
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
          <Link
            to="/contact"
            onClick={() => soundEngine.playClick("soft")}
            className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#E8A9C2] to-[#d892ad] px-6 py-3 font-heading text-sm font-semibold text-[#1E1024]"
          >
            Discuss your project
            <ArrowUpRight className="h-4 w-4" aria-hidden />
          </Link>
          <Link
            to="/our-products"
            onClick={() => soundEngine.playClick("soft")}
            className="inline-flex items-center gap-2 rounded-full border border-[#B9A6D1]/40 px-6 py-3 font-heading text-sm font-semibold text-[#F8F6FB]"
          >
            View products
          </Link>
        </div>
      </section>
    </>
  );
}
