import React, { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import {
  CONFIRMED_INDUSTRY_EXPERIENCE,
  TARGET_INDUSTRIES,
  USE_CASE_MAPPINGS,
} from '../portfolio.data';
import type { ContactEnquiryContext } from '../portfolio.types';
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
  const [activeTab, setActiveTab] = useState<'requirements' | 'industries'>(
    'requirements',
  );

  const handleRequirementCta = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (onContactClick) {
      e.preventDefault();
      onContactClick({
        source: 'industries-use-cases',
        subject: 'Custom Requirement Discussion — Trevyk Technologies',
      });
    } else if (!contactHref) {
      e.preventDefault();
      onNavigateToChapter('chapter-10-contact');
    }
  };

  return (
    <section
      id="chapter-04-industries"
      className={styles.industriesSection}
      aria-labelledby="chapter-04-heading"
    >
      <div className={styles.container}>
        <header className={styles.industriesHeader}>
          <div>
            <div className={styles.chapterEyebrowRow}>
              <span className={styles.chapterIndex}>04</span>
              <span className={styles.eyebrowDivider} aria-hidden="true" />
              <span className={styles.chapterEyebrow}>
                Industries &amp; Solutions in Practice
              </span>
            </div>
            <h2 id="chapter-04-heading" className={styles.industriesTitle}>
              What Can We Build for Your Business?
            </h2>
            <p className={styles.industriesLead}>
              Every industry is different. Explore practical solutions mapped to
              real business requirements and target sectors.
            </p>
          </div>

          <div className={styles.industriesTabs} role="tablist" aria-label="Industries content">
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'requirements'}
              className={activeTab === 'requirements' ? styles.industriesTabActive : styles.industriesTab}
              onClick={() => setActiveTab('requirements')}
            >
              Requirements → Solutions
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'industries'}
              className={activeTab === 'industries' ? styles.industriesTabActive : styles.industriesTab}
              onClick={() => setActiveTab('industries')}
            >
              Target Industries ({TARGET_INDUSTRIES.length})
            </button>
          </div>
        </header>

        {activeTab === 'requirements' ? (
          <div className={styles.requirementsPanel} role="tabpanel">
            <div className={styles.requirementsTableHead}>
              <span>Your Requirement</span>
              <span>Potential Solution</span>
            </div>
            <div className={styles.requirementsList}>
              {USE_CASE_MAPPINGS.map((item) => (
                <div key={item.requirement} className={styles.requirementRow}>
                  <span className={styles.useCaseReq}>{item.requirement}</span>
                  <span className={styles.useCaseSol}>
                    {item.solution} <ArrowRight size={18} aria-hidden="true" />
                  </span>
                </div>
              ))}
            </div>
          </div>
        ) : (
          <div className={styles.targetIndustriesPanel} role="tabpanel">
            <div className={styles.industriesGrid}>
              {TARGET_INDUSTRIES.map((industry) => (
                <article key={industry.number} className={styles.industryCard}>
                  <span className={styles.serviceItemNum}>{industry.number}</span>
                  <h3 className={styles.industryTitle}>{industry.name}</h3>
                  <p className={styles.industryDesc}>{industry.description}</p>
                  {industry.experienceNote ? (
                    <p className={styles.industryStatusTag}>{industry.experienceNote}</p>
                  ) : null}
                </article>
              ))}
              <aside className={styles.confirmedExperienceBox}>
                <p className={styles.confirmedExperienceLabel}>Confirmed Experience</p>
                <h3>Live Education &amp; Packaging Delivery</h3>
                {CONFIRMED_INDUSTRY_EXPERIENCE.map((experience) => (
                  <p key={experience.industry}>
                    <strong>{experience.industry}:</strong> {experience.detail}
                  </p>
                ))}
              </aside>
            </div>
          </div>
        )}

        <footer className={styles.industriesCtaRow}>
          <p>Have a different requirement? Let&apos;s explore it together.</p>
          <a
            href={contactHref || '#chapter-10-contact'}
            onClick={handleRequirementCta}
            className={styles.btnPrimaryOnLight}
          >
            Discuss Your Requirement <ArrowRight size={17} aria-hidden="true" />
          </a>
        </footer>
      </div>
    </section>
  );
};
