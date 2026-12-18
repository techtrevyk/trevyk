import React, { useState } from 'react';
import { ArrowRight, ExternalLink, Mail } from 'lucide-react';
import {
  CONTACT_SECTION_DATA,
  DEFAULT_CONTACT_DETAILS,
  HERO_DATA,
} from '../portfolio.data';
import type {
  CompanyContactDetails,
  ConfigurableField,
  ContactEnquiryContext,
} from '../portfolio.types';
import { SectionHeading } from './SectionHeading';
import styles from '../PortfolioPage.module.css';

interface ContactSectionProps {
  assetBasePath: string;
  contactHref?: string;
  onContactClick?: (context: ContactEnquiryContext) => void;
  details: CompanyContactDetails;
  showColophon: boolean;
}

export const ContactSection: React.FC<ContactSectionProps> = ({
  assetBasePath,
  contactHref,
  onContactClick,
  details,
  showColophon,
}) => {
  const [qrFailed, setQrFailed] = useState(false);

  const optionalConfirmedFields: ConfigurableField[] = [
    details.phone,
    details.location,
    details.serviceCoverage,
    details.instagram,
    details.youtube,
    details.whatsapp,
    details.otherChannels,
  ].filter(
    (field): field is ConfigurableField =>
      Boolean(field && field.isConfirmed && field.value.trim().length > 0),
  );

  const mailtoProjectHref = `mailto:${details.email}?subject=${encodeURIComponent(
    'Project Enquiry — Trevyk Technologies',
  )}`;

  const primaryHref = contactHref || mailtoProjectHref;

  return (
    <section
      id="chapter-10-contact"
      className={`${styles.sectionDark} ${styles.sectionSubtleBorderTop}`}
      aria-labelledby="chapter-10-heading"
    >
      <div className={styles.container}>
        <div className={styles.contactGrid}>
          <div>
            <SectionHeading
              chapterNumber="10"
              eyebrow={CONTACT_SECTION_DATA.eyebrow}
              title={CONTACT_SECTION_DATA.headline}
              lead={CONTACT_SECTION_DATA.lead}
              headingId="chapter-10-heading"
            />

            <div style={{ marginBottom: '1.75rem' }}>
              <div
                style={{
                  fontFamily: 'var(--trevyk-font-heading)',
                  fontSize: '0.75rem',
                  fontWeight: 700,
                  letterSpacing: '0.09em',
                  textTransform: 'uppercase',
                  color: '#B9A5C7',
                  marginBottom: '0.45rem',
                }}
              >
                Let&apos;s Connect For
              </div>
              <p
                style={{
                  fontFamily: 'var(--trevyk-font-heading)',
                  fontSize: '0.98rem',
                  fontWeight: 600,
                  color: '#F4D6D9',
                  margin: 0,
                }}
              >
                {CONTACT_SECTION_DATA.connectTopics.join(' · ')}
              </p>
            </div>

            <div className={styles.heroActions}>
              <a
                href={primaryHref}
                onClick={(e) => {
                  if (onContactClick) {
                    e.preventDefault();
                    onContactClick({
                      source: 'chapter-10-contact',
                      subject: 'Project Enquiry — Trevyk Technologies',
                    });
                  }
                }}
                className={styles.btnPrimaryOnDark}
              >
                <span>{CONTACT_SECTION_DATA.primaryCta}</span>
                <ArrowRight size={17} aria-hidden="true" />
              </a>
              <a
                href={mailtoProjectHref}
                className={styles.btnSecondaryOnDark}
              >
                <Mail size={16} aria-hidden="true" />
                <span>{details.email}</span>
              </a>
            </div>

            <div className={styles.contactChannelsGrid}>
              <div>
                <div
                  className={styles.metaLabel}
                  style={{ color: '#B9A5C7', marginBottom: '0.25rem' }}
                >
                  Email
                </div>
                <a
                  href={`mailto:${details.email}`}
                  className={styles.inlineLink}
                  style={{
                    color: '#FFFFFF',
                    fontSize: '1.05rem',
                    fontWeight: 700,
                  }}
                >
                  {details.email}
                </a>
              </div>

              <div>
                <div
                  className={styles.metaLabel}
                  style={{ color: '#B9A5C7', marginBottom: '0.25rem' }}
                >
                  Website
                </div>
                <a
                  href={details.websiteUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.inlineLink}
                  style={{
                    color: '#FFFFFF',
                    fontSize: '1.05rem',
                    fontWeight: 700,
                  }}
                >
                  <span>{details.websiteDisplay}</span>
                  <ExternalLink size={14} aria-hidden="true" />
                </a>
              </div>

              <div>
                <div
                  className={styles.metaLabel}
                  style={{ color: '#B9A5C7', marginBottom: '0.25rem' }}
                >
                  LinkedIn
                </div>
                <a
                  href={details.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.inlineLink}
                  style={{ color: '#DFD2E8', fontSize: '0.94rem' }}
                >
                  <span>{details.linkedinDisplay}</span>
                  <ExternalLink size={14} aria-hidden="true" />
                </a>
              </div>

              {optionalConfirmedFields.map((field) => (
                <div key={field.label}>
                  <div
                    className={styles.metaLabel}
                    style={{ color: '#B9A5C7', marginBottom: '0.25rem' }}
                  >
                    {field.label}
                  </div>
                  <div
                    style={{
                      fontFamily: 'var(--trevyk-font-heading)',
                      fontSize: '0.95rem',
                      fontWeight: 600,
                      color: '#FFFFFF',
                    }}
                  >
                    {field.value}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className={styles.contactCardBox}>
            <img
              src={`${assetBasePath}${HERO_DATA.heroImage}`}
              alt={HERO_DATA.heroImageAlt}
              loading="lazy"
              className={styles.contactBgImg}
              referrerPolicy="no-referrer"
            />
            <div className={styles.contactQrPanel}>
              <div>
                <div
                  style={{
                    fontFamily: 'var(--trevyk-font-heading)',
                    fontSize: '0.75rem',
                    fontWeight: 700,
                    letterSpacing: '0.09em',
                    textTransform: 'uppercase',
                    color: '#F4D6D9',
                    marginBottom: '0.35rem',
                  }}
                >
                  Direct Digital Access
                </div>
                <div
                  style={{
                    fontFamily: 'var(--trevyk-font-heading)',
                    fontSize: '1.05rem',
                    fontWeight: 700,
                    color: '#FFFFFF',
                  }}
                >
                  {CONTACT_SECTION_DATA.qrCaption}
                </div>
                <div
                  style={{
                    fontSize: '0.86rem',
                    color: '#DFD2E8',
                    marginTop: '0.25rem',
                  }}
                >
                  Technology partnerships · Software &amp; AI delivery
                </div>
              </div>

              {!qrFailed ? (
                <div className={styles.qrImageBox}>
                  <img
                    src={`${assetBasePath}${CONTACT_SECTION_DATA.qrCodeSrc}`}
                    alt={CONTACT_SECTION_DATA.qrCodeAlt}
                    loading="lazy"
                    style={{ width: '100%', height: '100%' }}
                    referrerPolicy="no-referrer"
                    onError={() => setQrFailed(true)}
                  />
                </div>
              ) : null}
            </div>
          </div>
        </div>

        {showColophon ? (
          <div className={styles.colophonBar}>
            <span>{CONTACT_SECTION_DATA.colophon}</span>
            <span>{DEFAULT_CONTACT_DETAILS.websiteDisplay}</span>
          </div>
        ) : null}
      </div>
    </section>
  );
};
