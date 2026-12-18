import React from 'react';
import { ArrowRight } from 'lucide-react';
import {
  DEFAULT_CONTACT_DETAILS,
  DELIVERY_STAGES,
  ENGAGEMENT_MODELS,
  SUPPORT_PILLARS,
  WHY_TREVYK_REASONS,
} from '../portfolio.data';
import type { ContactEnquiryContext } from '../portfolio.types';
import { SectionHeading } from './SectionHeading';
import styles from '../PortfolioPage.module.css';

interface DeliverySectionProps {
  contactHref?: string;
  onContactClick?: (context: ContactEnquiryContext) => void;
  onNavigateToChapter: (targetId: string) => void;
  email?: string;
}

export const DeliverySection: React.FC<DeliverySectionProps> = ({
  contactHref,
  onContactClick,
  onNavigateToChapter,
  email = DEFAULT_CONTACT_DETAILS.email,
}) => {
  const handleStartConversation = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (onContactClick) {
      e.preventDefault();
      onContactClick({
        source: 'engagement-models',
        subject: 'Engagement Discussion — Trevyk Technologies',
      });
      return;
    }
    if (!contactHref) {
      e.preventDefault();
      onNavigateToChapter('chapter-10-contact');
    }
  };

  return (
    <div id="chapter-08-delivery">
      {/* Part A: Five-Stage Project Delivery Process (PDF Page 26) */}
      <section
        className={styles.sectionLight}
        aria-labelledby="chapter-08-heading"
      >
        <div className={styles.container}>
          <SectionHeading
            chapterNumber="08"
            eyebrow="How We Work"
            title="From Your Vision to a Working Solution."
            lead="A structured delivery approach with clarity at every stage, and a clear outcome from each."
            headingId="chapter-08-heading"
          />

          <div className={styles.timelineGrid}>
            {DELIVERY_STAGES.map((stage) => (
              <article key={stage.number} className={styles.timelineStep}>
                <div
                  className={`${styles.timelineCircle} ${
                    stage.isFinal ? styles.timelineCircleFinal : ''
                  }`}
                >
                  {stage.number}
                </div>
                <h3 className={styles.principleTitle}>{stage.title}</h3>
                <p className={styles.principleDesc}>{stage.description}</p>
                <div className={styles.timelineOutcome}>
                  <div
                    style={{
                      fontFamily: 'var(--trevyk-font-heading)',
                      fontSize: '0.7rem',
                      fontWeight: 700,
                      letterSpacing: '0.09em',
                      textTransform: 'uppercase',
                      color: '#593F6E',
                      marginBottom: '0.2rem',
                    }}
                  >
                    Outcome
                  </div>
                  <div>{stage.outcome}</div>
                </div>
              </article>
            ))}
          </div>

          <p
            style={{
              margin: 0,
              fontFamily: 'var(--trevyk-font-heading)',
              fontSize: '1.05rem',
              fontWeight: 600,
              color: '#341A3F',
            }}
          >
            Clear expectations. Structured execution. Meaningful progress.
          </p>
        </div>
      </section>

      {/* Part B: Support & Evolution (PDF Page 27) */}
      <section
        className={styles.sectionDark}
        aria-labelledby="support-evolution-heading"
      >
        <div className={styles.container}>
          <SectionHeading
            eyebrow="Beyond Project Delivery"
            title="Built for Today. Ready for Tomorrow."
            lead="Technology needs to evolve as businesses grow."
            headingId="support-evolution-heading"
            as="h3"
          />

          <div className={styles.supportGrid}>
            <div>
              {SUPPORT_PILLARS.map((pillar) => (
                <div
                  key={pillar.number}
                  style={{
                    display: 'grid',
                    gridTemplateColumns: '32px minmax(0, 1fr)',
                    gap: '0.85rem',
                    padding: '1.15rem 0',
                    borderTop: '1px solid var(--trevyk-border-dark)',
                  }}
                >
                  <span className={styles.serviceItemNum}>
                    {pillar.number}
                  </span>
                  <div>
                    <h4 className={styles.challengeTitle}>{pillar.title}</h4>
                    <p className={styles.challengeDesc}>{pillar.description}</p>
                  </div>
                </div>
              ))}
              <p
                style={{
                  marginTop: '1.5rem',
                  marginBottom: 0,
                  fontFamily: 'var(--trevyk-font-heading)',
                  fontSize: '0.98rem',
                  fontWeight: 600,
                  color: '#F4D6D9',
                }}
              >
                Our approach extends beyond launching a digital solution.
              </p>
            </div>

            {/* Responsive SVG Lifecycle Ring */}
            <div style={{ display: 'flex', justifyContent: 'center' }}>
              <svg
                viewBox="0 0 320 320"
                width="300"
                height="300"
                role="img"
                aria-label="Continuous lifecycle: 01 Post-launch Support, 02 Continuous Improvements, 03 Maintenance, 04 Knowledge Handover"
              >
                <circle
                  cx="160"
                  cy="160"
                  r="116"
                  fill="none"
                  stroke="rgba(244, 214, 217, 0.28)"
                  strokeWidth="1.5"
                />
                <circle
                  cx="160"
                  cy="160"
                  r="90"
                  fill="none"
                  stroke="rgba(150, 119, 161, 0.35)"
                  strokeWidth="1"
                  strokeDasharray="3 5"
                />
                <text
                  x="160"
                  y="154"
                  textAnchor="middle"
                  fill="#DFD2E8"
                  fontSize="15"
                  fontFamily="Manrope, sans-serif"
                  fontWeight="500"
                >
                  Launch. Support.
                </text>
                <text
                  x="160"
                  y="178"
                  textAnchor="middle"
                  fill="#FFFFFF"
                  fontSize="18"
                  fontFamily="Manrope, sans-serif"
                  fontWeight="700"
                >
                  Evolve.
                </text>

                {[
                  { num: '01', cx: 160, cy: 44 },
                  { num: '02', cx: 276, cy: 160 },
                  { num: '03', cx: 160, cy: 276 },
                  { num: '04', cx: 44, cy: 160 },
                ].map((node) => (
                  <g key={node.num}>
                    <circle
                      cx={node.cx}
                      cy={node.cy}
                      r="24"
                      fill="rgba(150, 119, 161, 0.24)"
                    />
                    <circle
                      cx={node.cx}
                      cy={node.cy}
                      r="17"
                      fill="#F4D6D9"
                    />
                    <text
                      x={node.cx}
                      y={node.cy + 5}
                      textAnchor="middle"
                      fill="#24102C"
                      fontSize="12"
                      fontWeight="700"
                      fontFamily="Manrope, sans-serif"
                    >
                      {node.num}
                    </text>
                  </g>
                ))}
              </svg>
            </div>
          </div>
        </div>
      </section>

      {/* Part C: Engagement Models (PDF Page 28) */}
      <section
        className={styles.sectionLight}
        aria-labelledby="engagement-models-heading"
      >
        <div className={styles.container}>
          <div className={styles.engagementSplit}>
            <div>
              <SectionHeading
                eyebrow="Ways to Work Together"
                title="The Right Partnership for Your Business."
                lead="Our services describe what we build. Engagement models describe how we work with you — choose the structure that fits your budget, timeline and team."
                headingId="engagement-models-heading"
                as="h3"
              />
            </div>

            <aside className={styles.howToStartBox} aria-label="How to start">
              <div
                style={{
                  fontFamily: 'var(--trevyk-font-heading)',
                  fontSize: '0.75rem',
                  fontWeight: 700,
                  letterSpacing: '0.1em',
                  textTransform: 'uppercase',
                  color: '#F4D6D9',
                  marginBottom: '1rem',
                }}
              >
                How to Start
              </div>
              <ol
                style={{
                  margin: '0 0 1.4rem',
                  padding: 0,
                  listStyle: 'none',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '0.9rem',
                }}
              >
                <li>
                  <div
                    style={{
                      fontFamily: 'var(--trevyk-font-heading)',
                      fontWeight: 700,
                      fontSize: '0.95rem',
                    }}
                  >
                    1. Share your requirement
                  </div>
                  <div style={{ fontSize: '0.86rem', color: '#DFD2E8' }}>
                    Email {email} with a short description of your goals.
                  </div>
                </li>
                <li>
                  <div
                    style={{
                      fontFamily: 'var(--trevyk-font-heading)',
                      fontWeight: 700,
                      fontSize: '0.95rem',
                    }}
                  >
                    2. Discovery conversation
                  </div>
                  <div style={{ fontSize: '0.86rem', color: '#DFD2E8' }}>
                    We clarify needs, constraints and priorities together.
                  </div>
                </li>
                <li>
                  <div
                    style={{
                      fontFamily: 'var(--trevyk-font-heading)',
                      fontWeight: 700,
                      fontSize: '0.95rem',
                    }}
                  >
                    3. Proposal &amp; agreement
                  </div>
                  <div style={{ fontSize: '0.86rem', color: '#DFD2E8' }}>
                    A recommended engagement model, scope and milestones.
                  </div>
                </li>
              </ol>

              <a
                href={contactHref || '#chapter-10-contact'}
                onClick={handleStartConversation}
                className={styles.btnPrimaryOnDark}
                style={{ width: '100%' }}
              >
                <span>Start the Conversation</span>
                <ArrowRight size={16} aria-hidden="true" />
              </a>
            </aside>
          </div>

          <div className={styles.engagementTableWrap}>
            <table className={styles.engagementTable}>
              <thead>
                <tr>
                  <th style={{ width: '48px' }}>#</th>
                  <th>Engagement Model</th>
                  <th>How It Works</th>
                  <th>Best For</th>
                </tr>
              </thead>
              <tbody>
                {ENGAGEMENT_MODELS.map((item) => (
                  <tr key={item.number}>
                    <td
                      className={styles.tabular}
                      style={{
                        fontFamily: 'var(--trevyk-font-heading)',
                        fontWeight: 700,
                        color: '#9677A1',
                      }}
                    >
                      {item.number}
                    </td>
                    <td
                      style={{
                        fontFamily: 'var(--trevyk-font-heading)',
                        fontWeight: 700,
                        color: '#341A3F',
                      }}
                    >
                      {item.model}
                    </td>
                    <td style={{ color: '#5A4667' }}>{item.howItWorks}</td>
                    <td style={{ color: '#5A4667' }}>{item.bestFor}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Part D: Why Partner With Trevyk Technologies? (PDF Page 29) */}
      <section
        className={styles.sectionDark}
        aria-labelledby="why-trevyk-heading"
      >
        <div className={styles.container}>
          <SectionHeading
            eyebrow="Your Technology Partner"
            title="Why Partner With Trevyk Technologies?"
            lead="A collaborative approach focused on solving meaningful business challenges."
            asideNote="More than building technology — helping businesses move forward."
            headingId="why-trevyk-heading"
            as="h3"
          />

          <div className={styles.serviceItemsGrid3}>
            {WHY_TREVYK_REASONS.map((reason) => (
              <article
                key={reason.number}
                className={styles.serviceItemCardDark}
              >
                <span className={styles.serviceItemNum}>{reason.number}</span>
                <h4 className={styles.serviceItemTitle}>{reason.title}</h4>
                <p className={styles.serviceItemDesc}>{reason.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
