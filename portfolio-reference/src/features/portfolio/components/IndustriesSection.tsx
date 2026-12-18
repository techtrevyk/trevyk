import React from 'react';
import { ArrowRight } from 'lucide-react';
import {
  CONFIRMED_INDUSTRY_EXPERIENCE,
  TARGET_INDUSTRIES,
  USE_CASE_MAPPINGS,
} from '../portfolio.data';
import type { ContactEnquiryContext } from '../portfolio.types';
import { SectionHeading } from './SectionHeading';
import styles from '../PortfolioPage.module.css';

interface IndustriesSectionProps {
  contactHref?: string;
  onContactClick?: (context: ContactEnquiryContext) => void;
  onNavigateToChapter: (targetId: string) => void;
}

export const IndustriesSection: React.FC<IndustriesSectionProps> = ({
  contactHref,
  onContactClick,
  onNavigateToChapter,
}) => {
  const half = Math.ceil(USE_CASE_MAPPINGS.length / 2);
  const leftMappings = USE_CASE_MAPPINGS.slice(0, half);
  const rightMappings = USE_CASE_MAPPINGS.slice(half);

  const handleRequirementCta = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (onContactClick) {
      e.preventDefault();
      onContactClick({
        source: 'industries-use-cases',
        subject: 'Custom Requirement Discussion — Trevyk Technologies',
      });
      return;
    }
    if (!contactHref) {
      e.preventDefault();
      onNavigateToChapter('chapter-10-contact');
    }
  };

  return (
    <div id="chapter-04-industries">
      {/* Part A: Target Industries vs Confirmed Project Experience (PDF Page 15) */}
      <section
        className={styles.sectionDark}
        aria-labelledby="chapter-04-heading"
      >
        <div className={styles.container}>
          <SectionHeading
            chapterNumber="04"
            eyebrow="Industries We Build For"
            title="Different Industries. Purpose-Built Solutions."
            lead="Technology adapted to the unique challenges of different business environments."
            asideNote="Every industry is different. Your technology should reflect that."
            headingId="chapter-04-heading"
          />

          <h3
            style={{
              fontFamily: 'var(--trevyk-font-heading)',
              fontSize: '0.78rem',
              fontWeight: 700,
              letterSpacing: '0.09em',
              textTransform: 'uppercase',
              color: '#F4D6D9',
              margin: '0 0 1.25rem',
            }}
          >
            Target Industries
          </h3>

          <div className={styles.industriesGrid}>
            {TARGET_INDUSTRIES.map((industry) => (
              <article key={industry.number} className={styles.industryCard}>
                <span className={styles.serviceItemNum}>{industry.number}</span>
                <h4 className={styles.challengeTitle}>{industry.name}</h4>
                <p className={styles.challengeDesc}>{industry.description}</p>
                {industry.experienceNote ? (
                  <p className={styles.industryStatusTag}>
                    {industry.experienceNote}
                  </p>
                ) : null}
              </article>
            ))}

            <aside
              className={styles.confirmedExperienceBox}
              aria-label="Confirmed Project Experience"
            >
              <h4
                style={{
                  fontFamily: 'var(--trevyk-font-heading)',
                  fontSize: '0.78rem',
                  fontWeight: 700,
                  letterSpacing: '0.09em',
                  textTransform: 'uppercase',
                  color: '#F4D6D9',
                  margin: 0,
                }}
              >
                Confirmed Project Experience
              </h4>
              {CONFIRMED_INDUSTRY_EXPERIENCE.map((exp) => (
                <div key={exp.industry}>
                  <div
                    style={{
                      fontFamily: 'var(--trevyk-font-heading)',
                      fontWeight: 700,
                      fontSize: '0.98rem',
                      color: '#FFFFFF',
                    }}
                  >
                    {exp.industry}
                  </div>
                  <div style={{ fontSize: '0.88rem', color: '#DFD2E8' }}>
                    {exp.detail}
                  </div>
                </div>
              ))}
            </aside>
          </div>
        </div>
      </section>

      {/* Part B: Business Use Cases (PDF Page 16) */}
      <section
        className={styles.sectionLight}
        aria-labelledby="chapter-04-use-cases-heading"
      >
        <div className={styles.container}>
          <SectionHeading
            eyebrow="Solutions in Practice"
            title="What Can We Build for Your Business?"
            lead="Explore practical ways technology can support your next stage of growth."
            headingId="chapter-04-use-cases-heading"
            as="h3"
          />

          <div className={styles.useCaseGrid}>
            {[leftMappings, rightMappings].map((column, colIndex) => (
              <div key={colIndex}>
                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: 'minmax(0, 1fr) 24px minmax(0, 1fr)',
                    gap: '0.75rem',
                    paddingBottom: '0.75rem',
                    borderBottom: '1px solid var(--trevyk-border-light)',
                    fontFamily: 'var(--trevyk-font-heading)',
                    fontSize: '0.75rem',
                    fontWeight: 700,
                    letterSpacing: '0.08em',
                    textTransform: 'uppercase',
                    color: '#593F6E',
                  }}
                >
                  <span>Your Requirement</span>
                  <span aria-hidden="true" />
                  <span>Potential Solution</span>
                </div>
                {column.map((item) => (
                  <div key={item.requirement} className={styles.useCaseRow}>
                    <span className={styles.useCaseReq}>
                      {item.requirement}
                    </span>
                    <span className={styles.useCaseArrow} aria-hidden="true">
                      →
                    </span>
                    <span className={styles.useCaseSol}>{item.solution}</span>
                  </div>
                ))}
              </div>
            ))}
          </div>

          <div
            style={{
              marginTop: '2.5rem',
              display: 'flex',
              flexWrap: 'wrap',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '1rem 2rem',
            }}
          >
            <p
              style={{
                fontFamily: 'var(--trevyk-font-heading)',
                fontSize: '1.05rem',
                fontWeight: 600,
                color: '#341A3F',
                margin: 0,
              }}
            >
              Have a different requirement? Let&apos;s explore it together.
            </p>
            <a
              href={contactHref || '#chapter-10-contact'}
              onClick={handleRequirementCta}
              className={styles.btnPrimaryOnLight}
            >
              <span>Discuss Your Requirement</span>
              <ArrowRight size={17} aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};
