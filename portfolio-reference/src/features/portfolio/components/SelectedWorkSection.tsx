import React, { useEffect, useState } from 'react';
import {
  ArrowRight,
  Banknote,
  CalendarCheck,
  ExternalLink,
  GraduationCap,
  Lock,
  MessageSquare,
  Sparkles,
  UserCheck,
  Users,
  X,
} from 'lucide-react';
import { AGL_CASE_STUDY, KIDUART_CASE_STUDY } from '../portfolio.data';
import type {
  AglJourneyStage,
  ContactEnquiryContext,
  KiduartCapability,
} from '../portfolio.types';
import { SectionHeading } from './SectionHeading';
import styles from '../PortfolioPage.module.css';

interface SelectedWorkSectionProps {
  assetBasePath: string;
  contactHref?: string;
  onContactClick?: (context: ContactEnquiryContext) => void;
  onNavigateToChapter: (targetId: string) => void;
}

const renderKiduartIcon = (key: KiduartCapability['iconKey']) => {
  switch (key) {
    case 'student':
      return <UserCheck size={18} aria-hidden="true" />;
    case 'academic':
      return <GraduationCap size={18} aria-hidden="true" />;
    case 'attendance':
      return <CalendarCheck size={18} aria-hidden="true" />;
    case 'finance':
      return <Banknote size={18} aria-hidden="true" />;
    case 'hr':
      return <Users size={18} aria-hidden="true" />;
    case 'access':
      return <Lock size={18} aria-hidden="true" />;
    case 'communication':
      return <MessageSquare size={18} aria-hidden="true" />;
    case 'ai':
      return <Sparkles size={18} aria-hidden="true" />;
  }
};

const getObjectPosition = (crop: AglJourneyStage['cropPosition']) => {
  switch (crop) {
    case 'top':
      return '50% 0%';
    case 'upper':
      return '50% 18%';
    case 'middle':
      return '50% 45%';
    case 'lower':
      return '50% 78%';
    case 'bottom':
      return '50% 100%';
  }
};

