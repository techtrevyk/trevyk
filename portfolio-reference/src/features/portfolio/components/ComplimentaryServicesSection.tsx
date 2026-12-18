import React, { useState } from 'react';
import { ArrowRight, Check } from 'lucide-react';
import {
  COMPLIMENTARY_OFFERS,
  DEFAULT_CONTACT_DETAILS,
} from '../portfolio.data';
import type { ContactEnquiryContext } from '../portfolio.types';
import { SectionHeading } from './SectionHeading';
import styles from '../PortfolioPage.module.css';

interface ComplimentaryServicesSectionProps {
  assetBasePath: string;
  contactHref?: string;
  onContactClick?: (context: ContactEnquiryContext) => void;
  email?: string;
}

export const ComplimentaryServicesSection: React.FC<
  ComplimentaryServicesSectionProps
> = ({
  assetBasePath,
  contactHref,
  onContactClick,
  email = DEFAULT_CONTACT_DETAILS.email,
}) => {
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  return (
    <section
      id="chapter-09-complimentary"
      className={`${styles.sectionDark} ${styles.sectionSubtleBorderTop}`}
      aria-labelledby="chapter-09-heading"
    >
      <div className={styles.container}>
        <SectionHeading
          chapterNumber="09"
          eyebrow="Let's Start With Value"
          title="Discover Your Next Opportunity. For Free."
          lead="A no-obligation way to explore how technology and digital improvements could support your business before committing to a project."
          headingId="chapter-09-heading"
        />

        <div className={styles.offersGrid}>
          {COMPLIMENTARY_OFFERS.map((offer) => {
            const mailtoUrl = `mailto:${email}?subject=${encodeURIComponent(
              offer.enquirySubject,
            )}`;
            const targetHref = contactHref || mailtoUrl;

            return (
              <article key={offer.number} className={styles.offerCard}>
                <div className={styles.offerMedia}>
                  {!failedImages[offer.number] ? (
                    <img
                      src={`${assetBasePath}${offer.illustrationSrc}`}
                      alt={offer.illustrationAlt}
                      loading="lazy"
                      className={styles.offerImg}
                      referrerPolicy="no-referrer"
                      onError={() =>
                        setFailedImages((p) => ({
                          ...p,
                          [offer.number]: true,
                        }))
                      }
                    />
                  ) : null}
                </div>

                <div className={styles.offerBody}>
                  <div
                    style={{
                      fontFamily: 'var(--trevyk-font-heading)',
                      fontSize: '0.74rem',
                      fontWeight: 700,
                      letterSpacing: '0.09em',
                      textTransform: 'uppercase',
                      color: '#F4D6D9',
                      marginBottom: '0.45rem',
                    }}
                  >
                    {offer.badge}
                  </div>
                  <h3
                    className={styles.challengeTitle}
                    style={{ fontSize: '1.22rem', marginBottom: '0.45rem' }}
                  >
                    {offer.title}
                  </h3>
                  <p
                    style={{
                      fontSize: '0.86rem',
                      fontWeight: 600,
                      color: '#F4D6D9',
                      margin: '0 0 0.65rem',
                    }}
                  >
                    Best for: {offer.bestFor}
                  </p>
                  <p
                    className={styles.challengeDesc}
                    style={{ marginBottom: '1.25rem' }}
                  >
                    {offer.description}
                  </p>

                  <div
                    style={{
                      fontFamily: 'var(--trevyk-font-heading)',
                      fontSize: '0.72rem',
                      fontWeight: 700,
                      letterSpacing: '0.09em',
                      textTransform: 'uppercase',
                      color: '#B9A5C7',
                      marginBottom: '0.55rem',
                    }}
                  >
                    Includes
                  </div>
                  <ul className={styles.offerIncludesList}>
                    {offer.includes.map((inc) => (
                      <li key={inc} className={styles.offerIncludesItem}>
                        <Check
                          size={15}
                          aria-hidden="true"
                          style={{ color: '#F4D6D9', flexShrink: 0 }}
                        />
                        <span>{inc}</span>
                      </li>
                    ))}
                  </ul>

                  <div style={{ marginTop: 'auto' }}>
                    <a
                      href={targetHref}
                      onClick={(e) => {
                        if (onContactClick) {
                          e.preventDefault();
                          onContactClick({
                            source: `complimentary-${offer.number}`,
                            subject: offer.enquirySubject,
                          });
                        }
                      }}
                      className={styles.btnPrimaryOnDark}
                      style={{ width: '100%' }}
                    >
                      <span>{offer.ctaLabel}</span>
                      <ArrowRight size={16} aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        <p className={styles.offerDisclaimer}>
          Complimentary offerings are subject to agreed scope and availability.
        </p>
      </div>
    </section>
  );
};
