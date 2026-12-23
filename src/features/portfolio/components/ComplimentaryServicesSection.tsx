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
  const [expandedOffers, setExpandedOffers] = useState<Record<string, boolean>>({});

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
            const isExpanded = Boolean(expandedOffers[offer.number]);
            const visibleIncludes = isExpanded ? offer.includes : offer.includes.slice(0, 5);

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
                  <div className={styles.offerIntro}>
                    <p className={styles.offerBadge}>{offer.badge} · {offer.bestFor}</p>
                    <h3>{offer.title}</h3>
                    <p>{offer.description}</p>
                  </div>

                  <div className={styles.offerDivider} />
                  <ul className={styles.offerIncludesList}>
                    {visibleIncludes.map((inc) => (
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

                  {offer.includes.length > 5 ? (
                    <button
                      type="button"
                      className={styles.offerSeeMore}
                      onClick={() => setExpandedOffers((current) => ({
                        ...current,
                        [offer.number]: !isExpanded,
                      }))}
                    >
                      {isExpanded ? 'See less' : `See more (${offer.includes.length - 5})`}
                    </button>
                  ) : null}

                  <div className={styles.offerCtaWrap}>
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
                      className={styles.offerCta}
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