export const SelectedWorkSection: React.FC<SelectedWorkSectionProps> = ({
  assetBasePath,
  contactHref,
  onContactClick,
  onNavigateToChapter,
}) => {
  const [lightboxStage, setLightboxStage] = useState<AglJourneyStage | null>(
    null,
  );
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  useEffect(() => {
    if (!lightboxStage) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setLightboxStage(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [lightboxStage]);

  const handleDemoRequest = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (onContactClick) {
      e.preventDefault();
      onContactClick({
        source: 'kiduart-case-study',
        subject: 'KIDUART — Guided Demonstration Request',
      });
      return;
    }
    if (!contactHref) {
      e.preventDefault();
      onNavigateToChapter('chapter-10-contact');
    }
  };

  return (
    <section
      id="chapter-05-selected-work"
      className={styles.sectionDark}
      aria-labelledby="chapter-05-heading"
    >
      <div className={styles.container}>
        <SectionHeading
          chapterNumber="05"
          eyebrow="Our Work"
          title="Ideas Transformed Into Digital Experiences."
          lead="A selection of proprietary products, client solutions and ongoing technology initiatives."
          headingId="chapter-05-heading"
        />

        {/* Selected Work Overview Strip (PDF Page 17) */}
        <div className={styles.selectedOverviewGrid}>
          <article className={styles.overviewCard}>
            <div className={styles.overviewThumb}>
              {!failedImages['kiduart-thumb'] ? (
                <img
                  src={`${assetBasePath}${KIDUART_CASE_STUDY.visualSrc}`}
                  alt={KIDUART_CASE_STUDY.visualAlt}
                  loading="lazy"
                  className={styles.overviewThumbImg}
                  referrerPolicy="no-referrer"
                  onError={() =>
                    setFailedImages((p) => ({ ...p, 'kiduart-thumb': true }))
                  }
                />
              ) : null}
            </div>
            <div className={styles.overviewBody}>
              <div className={styles.unboxedMetaList}>
                Proprietary Product · Live
              </div>
              <h3 className={styles.serviceTitle} style={{ margin: 0 }}>
                {KIDUART_CASE_STUDY.name}
              </h3>
              <p className={styles.challengeDesc}>School Management ERP.</p>
              <p style={{ fontSize: '0.85rem', color: '#DFD2E8', margin: 0 }}>
                Category: Education Technology · Stack:{' '}
                {KIDUART_CASE_STUDY.stack.join(' · ')}
              </p>
              <div style={{ marginTop: '0.5rem' }}>
                <a
                  href={`#${KIDUART_CASE_STUDY.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigateToChapter(KIDUART_CASE_STUDY.id);
                  }}
                  className={styles.inlineLink}
                  style={{ color: '#F4D6D9' }}
                >
                  <span>Product overview</span>
                  <ArrowRight size={15} aria-hidden="true" />
                </a>
              </div>
            </div>
          </article>

          <article className={styles.overviewCard}>
            <div className={styles.overviewThumb}>
              {!failedImages['agl-thumb'] ? (
                <img
                  src={`${assetBasePath}${AGL_CASE_STUDY.heroScreenshotSrc}`}
                  alt={AGL_CASE_STUDY.heroScreenshotAlt}
                  loading="lazy"
                  className={styles.overviewThumbImg}
                  referrerPolicy="no-referrer"
                  onError={() =>
                    setFailedImages((p) => ({ ...p, 'agl-thumb': true }))
                  }
                />
              ) : null}
            </div>
            <div className={styles.overviewBody}>
              <div className={styles.unboxedMetaList}>Client Project · Live</div>
              <h3 className={styles.serviceTitle} style={{ margin: 0 }}>
                {AGL_CASE_STUDY.name}
              </h3>
              <p className={styles.challengeDesc}>
                Printing &amp; Packaging Business Website.
              </p>
              <p style={{ fontSize: '0.85rem', color: '#DFD2E8', margin: 0 }}>
                Industry: Printing &amp; Packaging · Stack: Next.js · TypeScript
              </p>
              <div style={{ marginTop: '0.5rem' }}>
                <a
                  href={`#${AGL_CASE_STUDY.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigateToChapter(AGL_CASE_STUDY.id);
                  }}
                  className={styles.inlineLink}
                  style={{ color: '#F4D6D9' }}
                >
                  <span>Case study</span>
                  <ArrowRight size={15} aria-hidden="true" />
                </a>
              </div>
            </div>
          </article>
        </div>

        {/* ================================================================
            CASE STUDY 01: KIDUART (PDF Pages 18–20)
            ================================================================ */}
        <article
          id={KIDUART_CASE_STUDY.id}
          className={styles.caseStudyLightPanel}
          aria-labelledby="kiduart-case-heading"
        >
          <div className={styles.caseStudyHeroSplit}>
            <div className={styles.caseStudyVisualCol}>
              {!failedImages['kiduart-hero'] ? (
                <img
                  src={`${assetBasePath}${KIDUART_CASE_STUDY.visualSrc}`}
                  alt={KIDUART_CASE_STUDY.visualAlt}
                  loading="lazy"
                  className={styles.caseStudyVisualImg}
                  referrerPolicy="no-referrer"
                  onError={() =>
                    setFailedImages((p) => ({ ...p, 'kiduart-hero': true }))
                  }
                />
              ) : null}
            </div>

            <div className={styles.caseStudyInfoCol}>
              <div className={styles.chapterEyebrowRow}>
                <span className={styles.chapterIndex}>01</span>
                <span className={styles.eyebrowDivider} aria-hidden="true" />
                <span className={styles.chapterEyebrow}>
                  {KIDUART_CASE_STUDY.category}
                </span>
              </div>

              <div className={styles.clientLogoFrame}>
                <img
                  src={`${assetBasePath}${KIDUART_CASE_STUDY.logoSrc}`}
                  alt="KIDUART — Orchestrating Smart Kid Aura logo"
                  loading="lazy"
                  className={styles.clientLogoImg}
                  referrerPolicy="no-referrer"
                />
              </div>

              <h3
                id="kiduart-case-heading"
                className={styles.sectionTitle}
                style={{ fontSize: 'clamp(1.65rem, 2.8vw, 2.3rem)' }}
              >
                {KIDUART_CASE_STUDY.headline}
              </h3>

              <div className={styles.caseStudySubGrid}>
                <div>
                  <h4 className={styles.statementLabel}>The Challenge</h4>
                  <p className={styles.principleDesc}>
                    {KIDUART_CASE_STUDY.challenge}
                  </p>
                </div>
                <div>
                  <h4 className={styles.statementLabel}>Our Solution</h4>
                  <p className={styles.principleDesc}>
                    {KIDUART_CASE_STUDY.solution}
                  </p>
                </div>
              </div>

              <div className={styles.caseStudyFactStrip}>
                <div>
                  <div className={styles.metaLabel}>Development Scope</div>
                  <div className={styles.metaValue}>
                    {KIDUART_CASE_STUDY.scope.join(' · ')}
                  </div>
                </div>
                <div>
                  <div className={styles.metaLabel}>Technology Stack</div>
                  <div className={styles.metaValue}>
                    {KIDUART_CASE_STUDY.stack.join(' · ')}
                  </div>
                </div>
                <div>
                  <div className={styles.metaLabel}>Status</div>
                  <div className={styles.metaValue}>
                    {KIDUART_CASE_STUDY.status}
                  </div>
                </div>
              </div>

              <div>
                <a
                  href={KIDUART_CASE_STUDY.websiteUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.btnPrimaryOnLight}
                >
                  <span>
                    Explore KIDUART — {KIDUART_CASE_STUDY.websiteDisplay}
                  </span>
                  <ExternalLink size={16} aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>

          {/* KIDUART Platform Capabilities (PDF Page 19) */}
          <div className={styles.kiduartModulesPanel}>
            <div className={styles.chapterEyebrowRow}>
              <span className={styles.chapterEyebrow}>
                A Connected School Ecosystem
              </span>
            </div>
            <h4
              className={styles.serviceTitle}
              style={{ color: '#FFFFFF', marginTop: 0 }}
            >
              {KIDUART_CASE_STUDY.capabilitiesHeading}
            </h4>
            <p className={styles.sectionLead}>
              {KIDUART_CASE_STUDY.capabilitiesLead}
            </p>

            <div className={styles.kiduartModulesGrid}>
              {KIDUART_CASE_STUDY.capabilities.map((cap) => (
                <div key={cap.number} className={styles.kiduartModuleCard}>
                  <div
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      marginBottom: '0.75rem',
                      color: '#F4D6D9',
                    }}
                  >
                    {renderKiduartIcon(cap.iconKey)}
                    <span
                      className={styles.tabular}
                      style={{
                        fontFamily: 'var(--trevyk-font-heading)',
                        fontSize: '0.78rem',
                        fontWeight: 700,
                      }}
                    >
                      {cap.number}
                    </span>
                  </div>
                  <h5 className={styles.serviceItemTitle}>{cap.title}</h5>
                  <p className={styles.challengeDesc}>{cap.description}</p>
                </div>
              ))}
            </div>

            <p
              style={{
                marginTop: '1.75rem',
                marginBottom: 0,
                fontFamily: 'var(--trevyk-font-heading)',
                fontSize: '0.88rem',
                fontWeight: 600,
                color: '#F4D6D9',
              }}
            >
              Engineering Highlights:{' '}
              {KIDUART_CASE_STUDY.engineeringHighlights.join(' · ')}
            </p>
          </div>

          {/* KIDUART Engineering in Practice (PDF Page 20) */}
          <div className={styles.kiduartEngSplit}>
            <div style={{ padding: 'clamp(1.75rem, 4vw, 3rem)' }}>
              <div className={styles.chapterEyebrowRow}>
                <span className={styles.chapterEyebrow}>
                  Engineering in Practice
                </span>
              </div>
              <h4
                className={styles.serviceTitle}
                style={{ marginTop: 0, color: '#341A3F' }}
              >
                {KIDUART_CASE_STUDY.engineeringHeading}
              </h4>
              <p className={styles.principleDesc} style={{ marginBottom: '1.5rem' }}>
                {KIDUART_CASE_STUDY.engineeringLead}
              </p>

              {KIDUART_CASE_STUDY.engineeringPoints.map((pt) => (
                <div key={pt.number} className={styles.engRow}>
                  <span className={styles.pillarNum}>{pt.number}</span>
                  <strong
                    style={{
                      fontFamily: 'var(--trevyk-font-heading)',
                      color: '#341A3F',
                    }}
                  >
                    {pt.capability}
                  </strong>
                  <div>
                    <div style={{ fontSize: '0.94rem', color: '#22102A' }}>
                      {pt.howItWorks}
                    </div>
                    <div
                      style={{
                        fontSize: '0.88rem',
                        color: '#593F6E',
                        marginTop: '0.25rem',
                      }}
                    >
                      → {pt.whyItMatters}
                    </div>
                  </div>
                </div>
              ))}

              <div
                style={{
                  marginTop: '1.5rem',
                  display: 'flex',
                  flexWrap: 'wrap',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: '1rem',
                }}
              >
                <div style={{ fontSize: '0.9rem', color: '#5A4667' }}>
                  <strong style={{ color: '#341A3F' }}>
                    {KIDUART_CASE_STUDY.stack.join(' · ')}
                  </strong>{' '}
                  — {KIDUART_CASE_STUDY.codebaseNote}
                </div>
                <a
                  href={contactHref || '#chapter-10-contact'}
                  onClick={handleDemoRequest}
                  className={styles.btnPrimaryOnLight}
                >
                  <span>Request a Guided Demonstration</span>
                  <ArrowRight size={16} aria-hidden="true" />
                </a>
              </div>
            </div>

            <div className={styles.caseStudyVisualCol}>
              {!failedImages['kiduart-arch'] ? (
                <img
                  src={`${assetBasePath}${KIDUART_CASE_STUDY.architectureSrc}`}
                  alt={KIDUART_CASE_STUDY.architectureAlt}
                  loading="lazy"
                  className={styles.caseStudyVisualImg}
                  referrerPolicy="no-referrer"
                  onError={() =>
                    setFailedImages((p) => ({ ...p, 'kiduart-arch': true }))
                  }
                />
              ) : null}
            </div>
          </div>
        </article>

        {/* ================================================================
            CASE STUDY 02: AGL CREATIVES (PDF Pages 21–22)
            ================================================================ */}
        <article
          id={AGL_CASE_STUDY.id}
          className={styles.caseStudyLightPanel}
          style={{ marginBottom: 0 }}
          aria-labelledby="agl-case-heading"
        >
          <div style={{ padding: 'clamp(1.75rem, 4vw, 3rem)' }}>
            <div className={styles.aboutIntroGrid}>
              <div>
                <div className={styles.chapterEyebrowRow}>
                  <span className={styles.chapterIndex}>02</span>
                  <span className={styles.eyebrowDivider} aria-hidden="true" />
                  <span className={styles.chapterEyebrow}>
                    {AGL_CASE_STUDY.category}
                  </span>
                </div>

                <div className={styles.clientLogoFrame}>
                  <img
                    src={`${assetBasePath}${AGL_CASE_STUDY.logoSrc}`}
                    alt="AGL Creatives — Design. Print. Pack. logo"
                    loading="lazy"
                    className={styles.clientLogoImg}
                    referrerPolicy="no-referrer"
                  />
                </div>

                <h3
                  id="agl-case-heading"
                  className={styles.sectionTitle}
                  style={{ fontSize: 'clamp(1.65rem, 2.8vw, 2.3rem)' }}
                >
                  {AGL_CASE_STUDY.name}
                </h3>
                <p
                  style={{
                    fontFamily: 'var(--trevyk-font-heading)',
                    fontSize: '0.82rem',
                    fontWeight: 700,
                    letterSpacing: '0.1em',
                    color: '#593F6E',
                    margin: '0.45rem 0 0.75rem',
                  }}
                >
                  {AGL_CASE_STUDY.tagline}
                </p>
                <p className={styles.aboutBody}>{AGL_CASE_STUDY.headline}</p>

                <div className={styles.caseStudySubGrid}>
                  <div>
                    <h4 className={styles.statementLabel}>The Challenge</h4>
                    <p className={styles.principleDesc}>
                      {AGL_CASE_STUDY.challenge}
                    </p>
                  </div>
                  <div>
                    <h4 className={styles.statementLabel}>Our Solution</h4>
                    <p className={styles.principleDesc}>
                      {AGL_CASE_STUDY.solution}
                    </p>
                  </div>
                </div>

                <p
                  style={{
                    fontSize: '0.88rem',
                    fontWeight: 600,
                    color: '#593F6E',
                    margin: '0 0 1.25rem',
                  }}
                >
                  Delivered Scope: {AGL_CASE_STUDY.scope.join(' · ')}
                </p>

                <a
                  href={AGL_CASE_STUDY.websiteUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.btnPrimaryOnLight}
                >
                  <span>Visit the Live Website</span>
                  <ExternalLink size={16} aria-hidden="true" />
                </a>
              </div>

              <div>
                <div className={styles.aglBrowserFrame}>
                  <div className={styles.aglBrowserBar}>
                    <span className={styles.aglBrowserDot} aria-hidden="true" />
                    <span className={styles.aglBrowserDot} aria-hidden="true" />
                    <span className={styles.aglBrowserDot} aria-hidden="true" />
                    <span style={{ marginLeft: '0.4rem' }}>
                      {AGL_CASE_STUDY.websiteDisplay}
                    </span>
                  </div>
                  <img
                    src={`${assetBasePath}${AGL_CASE_STUDY.heroScreenshotSrc}`}
                    alt={AGL_CASE_STUDY.heroScreenshotAlt}
                    loading="lazy"
                    style={{ width: '100%', height: 'auto' }}
                    referrerPolicy="no-referrer"
                  />
                </div>

                <div className={styles.caseStudyFactStrip}>
                  {AGL_CASE_STUDY.atAGlance.map((fact) => (
                    <div key={fact.label}>
                      <div className={styles.metaLabel}>{fact.label}</div>
                      <div className={styles.metaValue}>{fact.value}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* AGL Catalogue User Journey & Authentic Screenshots (PDF Page 22) */}
          <div className={styles.aglJourneyPanel}>
            <div className={styles.chapterEyebrowRow}>
              <span className={styles.chapterEyebrow}>
                Digital Brand Experience
              </span>
            </div>
            <h4
              className={styles.serviceTitle}
              style={{ color: '#FFFFFF', marginTop: 0 }}
            >
              {AGL_CASE_STUDY.journeyHeading}
            </h4>
            <p className={styles.sectionLead}>{AGL_CASE_STUDY.journeyLead}</p>

            <p
              style={{
                marginTop: '1.25rem',
                fontFamily: 'var(--trevyk-font-heading)',
                fontSize: '0.9rem',
                fontWeight: 600,
                color: '#F4D6D9',
              }}
            >
              User Journey: {AGL_CASE_STUDY.journeyFlow.join(' → ')}
            </p>

            <div className={styles.aglStagesGrid}>
              {AGL_CASE_STUDY.journeyStages.map((stage) => (
                <button
                  key={stage.number}
                  type="button"
                  className={styles.aglStageCard}
                  onClick={() => setLightboxStage(stage)}
                  aria-label={`Inspect ${stage.title} full screenshot`}
                >
                  <div className={styles.aglStageThumb}>
                    <img
                      src={`${assetBasePath}${stage.screenshotSrc}`}
                      alt={stage.screenshotAlt}
                      loading="lazy"
                      className={styles.aglStageImg}
                      style={{
                        objectPosition: getObjectPosition(stage.cropPosition),
                      }}
                      referrerPolicy="no-referrer"
                    />
                  </div>
                  <div>
                    <div
                      className={styles.tabular}
                      style={{
                        fontFamily: 'var(--trevyk-font-heading)',
                        fontSize: '0.78rem',
                        fontWeight: 700,
                        color: '#F4D6D9',
                      }}
                    >
                      {stage.number}
                    </div>
                    <div className={styles.ecosystemNodeTitle}>
                      {stage.title}
                    </div>
                    <p
                      className={styles.challengeDesc}
                      style={{ fontSize: '0.85rem' }}
                    >
                      {stage.description}
                    </p>
                  </div>
                </button>
              ))}
            </div>

            <p
              style={{
                marginTop: '1.75rem',
                marginBottom: 0,
                fontSize: '0.92rem',
                color: '#DFD2E8',
              }}
            >
              {AGL_CASE_STUDY.journeyClosing} Select any stage above to inspect
              the full captured screen.
            </p>
          </div>
        </article>
      </div>

      {/* Accessible Lightbox Modal for AGL Creatives Authentic Screenshots */}
      {lightboxStage ? (
        <div
          className={styles.lightboxBackdrop}
          role="dialog"
          aria-modal="true"
          aria-labelledby="agl-lightbox-title"
          onClick={() => setLightboxStage(null)}
        >
          <div
            className={styles.lightboxDialog}
            onClick={(e) => e.stopPropagation()}
          >
            <div className={styles.lightboxHeader}>
              <div>
                <div
                  style={{
                    fontFamily: 'var(--trevyk-font-heading)',
                    fontSize: '0.78rem',
                    fontWeight: 700,
                    color: '#F4D6D9',
                  }}
                >
                  AGL Creatives · {lightboxStage.number}
                </div>
                <h4
                  id="agl-lightbox-title"
                  style={{
                    fontFamily: 'var(--trevyk-font-heading)',
                    fontSize: '1.1rem',
                    fontWeight: 700,
                    margin: 0,
                  }}
                >
                  {lightboxStage.title} — {lightboxStage.description}
                </h4>
              </div>
              <button
                type="button"
                className={styles.lightboxCloseBtn}
                onClick={() => setLightboxStage(null)}
                aria-label="Close screenshot preview"
              >
                <X size={20} aria-hidden="true" />
              </button>
            </div>
            <div className={styles.lightboxBody}>
              <img
                src={`${assetBasePath}${lightboxStage.screenshotSrc}`}
                alt={lightboxStage.screenshotAlt}
                className={styles.lightboxImg}
                referrerPolicy="no-referrer"
              />
            </div>
          </div>
        </div>
      ) : null}
    </section>
  );
};
