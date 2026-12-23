'use client';

import { useEffect, useRef, useState, type ReactNode } from 'react';

/**
 * Drop-in Next.js / React component — Dark Plum Three-Phase Project Card Wheel.
 * Copy this entire file directly into your project (e.g. components/ProjectWheelSection.tsx).
 *
 * Replace `PROJECTS` below with your real project records and swap `<a href={project.href}>`
 * for Next.js `<Link href={project.href}>` if you prefer client-side route transitions.
 * Optional: pass `imageUrl` on any project to display a faded background photograph
 * behind the card copy; if omitted, the crisp built-in vector backdrop renders automatically.
 *
 * Scroll choreography (sticky runway, zero external dependencies):
 *  - On load / section entry (automatic, no scroll required): Cards bloom out from the center
 *    into a spacious 360° circle.
 *  - Scroll 0% -> 34%:   ALL cards sweep into the bottom-right corner (last card first, first card last).
 *  - Scroll 34% -> 100%: Immediately with zero pause, ALL cards glide continuously out of the
 *                        bottom-right corner along one uniform curved semi-circle arc (no hitch
 *                        between the first 5 cards and the rest) and stop strictly when the LAST
 *                        card rests flush in the bottom-right corner (+58°).
 */

export type ProjectTypeTag = 'Proprietary' | 'Client Project';

export interface ProjectCardItem {
  id: string;
  index: string;
  account: string;
  name: string;
  subtitle: string;
  description: string;
  typeTag: ProjectTypeTag;
  category: string;
  href: string;
  imageUrl?: string;
  renderBackdrop: (uid: string) => ReactNode;
}

