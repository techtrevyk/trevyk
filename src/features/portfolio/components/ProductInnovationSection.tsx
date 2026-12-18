import React, { useState } from 'react';
import { ONGOING_INITIATIVES } from '../portfolio.data';
import { SectionHeading } from './SectionHeading';
import styles from '../PortfolioPage.module.css';

interface ProductInnovationSectionProps {
  assetBasePath: string;
}

export const ProductInnovationSection: React.FC<
  ProductInnovationSectionProps
> = ({ assetBasePath }) => {
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  return (
    <section
      id="chapter-06-innovation"
      className={`${styles.sectionDark} ${styles.sectionSubtleBorderTop}`}
      aria-labelledby="chapter-06-heading"
    >
      <div className={styles.container}>
        <SectionHeading
          chapterNumber="06"
          eyebrow="Building What's Next"
          title="Innovation Beyond Today."
          lead="Exploring new opportunities through proprietary products and ongoing client development."
          asideNote="Building new possibilities while respecting client confidentiality."
          headingId="chapter-06-heading"
        />

        <div className={styles.innovationGrid}>
          {ONGOING_INITIATIVES.map((initiative) => (
            <article key={initiative.id} className={styles.innovationCard}>
              <div className={styles.innovationMedia}>
                {!failedImages[initiative.id] ? (
                  <img
                    src={`${assetBasePath}${initiative.illustrationSrc}`}
                    alt={initiative.illustrationAlt}
                    loading="lazy"
                    className={styles.innovationImg}
                    referrerPolicy="no-referrer"
                    onError={() =>
                      setFailedImages((prev) => ({
                        ...prev,
                        [initiative.id]: true,
                      }))
                    }
                  />
                ) : null}
              </div>

              <div className={styles.innovationContent}>
                <div className={styles.chapterEyebrowRow} style={{ marginBottom: 0 }}>
                  <span className={styles.chapterIndex}>
                    {initiative.number}
                  </span>
                  <span className={styles.eyebrowDivider} aria-hidden="true" />
                  <span className={styles.chapterEyebrow}>
                    {initiative.statusLabel}
                  </span>
                </div>

                <h3
                  className={styles.serviceTitle}
                  style={{ margin: 0, fontSize: 'clamp(1.35rem, 2.2vw, 1.75rem)' }}
                >
                  {initiative.title}
                </h3>

                <p className={styles.challengeDesc}>{initiative.description}</p>

                {initiative.capabilities &&
                initiative.capabilities.length > 0 ? (
                  <div
                    style={{
                      marginTop: '0.5rem',
                      paddingTop: '0.85rem',
                      borderTop: '1px solid var(--trevyk-border-dark)',
                    }}
                  >
                    <div
                      style={{
                        fontFamily: 'var(--trevyk-font-heading)',
                        fontSize: '0.74rem',
                        fontWeight: 700,
                        letterSpacing: '0.09em',
                        textTransform: 'uppercase',
                        color: '#F4D6D9',
                        marginBottom: '0.35rem',
                      }}
                    >
                      Potential Capabilities · In Development
                    </div>
                    <p className={styles.unboxedMetaList}>
                      {initiative.capabilities.join(' · ')}
                    </p>
                  </div>
                ) : null}

                {initiative.confidentialityNote ? (
                  <p
                    style={{
                      marginTop: '0.5rem',
                      marginBottom: 0,
                      paddingTop: '0.85rem',
                      borderTop: '1px solid var(--trevyk-border-dark)',
                      fontSize: '0.9rem',
                      color: '#DFD2E8',
                    }}
                  >
                    {initiative.confidentialityNote}
                  </p>
                ) : null}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
