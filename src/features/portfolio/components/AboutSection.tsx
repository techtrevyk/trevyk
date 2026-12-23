import React, { useState } from 'react';
import {
  ABOUT_DATA,
  CORE_PRINCIPLES,
  SOLUTION_PILLARS,
} from '../portfolio.data';
import type { ConfigurableField, FounderProfile } from '../portfolio.types';
import { SectionHeading } from './SectionHeading';
import styles from '../PortfolioPage.module.css';

interface AboutSectionProps {
  assetBasePath: string;
  founders: FounderProfile[];
  headquarters?: ConfigurableField;
  serviceCoverage?: ConfigurableField;
  onNavigateToChapter: (targetId: string) => void;
}

export const AboutSection: React.FC<AboutSectionProps> = ({
  assetBasePath,
  founders,
  headquarters,
  serviceCoverage,
  onNavigateToChapter,
}) => {
  const [imgFailed, setImgFailed] = useState(false);

  const metaItems: ConfigurableField[] = [
    ...(headquarters?.isConfirmed && headquarters.value ? [headquarters] : []),
    ...ABOUT_DATA.confirmedMeta.filter((m) => m.isConfirmed && m.value),
    ...(serviceCoverage?.isConfirmed && serviceCoverage.value
      ? [serviceCoverage]
      : []),
  ];

  const confirmedFounders = founders.filter(
    (f) => f.isConfirmed && f.name.trim().length > 0,
  );

  return (
    <section
      id="chapter-01-about"
      className={styles.sectionLight}
      aria-labelledby="chapter-01-heading"
    >
      <div className={styles.container}>
        <div className={styles.aboutIntroGrid}>
          <div>
            <SectionHeading
              chapterNumber="01"
              eyebrow={ABOUT_DATA.introEyebrow}
              title={ABOUT_DATA.introHeading}
              lead={ABOUT_DATA.introLead}
              headingId="chapter-01-heading"
            />

            {ABOUT_DATA.paragraphs.map((paragraph, idx) => (
              <p key={idx} className={styles.aboutBody}>
                {paragraph}
              </p>
            ))}

            {metaItems.length > 0 ? (
              <div className={styles.confirmedMetaRow}>
                {metaItems.map((item) => (
                  <div key={item.label} className={styles.metaPair}>
                    <span className={styles.metaLabel}>{item.label}</span>
                    <span className={styles.metaValue}>{item.value}</span>
                  </div>
                ))}
              </div>
            ) : null}

            <div className={styles.pillarsList}>
              <h3 className={styles.pillarsHeading}>Our Solution Pillars</h3>
              {SOLUTION_PILLARS.map((pillar) => (
                <a
                  key={pillar.number}
                  href={`#${pillar.targetServiceId}`}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigateToChapter(pillar.targetServiceId);
                  }}
                  className={styles.pillarRow}
                >
                  <span className={styles.pillarNum}>{pillar.number}</span>
                  <span className={styles.pillarTitle}>{pillar.title}</span>
                  <span className={styles.pillarSummary}>{pillar.summary}</span>
                </a>
              ))}
            </div>
          </div>

          <div className={styles.aboutVisualPanel}>
            {!imgFailed ? (
              <img
                src={`${assetBasePath}${ABOUT_DATA.visualImage}`}
                alt={ABOUT_DATA.visualAlt}
                loading="lazy"
                className={styles.aboutVisualImg}
                referrerPolicy="no-referrer"
                onError={() => setImgFailed(true)}
              />
            ) : (
              <div
                style={{
                  width: '100%',
                  height: '100%',
                  minHeight: '360px',
                  background:
                    'linear-gradient(145deg, #341A3F 0%, #593F6E 100%)',
                }}
              />
            )}
            <div className={styles.aboutVisualOverlay}>
              <p className={styles.aboutVisualQuote}>{ABOUT_DATA.visualCaption}</p>
            </div>
          </div>
        </div>

        {/* Purpose & Principles (PDF Page 4) */}
        <div className={styles.purposeBand}>
          <div className={styles.purposeTopGrid}>
            <div className={styles.purposeIntro}>
              <p className={styles.purposeEyebrow}>
                Purpose &amp; Principles <span aria-hidden>·</span>{' '}
                {ABOUT_DATA.purposeEyebrow}
              </p>
              <h3 className={styles.purposeTitle}>{ABOUT_DATA.purposeHeading}</h3>
            </div>

            <div className={styles.visionMissionGrid}>
              <div className={styles.statementBlock}>
                <h4 className={styles.statementLabel}>Vision</h4>
                <p className={styles.statementText}>{ABOUT_DATA.vision}</p>
              </div>
              <div className={styles.statementBlock}>
                <h4 className={styles.statementLabel}>Mission</h4>
                <p className={styles.statementText}>{ABOUT_DATA.mission}</p>
              </div>
            </div>
          </div>

          <div>
            <div className={styles.principlesGrid}>
              {CORE_PRINCIPLES.map((principle) => (
                <article key={principle.number} className={styles.principleItem}>
                  <span className={styles.principleNumber}>{principle.number}</span>
                  <h5 className={styles.principleTitle}>{principle.title}</h5>
                  <p className={styles.principleDesc}>{principle.description}</p>
                </article>
              ))}
            </div>
          </div>
        </div>

        {/* Founders & Leadership (PDF Page 5 — rendered only when confirmed founder profiles exist) */}
        {confirmedFounders.length > 0 ? (
          <div className={styles.leadershipBand}>
            <SectionHeading
              eyebrow="The People Behind Trevyk"
              title="Leadership Committed to Purposeful Technology."
              lead="The founders responsible for Trevyk's direction, delivery and client relationships."
              as="h3"
            />
            <div className={styles.leadershipGrid}>
              {confirmedFounders.map((founder) => (
                <article key={founder.id} className={styles.founderCard}>
                  {founder.photoSrc ? (
                    <img
                      src={founder.photoSrc}
                      alt={`${founder.name}, ${founder.designation}`}
                      loading="lazy"
                      className={styles.founderAvatar}
                      referrerPolicy="no-referrer"
                    />
                  ) : (
                    <div
                      className={styles.founderAvatar}
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontWeight: 700,
                        color: '#341A3F',
                        fontSize: '1.25rem',
                      }}
                    >
                      {founder.name
                        .split(' ')
                        .map((part) => part[0])
                        .slice(0, 2)
                        .join('')}
                    </div>
                  )}
                  <div>
                    <h4 className={styles.principleTitle}>{founder.name}</h4>
                    <p
                      style={{
                        margin: '0.15rem 0 0.65rem',
                        fontSize: '0.875rem',
                        fontWeight: 600,
                        color: '#593F6E',
                      }}
                    >
                      {founder.designation}
                    </p>
                    <p className={styles.principleDesc}>{founder.biography}</p>
                    {founder.responsibilities.length > 0 ? (
                      <p
                        style={{
                          margin: '0.75rem 0 0',
                          fontSize: '0.8rem',
                          fontWeight: 600,
                          color: '#593F6E',
                        }}
                      >
                        {founder.responsibilities.join(' · ')}
                      </p>
                    ) : null}
                    {founder.linkedinUrl ? (
                      <a
                        href={founder.linkedinUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={styles.inlineLink}
                        style={{ marginTop: '0.65rem', fontSize: '0.85rem' }}
                      >
                        LinkedIn Profile
                      </a>
                    ) : null}
                  </div>
                </article>
              ))}
            </div>
          </div>
        ) : null}
      </div>
    </section>
  );
};