const PROJECTS: ProjectCardItem[] = [
  {
    id: 'kiduart',
    index: '01',
    account: 'Trevyk Technologies',
    name: 'KIDUART',
    subtitle: 'Connected school ERP platform',
    description:
      'Cloud-based school management platform connecting admissions, attendance, fees, examinations and parent communication.',
    typeTag: 'Proprietary',
    category: 'School ERP · Education Technology',
    href: 'https://www.kiduart.com',
    imageUrl: '/portfolio/projects/kiduart-erp-hero.png',
    renderBackdrop: (uid) => (
      <svg viewBox="0 0 288 388" className="h-full w-full block" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <defs>
          <linearGradient id={`${uid}-g1`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#f3dce0" stopOpacity="0.32" />
            <stop offset="100%" stopColor="#6a3b7c" stopOpacity="0.06" />
          </linearGradient>
        </defs>
        <g stroke="#f3dce0" strokeOpacity="0.16" fill="none">
          <rect x="26" y="34" width="236" height="140" rx="12" />
          <line x1="26" y1="68" x2="262" y2="68" />
          <line x1="104" y1="68" x2="104" y2="174" />
          <rect x="124" y="88" width="118" height="22" rx="4" fill={`url(#${uid}-g1)`} stroke="none" />
          <rect x="124" y="120" width="84" height="12" rx="3" fill="#f3dce0" fillOpacity="0.18" stroke="none" />
          <rect x="124" y="140" width="102" height="12" rx="3" fill="#f3dce0" fillOpacity="0.12" stroke="none" />
        </g>
        <circle cx="236" cy="56" r="68" fill="#8b4fa0" fillOpacity="0.22" />
      </svg>
    ),
  },
  {
    id: 'agl-creatives',
    index: '02',
    account: 'AGL Creatives',
    name: 'AGL Creatives',
    subtitle: 'Packaging & printing website',
    description:
      'A structured digital catalogue and quotation journey for a printing and packaging business.',
    typeTag: 'Client Project',
    category: 'Printing & Packaging · Website',
    href: 'https://www.aglcreatives.in',
    imageUrl: '/portfolio/projects/agl-hero-screenshot.jpg',
    renderBackdrop: (uid) => (
      <svg viewBox="0 0 288 388" className="h-full w-full block" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <defs>
          <radialGradient id={`${uid}-g2`} cx="75%" cy="22%" r="55%">
            <stop offset="0%" stopColor="#f3dce0" stopOpacity="0.28" />
            <stop offset="100%" stopColor="#2b1235" stopOpacity="0" />
          </radialGradient>
        </defs>
        <rect width="288" height="388" fill={`url(#${uid}-g2)`} />
        <g stroke="#f3dce0" strokeOpacity="0.2" strokeWidth="1.2" fill="none">
          <path d="M24 140 C82 98, 128 158, 190 92 C222 58, 250 66, 270 46" />
          <path d="M24 176 C94 134, 146 184, 214 128 C240 106, 256 98, 274 84" strokeOpacity="0.12" />
          <circle cx="104" cy="126" r="5" fill="#f3dce0" fillOpacity="0.35" />
          <circle cx="190" cy="92" r="7" fill="#f3dce0" fillOpacity="0.45" />
          <circle cx="242" cy="64" r="4" fill="#f3dce0" fillOpacity="0.3" />
        </g>
      </svg>
    ),
  },
  {
    id: 'sports-academy-software',
    index: '03',
    account: 'Trevyk Technologies',
    name: 'Sports Academy Management Software',
    subtitle: 'Centralized academy operations',
    description:
      'An in-house platform for athletes, coaches, schedules, attendance, fees and performance workflows.',
    typeTag: 'Proprietary',
    category: 'Sports Technology · In Development',
    href: '#chapter-05-selected-work',
    imageUrl: '/portfolio/images/Sports-Academy-Management.png',
    renderBackdrop: (uid) => (
      <svg viewBox="0 0 288 388" className="h-full w-full block" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <defs>
          <linearGradient id={`${uid}-g3`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#f3dce0" stopOpacity="0.28" />
            <stop offset="100%" stopColor="#f3dce0" stopOpacity="0.02" />
          </linearGradient>
        </defs>
        <g>
          <rect x="28" y="34" width="110" height="148" rx="14" fill={`url(#${uid}-g3)`} />
          <rect x="150" y="34" width="110" height="72" rx="12" fill="#f3dce0" fillOpacity="0.14" />
          <rect x="150" y="118" width="110" height="64" rx="12" fill="#f3dce0" fillOpacity="0.1" />
          <circle cx="204" cy="148" r="22" fill="none" stroke="#f3dce0" strokeOpacity="0.2" strokeWidth="1.5" />
        </g>
      </svg>
    ),
  },
  {
    id: 'confidential-product-platform',
    index: '04',
    account: 'Confidential engagement',
    name: 'Operations Platform',
    subtitle: 'Structured internal operations',
    description:
      'A confidential digital platform for structuring complex internal operations and approvals.',
    typeTag: 'Proprietary',
    category: 'Business Systems · In Development',
    href: '#chapter-05-selected-work',
    renderBackdrop: (uid) => (
      <svg viewBox="0 0 288 388" className="h-full w-full block" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <defs>
          <linearGradient id={`${uid}-g4`} x1="0" y1="1" x2="0" y2="0">
            <stop offset="0%" stopColor="#f3dce0" stopOpacity="0.05" />
            <stop offset="100%" stopColor="#f3dce0" stopOpacity="0.34" />
          </linearGradient>
        </defs>
        <g transform="translate(26, 48)">
          {[42, 68, 56, 94, 82, 126, 148].map((h, idx) => (
            <rect
              key={idx}
              x={idx * 34}
              y={150 - h}
              width="20"
              height={h}
              rx="4"
              fill={`url(#${uid}-g4)`}
            />
          ))}
          <line x1="0" y1="150" x2="236" y2="150" stroke="#f3dce0" strokeOpacity="0.2" />
        </g>
      </svg>
    ),
  },
  {
    id: 'confidential-ai-workflow',
    index: '05',
    account: 'Confidential engagement',
    name: 'AI Workflow Assistant',
    subtitle: 'Applied AI with human review',
    description:
      'A scoped AI-assisted workflow built around operational knowledge, review controls and automation.',
    typeTag: 'Proprietary',
    category: 'Applied AI · In Development',
    href: '#chapter-05-selected-work',
    renderBackdrop: (uid) => (
      <svg viewBox="0 0 288 388" className="h-full w-full block" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <defs>
          <radialGradient id={`${uid}-g5`} cx="50%" cy="28%" r="48%">
            <stop offset="0%" stopColor="#d9a7c7" stopOpacity="0.34" />
            <stop offset="100%" stopColor="#2b1235" stopOpacity="0" />
          </radialGradient>
        </defs>
        <rect width="288" height="388" fill={`url(#${uid}-g5)`} />
        <g stroke="#f3dce0" strokeOpacity="0.2" fill="none">
          <circle cx="198" cy="108" r="64" />
          <circle cx="198" cy="108" r="42" strokeDasharray="4 5" />
          <circle cx="122" cy="128" r="50" strokeOpacity="0.12" />
        </g>
      </svg>
    ),
  },
  {
    id: 'confidential-growth-system',
    index: '06',
    account: 'Confidential engagement',
    name: 'Digital Growth System',
    subtitle: 'Discovery-to-enquiry journeys',
    description:
      'A confidential growth engagement focused on improving discovery, enquiries and connected customer journeys.',
    typeTag: 'Proprietary',
    category: 'Growth Technology · In Development',
    href: '#chapter-05-selected-work',
    renderBackdrop: (uid) => (
      <svg viewBox="0 0 288 388" className="h-full w-full block" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <defs>
          <radialGradient id={`${uid}-g6`} cx="28%" cy="24%" r="52%">
            <stop offset="0%" stopColor="#f3dce0" stopOpacity="0.25" />
            <stop offset="100%" stopColor="#2b1235" stopOpacity="0" />
          </radialGradient>
        </defs>
        <rect width="288" height="388" fill={`url(#${uid}-g6)`} />
        <g stroke="#f3dce0" strokeOpacity="0.2" strokeWidth="1.2" fill="none">
          <rect x="44" y="48" width="60" height="38" rx="8" />
          <rect x="176" y="48" width="68" height="38" rx="8" />
          <rect x="108" y="132" width="76" height="40" rx="8" fill="#f3dce0" fillOpacity="0.12" />
          <path d="M104 67 H176 M74 86 V152 H108 M210 86 V152 H184" />
        </g>
      </svg>
    ),
  },
  {
    id: 'medcore-portal',
    index: '07',
    account: 'CareBridge Clinics',
    name: 'MedCore Portal',
    subtitle: 'Patient scheduling & EHR sync',
    description:
      'Unified booking, digital intake forms, and clinician dashboards built for rapid daily throughput.',
    typeTag: 'Client Project',
    category: 'Healthcare Web App',
    href: '/portfolio/medcore-portal',
    renderBackdrop: (uid) => (
      <svg viewBox="0 0 288 388" className="h-full w-full block" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <defs>
          <linearGradient id={`${uid}-g7`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#f3dce0" stopOpacity="0.24" />
            <stop offset="100%" stopColor="#2b1235" stopOpacity="0" />
          </linearGradient>
        </defs>
        <g transform="translate(178, 98)">
          <circle r="68" fill={`url(#${uid}-g7)`} />
          <path d="M-24 0 H24 M0 -24 V24" stroke="#f3dce0" strokeOpacity="0.34" strokeWidth="12" strokeLinecap="round" />
        </g>
        <g stroke="#f3dce0" strokeOpacity="0.14" strokeWidth="1" fill="none">
          <line x1="28" y1="168" x2="260" y2="168" />
          <line x1="28" y1="146" x2="128" y2="146" />
        </g>
      </svg>
    ),
  },
  {
    id: 'freightgrid-tms',
    index: '08',
    account: 'Apex Freightline',
    name: 'FreightGrid TMS',
    subtitle: 'Dispatch & fleet visibility',
    description:
      'Route optimization, live shipment milestones, and carrier settlement tracking in one command view.',
    typeTag: 'Client Project',
    category: 'Logistics Platform',
    href: '/portfolio/freightgrid-tms',
    renderBackdrop: (uid) => (
      <svg viewBox="0 0 288 388" className="h-full w-full block" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <defs>
          <radialGradient id={`${uid}-g8`} cx="70%" cy="28%" r="55%">
            <stop offset="0%" stopColor="#f3dce0" stopOpacity="0.22" />
            <stop offset="100%" stopColor="#2b1235" stopOpacity="0" />
          </radialGradient>
        </defs>
        <rect width="288" height="388" fill={`url(#${uid}-g8)`} />
        <g stroke="#f3dce0" strokeOpacity="0.2" strokeWidth="1.2" fill="none">
          {Array.from({ length: 5 }).map((_, i) => (
            <line key={`h-${i}`} x1="22" y1={42 + i * 32} x2="266" y2={42 + i * 32} strokeOpacity="0.08" />
          ))}
          <path d="M36 154 Q112 72 178 118 T254 58" strokeDasharray="5 5" strokeOpacity="0.45" />
          <circle cx="36" cy="154" r="5" fill="#f3dce0" fillOpacity="0.5" />
          <circle cx="254" cy="58" r="6" fill="#f3dce0" fillOpacity="0.65" />
        </g>
      </svg>
    ),
  },
  {
    id: 'signalboard-bi',
    index: '09',
    account: 'Trevyk Labs',
    name: 'SignalBoard BI',
    subtitle: 'Executive KPI warehouse',
    description:
      'Cross-department analytics workspace unifying revenue trends, retention cohorts, and margin alerts.',
    typeTag: 'Proprietary',
    category: 'Data Analytics',
    href: '/portfolio/signalboard-bi',
    renderBackdrop: (uid) => (
      <svg viewBox="0 0 288 388" className="h-full w-full block" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <defs>
          <radialGradient id={`${uid}-g9`} cx="62%" cy="24%" r="55%">
            <stop offset="0%" stopColor="#f3dce0" stopOpacity="0.3" />
            <stop offset="100%" stopColor="#2b1235" stopOpacity="0" />
          </radialGradient>
        </defs>
        <rect width="288" height="388" fill={`url(#${uid}-g9)`} />
        <g transform="translate(174, 108)" fill="none" stroke="#f3dce0">
          <circle r="62" strokeOpacity="0.14" strokeWidth="14" />
          <path d="M0 -62 A62 62 0 0 1 54 30" strokeOpacity="0.4" strokeWidth="14" strokeLinecap="round" />
          <path d="M54 30 A62 62 0 0 1 -50 36" strokeOpacity="0.24" strokeWidth="14" />
        </g>
      </svg>
    ),
  },
];

const DISPLAY_PROJECTS = PROJECTS.slice(0, 6);

// Scroll progress phase boundaries [0..1]
// Circle bloom happens AUTOMATICALLY on load / section entry (not tied to scroll).
const PHASE_GATHER_END = 0.34; // Scroll 0% -> 34%: All cards sweep into bottom-right (LAST card first, FIRST card last)
// Scroll 34% -> 100%: ONE continuous unbroken semi-circle conveyor (zero pause, zero split hitch).

const ARC_STEP_DEG = 29;
const RIGHT_ANCHOR_DEG = 58; // Final resting angle of the LAST card (flush at bottom-right corner)
const SPAWN_ANGLE_DEG = 86;  // Angle right inside bottom-right corner for zero-delay emergence
const RUNWAY_HEIGHT_VH = 600;

interface ViewportMetrics {
  vw: number;
  vh: number;
  cardW: number;
  cardH: number;
  circleRadiusX: number;
  circleRadiusY: number;
  circleScale: number;
  semiRadius: number;
  semiPivotY: number;
}

function computeMetrics(vw: number, vh: number): ViewportMetrics {
  const scale = Math.min(Math.max(Math.min(vw / 1440, vh / 860), 0.58), 1.04);
  const cardW = Math.round(288 * scale);
  const cardH = Math.round(388 * scale);

  // Generous full-circle dimensions so cards sit well-separated with zero bunching
  const circleScale = vw < 640 ? 0.42 : 0.55;
  const halfCardH = cardH * circleScale * 0.5;
  const circleRadiusX = Math.max(Math.min(vw * 0.37, 405 * scale), 125);
  const circleRadiusY = Math.max(Math.min(vh * 0.46 - halfCardH - 18, 280 * scale), 130);

  // Semi-circle arc positioned so ±58° cards anchor flush into bottom-left and bottom-right corners
  const semiRadius = Math.round(610 * scale);
  const semiPivotY = semiRadius + Math.round(cardH * 0.02);

  return {
    vw,
    vh,
    cardW,
    cardH,
    circleRadiusX,
    circleRadiusY,
    circleScale,
    semiRadius,
    semiPivotY,
  };
}

function clamp01(v: number): number {
  return Math.min(Math.max(v, 0), 1);
}

function easeOutCubic(t: number): number {
  return 1 - Math.pow(1 - t, 3);
}

function easeInCubic(t: number): number {
  return t * t * t;
}

function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

function lerpAngle(fromDeg: number, toDeg: number, t: number): number {
  const diff = ((((toDeg - fromDeg) % 360) + 540) % 360) - 180;
  return fromDeg + diff * t;
}

interface CardTransformState {
  x: number;
  y: number;
  rot: number;
  scale: number;
  opacity: number;
  zIndex: number;
}

function computeCardState(
  index: number,
  total: number,
  introProgress: number,
  scrollProgress: number,
  m: ViewportMetrics,
): CardTransformState {
  const lastIndex = Math.max(total - 1, 1);
  const centerIndex = lastIndex / 2;

  // Starting stack before automatic mount bloom completes
  const stackX = (index - centerIndex) * 4;
  const stackY = (index - centerIndex) * -2;
  const stackRot = (index - centerIndex) * 2;
  const stackScale = 0.42;

  // Complete spacious 360° circle position
  const circleDeg = -90 + (index * 360) / total;
  const circleRad = (circleDeg * Math.PI) / 180;
  const fullCircleX = Math.cos(circleRad) * m.circleRadiusX;
  const fullCircleY = Math.sin(circleRad) * m.circleRadiusY;
  const fullCircleRot = circleDeg + 90;
  const fullCircleScale = m.circleScale;

  // Auto-bloom from center stack -> full circle on mount / entry
  const bloomStagger = (index / lastIndex) * 0.16;
  const bloomT = easeOutCubic(clamp01((introProgress - bloomStagger) / (1 - bloomStagger)));
  const circleX = lerp(stackX, fullCircleX, bloomT);
  const circleY = lerp(stackY, fullCircleY, bloomT);
  const circleRot = lerp(stackRot, fullCircleRot, bloomT);
  const circleScale = lerp(stackScale, fullCircleScale, bloomT);
  const circleOpacity = lerp(0.55, 1, bloomT);

  // Off-screen bottom-right pocket where all cards gather and immediately re-emerge
  const parkX = m.vw * 0.54 + m.cardW * 0.2;
  const parkY = m.vh * 0.54 + m.cardH * 0.18;
  const parkRot = 68;
  const parkScale = 0.78;

  // Phase A (scroll 0 -> 0.34): Gather ALL cards into bottom-right — LAST card first, FIRST card last
  if (scrollProgress <= PHASE_GATHER_END) {
    const pA = clamp01(scrollProgress / PHASE_GATHER_END);
    const reverseOrder = lastIndex - index; // Card 09 -> 0 (first), Card 01 -> 8 (last)
    const staggerStart = (reverseOrder / lastIndex) * 0.48;
    const localT = clamp01((pA - staggerStart) / 0.52);
    const t = easeInCubic(localT);

    // Keep cards crisp until they tuck right into the bottom-right corner
    const opacity = t > 0.82 ? circleOpacity * lerp(1, 0, (t - 0.82) / 0.18) : circleOpacity;

    return {
      x: lerp(circleX, parkX, t),
      y: lerp(circleY, parkY, t),
      rot: lerpAngle(circleRot, parkRot, t),
      scale: lerp(circleScale, parkScale, t),
      opacity,
      zIndex: 20 + reverseOrder,
    };
  }

  // Continuous Phase B (scroll 0.34 -> 1.00): Zero delay, ONE unbroken parade along the curved semi-circle.
  // Card 01 emerges first from bottom-right (+104°), glides steadily left, followed evenly by every card
  // at ARC_STEP_DEG spacing with NO pause after the first 5 cards.
  // Ends strictly when the LAST card rests flush at RIGHT_ANCHOR_DEG (+58° bottom-right).
  const u = clamp01((scrollProgress - PHASE_GATHER_END) / (1 - PHASE_GATHER_END));
  const startHeadAngle = SPAWN_ANGLE_DEG;
  const endHeadAngle = RIGHT_ANCHOR_DEG - lastIndex * ARC_STEP_DEG;
  const headAngle = lerp(startHeadAngle, endHeadAngle, u);

  const currentAngle = headAngle + index * ARC_STEP_DEG;
  const rad = (currentAngle * Math.PI) / 180;
  const absAngle = Math.abs(currentAngle);

  // Smooth fade-in leaving bottom-right (+92° -> +72°) and fade-out leaving bottom-left (-72° -> -96°)
  let opacity = 1;
  if (currentAngle > 72) {
    opacity = clamp01(1 - (currentAngle - 72) / 20);
  } else if (currentAngle < -72) {
    opacity = clamp01(1 - (-currentAngle - 72) / 24);
  }

  return {
    x: Math.sin(rad) * m.semiRadius,
    y: m.semiPivotY - Math.cos(rad) * m.semiRadius,
    rot: currentAngle,
    scale: 1,
    opacity,
    zIndex: Math.round(50 - absAngle * 0.38),
  };
}

function ProjectCardContent({ project }: { project: ProjectCardItem }) {
  const [imageFailed, setImageFailed] = useState(false);
  const showImage = Boolean(project.imageUrl) && !imageFailed;

  return (
    <article className="group relative flex h-full w-full flex-col justify-between overflow-hidden rounded-[22px] border border-[#f3dce0]/18 bg-[#24102c] p-5 text-left transition-colors duration-200 hover:border-[#f3dce0]/50">
      {/* Faded Project Backdrop Image or Fallback Graphic */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        {showImage ? (
          <img
            src={project.imageUrl}
            alt=""
            referrerPolicy="no-referrer"
            onError={() => setImageFailed(true)}
            className="h-full w-full object-cover opacity-35 transition-transform duration-300 group-hover:scale-105"
          />
        ) : (
          <div className="h-full w-full opacity-90 transition-transform duration-300 group-hover:scale-105">
            {project.renderBackdrop(`proj-${project.id}`)}
          </div>
        )}
        {/* Measured plum gradient scrim keeping text razor-legible */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#1a0a21] via-[#261130]/82 to-[#2e1437]/45" />
      </div>

      {/* Top Row: Index, Account, Type Tag */}
      <div className="relative z-10 flex items-start justify-between gap-3">
        <div className="min-w-0">
          <div className="flex items-center gap-2 font-[family-name:var(--font-mono)] text-[10px] tracking-[0.12em] text-[#e7d1db]/85 uppercase tabular-nums">
            <span>{project.index}</span>
            <span aria-hidden="true">·</span>
            <span className="truncate">{project.account}</span>
          </div>
          <p className="mt-1.5 text-[11px] font-medium text-[#cbb5d3]">
            {project.category}
          </p>
        </div>

        <span
          className={`shrink-0 rounded-full px-2.5 py-1 text-[10px] font-semibold tracking-[0.02em] whitespace-nowrap ${
            project.typeTag === 'Proprietary'
              ? 'bg-[#f3dce0] text-[#2b1235]'
              : 'border border-[#f3dce0]/28 bg-[#3d214a]/80 text-[#f3dce0]'
          }`}
        >
          {project.typeTag}
        </span>
      </div>

      {/* Bottom Content Block: Title, Subtitle, Short Detail, CTA */}
      <div className="relative z-10 mt-auto pt-8">
        <h3 className="font-[family-name:var(--font-display)] text-[22px] leading-[1.12] font-bold tracking-tight text-white">
          {project.name}
        </h3>
        <p className="mt-1.5 text-xs font-medium text-[#f3dce0]">
          {project.subtitle}
        </p>
        <p className="mt-2.5 line-clamp-3 text-[12px] leading-relaxed text-[#d7c5dd]">
          {project.description}
        </p>

        <div className="mt-4 pt-3.5 border-t border-[#f3dce0]/14">
          <a
            href={project.href}
            className="inline-flex w-full items-center justify-between rounded-lg bg-[#f3dce0] px-4 py-2.5 text-xs font-semibold text-[#2b1235] transition-colors duration-200 hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white whitespace-nowrap"
          >
            <span>View Case Study</span>
            <svg
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
              className="transition-transform duration-200 group-hover:translate-x-0.5"
            >
              <path d="M5 12h14M13 5l7 7-7 7" />
            </svg>
          </a>
        </div>
      </div>
    </article>
  );
}

export default function App() {
  const runwayRef = useRef<HTMLElement | null>(null);
  const rafRef = useRef<number | null>(null);
  const targetProgressRef = useRef(0);
  const smoothProgressRef = useRef(0);

  const [metrics, setMetrics] = useState<ViewportMetrics>(() =>
    computeMetrics(1440, 900),
  );
  const [introProgress, setIntroProgress] = useState(0);
  const [progress, setProgress] = useState(0);
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  useEffect(() => {
    const update = () => {
      setMetrics(computeMetrics(window.innerWidth, window.innerHeight));
    };
    update();
    window.addEventListener('resize', update);
    return () => window.removeEventListener('resize', update);
  }, []);

  // Automatically bloom cards from center stack into a big 360° circle on mount / entry
  useEffect(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const el = runwayRef.current;
    const alreadyScrolledDeep =
      el !== null && -el.getBoundingClientRect().top > window.innerHeight * 0.08;
    if (reducedMotion || alreadyScrolledDeep) {
      setIntroProgress(1);
      return;
    }

    let frameId: number | null = null;
    let started = false;

    const startBloom = () => {
      if (started) return;
      started = true;
      const startTime = performance.now();
      const durationMs = 1050;

      const step = (now: number) => {
        const elapsed = (now - startTime) / durationMs;
        if (elapsed >= 1) {
          setIntroProgress(1);
          frameId = null;
          return;
        }
        setIntroProgress(elapsed);
        frameId = requestAnimationFrame(step);
      };

      frameId = requestAnimationFrame(step);
    };

    if (!el || typeof IntersectionObserver === 'undefined') {
      startBloom();
      return () => {
        if (frameId !== null) cancelAnimationFrame(frameId);
      };
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          startBloom();
          observer.disconnect();
        }
      },
      { threshold: 0.08 },
    );
    observer.observe(el);

    return () => {
      observer.disconnect();
      if (frameId !== null) cancelAnimationFrame(frameId);
    };
  }, []);

  useEffect(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const readProgress = () => {
      const runway = runwayRef.current;
      if (!runway) return;
      const rect = runway.getBoundingClientRect();
      const maxScroll = runway.offsetHeight - window.innerHeight;
      if (maxScroll <= 0) {
        targetProgressRef.current = 0;
        return;
      }
      const scrolled = Math.min(Math.max(-rect.top, 0), maxScroll);
      targetProgressRef.current = scrolled / maxScroll;
    };

    const tick = () => {
      const target = targetProgressRef.current;
      const current = smoothProgressRef.current;
      const delta = target - current;

      if (reducedMotion || Math.abs(delta) < 0.0004) {
        smoothProgressRef.current = target;
        setProgress(target);
        rafRef.current = null;
        return;
      }

      const next = current + delta * 0.13;
      smoothProgressRef.current = next;
      setProgress(next);
      rafRef.current = requestAnimationFrame(tick);
    };

    const onScroll = () => {
      readProgress();
      if (rafRef.current === null) {
        rafRef.current = requestAnimationFrame(tick);
      }
    };

    readProgress();
    smoothProgressRef.current = targetProgressRef.current;
    setProgress(targetProgressRef.current);

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  return (
    <section
      ref={runwayRef}
      aria-label="Project showcase cards"
      className="relative w-full bg-[#2b1235]"
      style={{ height: `${RUNWAY_HEIGHT_VH}vh` }}
    >
      <div className="sticky top-0 h-screen w-full overflow-hidden bg-[radial-gradient(circle_at_50%_46%,#442152_0%,#2e1437_52%,#220d2a_100%)]">
        {/* Centered coordinate stage for unified 3-phase motion */}
        <div className="relative h-full w-full">
          {DISPLAY_PROJECTS.map((project, index) => {
            const state = computeCardState(
              index,
              DISPLAY_PROJECTS.length,
              introProgress,
              progress,
              metrics,
            );
            if (state.opacity <= 0.01) {
              return null;
            }

            const isHovered = hoveredId === project.id;
            const shadow = isHovered
              ? '0 38px 80px -18px rgba(10, 2, 14, 0.72), 0 0 0 1px rgba(243, 220, 224, 0.25)'
              : '0 22px 48px -20px rgba(10, 2, 14, 0.62)';

            return (
              <div
                key={project.id}
                className="absolute left-1/2 top-1/2"
                style={{
                  width: `${metrics.cardW}px`,
                  height: `${metrics.cardH}px`,
                  zIndex: isHovered ? 120 : state.zIndex,
                  opacity: state.opacity,
                  transform: `translate(-50%, -50%) translate3d(${state.x.toFixed(2)}px, ${state.y.toFixed(2)}px, 0) rotate(${state.rot.toFixed(2)}deg) scale(${state.scale.toFixed(4)})`,
                  willChange: 'transform, opacity',
                  pointerEvents: state.opacity < 0.25 ? 'none' : 'auto',
                }}
              >
                <div
                  onMouseEnter={() => setHoveredId(project.id)}
                  onMouseLeave={() => setHoveredId((prev) => (prev === project.id ? null : prev))}
                  onFocusCapture={() => setHoveredId(project.id)}
                  onBlurCapture={() => setHoveredId((prev) => (prev === project.id ? null : prev))}
                  className="h-full w-full rounded-[22px]"
                  style={{
                    transform: isHovered ? 'translateY(-14px) scale(1.07)' : 'translateY(0) scale(1)',
                    boxShadow: shadow,
                    transition:
                      'transform 220ms cubic-bezier(0.16, 1, 0.3, 1), box-shadow 220ms cubic-bezier(0.16, 1, 0.3, 1)',
                  }}
                >
                  <ProjectCardContent project={project} />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
