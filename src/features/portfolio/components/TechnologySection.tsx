import React from 'react';
import { BROADER_CAPABILITIES, CONFIRMED_TECHNOLOGIES } from '../portfolio.data';
import styles from '../PortfolioPage.module.css';

export const TechnologySection: React.FC = () => (
  <section
    id="chapter-07-technology"
    className={styles.technologyEngineeringSection}
    aria-labelledby="chapter-07-heading"
  >
    <div className={styles.container}>
      <div className={styles.techStackGrid}>
        <aside className={styles.confirmedStackCard} aria-labelledby="confirmed-tech-heading">
          <p className={styles.confirmedStackEyebrow}>Confirmed Project Technologies</p>
          <h3 id="confirmed-tech-heading" className={styles.confirmedStackTitle}>
            Used in Trevyk&apos;s live product and client work.
          </h3>

          <div className={styles.confirmedTechList}>
            {CONFIRMED_TECHNOLOGIES.map((tech) => (
              <article key={tech.name} className={styles.confirmedTechRow}>
                <div>
                  <h4>{tech.name}</h4>
                  <p>{tech.role}</p>
                </div>
                <span>{tech.usedIn}</span>
              </article>
            ))}
          </div>

          <p className={styles.confirmedStackNote}>
            Technology is selected for the solution — not the other way around.
          </p>
        </aside>

        <div className={styles.technologyContent}>
          <div className={styles.chapterEyebrowRow}>
            <span className={styles.chapterIndex}>07</span>
            <span className={styles.eyebrowDivider} aria-hidden="true" />
            <span className={styles.chapterEyebrow}>Technology &amp; Engineering</span>
          </div>
          <h2 id="chapter-07-heading" className={styles.technologyTitle}>
            The Right Technology for the Right Solution.
          </h2>
          <p className={styles.technologyLead}>
            Technology choices guided by business requirements, maintainability and future needs.
          </p>

          <div className={styles.capabilityList}>
            {BROADER_CAPABILITIES.map((group) => (
              <div key={group.category} className={styles.capabilityGroupRow}>
                <strong>{group.category}</strong>
                <span>{group.items.join(' · ')}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  </section>
);
