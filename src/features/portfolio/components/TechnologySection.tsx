import React from 'react';
import {
  BROADER_CAPABILITIES,
  CONFIRMED_TECHNOLOGIES,
  ENGINEERING_STANDARDS,
} from '../portfolio.data';
import { SectionHeading } from './SectionHeading';
import styles from '../PortfolioPage.module.css';

export const TechnologySection: React.FC = () => {
  return (
    <div id="chapter-07-technology">
      {/* Part A: Technology Stack (PDF Page 24) */}
      <section
        className={styles.sectionLight}
        aria-labelledby="chapter-07-heading"
      >
        <div className={styles.container}>
          <SectionHeading
            chapterNumber="07"
            eyebrow="Our Engineering Toolkit"
            title="The Right Technology for the Right Solution."
            lead="Technology choices guided by business requirements, maintainability and future needs."
            headingId="chapter-07-heading"
          />

          <div className={styles.techStackGrid}>
            {/* Confirmed Project Technologies */}
            <aside
              className={styles.confirmedStackCard}
              aria-labelledby="confirmed-tech-heading"
            >
              <div className={styles.chapterEyebrowRow}>
                <span className={styles.chapterEyebrow}>
                  Confirmed Project Technologies
                </span>
              </div>
              <h3
                id="confirmed-tech-heading"
                style={{
                  fontFamily: 'var(--trevyk-font-heading)',
                  fontSize: '1.15rem',
                  fontWeight: 600,
                  color: '#FFFFFF',
                  margin: '0 0 1.25rem',
                }}
              >
                Used in Trevyk&apos;s live product and client work.
              </h3>

              {CONFIRMED_TECHNOLOGIES.map((tech) => (
                <div key={tech.name} className={styles.confirmedTechRow}>
                  <span className={styles.techBadgeMark} aria-hidden="true">
                    {tech.shortCode}
                  </span>
                  <div>
                    <div
                      style={{
                        fontFamily: 'var(--trevyk-font-heading)',
                        fontWeight: 700,
                        fontSize: '1.05rem',
                        color: '#FFFFFF',
                      }}
                    >
                      {tech.name}
                    </div>
                    <div style={{ fontSize: '0.88rem', color: '#DFD2E8' }}>
                      {tech.role}
                    </div>
                    <div
                      style={{
                        fontSize: '0.8rem',
                        fontWeight: 600,
                        color: '#F4D6D9',
                        marginTop: '0.15rem',
                      }}
                    >
                      Used in: {tech.usedIn}
                    </div>
                  </div>
                </div>
              ))}

              <p
                style={{
                  marginTop: '1.5rem',
                  marginBottom: 0,
                  fontFamily: 'var(--trevyk-font-heading)',
                  fontSize: '0.95rem',
                  fontWeight: 600,
                  color: '#F4D6D9',
                }}
              >
                Technology is selected for the solution — not the other way
                around.
              </p>
            </aside>

            {/* Broader Technical Capabilities */}
            <div>
              <div
                style={{
                  paddingBottom: '1rem',
                  borderBottom: '1px solid var(--trevyk-border-light)',
                }}
              >
                <h3
                  style={{
                    fontFamily: 'var(--trevyk-font-heading)',
                    fontSize: '0.82rem',
                    fontWeight: 700,
                    letterSpacing: '0.08em',
                    textTransform: 'uppercase',
                    color: '#593F6E',
                    margin: '0 0 0.25rem',
                  }}
                >
                  Broader Technical Capabilities
                </h3>
                <p
                  style={{
                    margin: 0,
                    fontSize: '0.92rem',
                    color: '#5A4667',
                  }}
                >
                  Available for new solutions, selected per project
                </p>
              </div>

              {BROADER_CAPABILITIES.map((group) => (
                <div key={group.category} className={styles.capabilityGroupRow}>
                  <div
                    style={{
                      fontFamily: 'var(--trevyk-font-heading)',
                      fontSize: '0.95rem',
                      fontWeight: 700,
                      color: '#341A3F',
                    }}
                  >
                    {group.category}
                  </div>
                  <div
                    style={{
                      fontFamily: 'var(--trevyk-font-heading)',
                      fontSize: '0.95rem',
                      fontWeight: 600,
                      color: '#5A4667',
                    }}
                  >
                    {group.items.join(' · ')}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Part B: Engineering Standards (PDF Page 25) */}
      <section
        className={styles.sectionDark}
        aria-labelledby="engineering-standards-heading"
      >
        <div className={styles.container}>
          <SectionHeading
            eyebrow="Built With Care"
            title="Quality Is Part of the Process."
            lead="The engineering practices we apply to keep solutions usable, reliable and maintainable."
            asideNote="These describe how we work. Specific quality targets, environments and release plans are agreed for each project."
            headingId="engineering-standards-heading"
            as="h3"
          />

          <div className={styles.standardsGrid}>
            {ENGINEERING_STANDARDS.map((std) => (
              <article key={std.number} className={styles.serviceItemCardDark}>
                <span className={styles.serviceItemNum}>{std.number}</span>
                <h4 className={styles.serviceItemTitle}>{std.title}</h4>
                <p className={styles.serviceItemDesc}>{std.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
