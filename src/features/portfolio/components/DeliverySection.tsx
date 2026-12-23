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
  const handleStartConversation = (event: React.MouseEvent<HTMLAnchorElement>) => {
    if (onContactClick) {
      event.preventDefault();
      onContactClick({
        source: 'engagement-models',
        subject: 'Engagement Discussion — Trevyk Technologies',
      });
      return;
    }

    if (!contactHref) {
      event.preventDefault();
      onNavigateToChapter('chapter-10-contact');
    }
  };

  return (
    <>
    <section
      id="chapter-08-delivery"
      className={styles.deliveryCollaborationSection}
      aria-labelledby="chapter-08-heading"
    >
      <div className={styles.container}>
        <header className={styles.deliveryHeader}>
          <p className={styles.deliveryEyebrow}>08 — Delivery &amp; Collaboration · How We Work</p>
          <h2 id="chapter-08-heading">From Your Vision to a Working Solution.</h2>
          <p>A structured delivery approach with clarity at every stage, and a clear outcome from each.</p>
        </header>

        <div className={styles.deliveryStagesGrid}>
          {DELIVERY_STAGES.map((stage) => (
            <article
              key={stage.number}
              className={`${styles.deliveryStageCard} ${stage.isFinal ? styles.deliveryStageCardFinal : ''}`}
            >
              <span>{stage.number}</span>
              <h3>{stage.title}</h3>
              <p>{stage.description}</p>
              <div className={styles.deliveryStageOutcome}>
                <small>Outcome</small>
                <p>{stage.outcome}</p>
              </div>
            </article>
          ))}
        </div>

        <div className={styles.deliveryRule} />

        <div className={styles.deliveryWorkGrid}>
          <div>
            <p className={styles.deliveryEyebrow}>Ways to Work Together</p>
            <h3 className={styles.deliverySubheading}>The Right Partnership for Your Business.</h3>
            <p className={styles.deliverySublead}>
              Engagement models describe how we work with you — choose the structure that fits your budget, timeline and team.
            </p>

            <div className={styles.deliveryModelsCard}>
              {ENGAGEMENT_MODELS.map((item) => (
                <article key={item.number} className={styles.deliveryModelRow}>
                  <div className={styles.deliveryModelName}>
                    <span>{item.number}</span>
                    <strong>{item.model}</strong>
                  </div>
                  <p>{item.howItWorks}</p>
                  <p><b>Best for:</b> {item.bestFor}</p>
                </article>
              ))}
            </div>
          </div>
        </div>

        <div className={styles.deliveryRule} />

        <aside className={styles.deliveryStartCard} aria-label="How to start">
            <p>How to Start</p>
            <ol>
              <li>
                <strong>1 · Share your requirement</strong>
                <span>Email {email} with a short description of your goals.</span>
              </li>
              <li>
                <strong>2 · Discovery conversation</strong>
                <span>We clarify needs, constraints and priorities together.</span>
              </li>
              <li>
                <strong>3 · Proposal &amp; agreement</strong>
                <span>A recommended engagement model, scope and milestones.</span>
              </li>
            </ol>
            <a href={contactHref || '#chapter-10-contact'} onClick={handleStartConversation} className={styles.deliveryStartButton}>
              <span>Start the Conversation</span>
              <ArrowRight size={15} aria-hidden="true" />
            </a>
        </aside>

        <div className={styles.deliveryRule} />

        <div className={styles.deliveryPartnerGrid}>
          <div className={styles.deliverySupportSection}>
            <div className={styles.deliverySupportIntro}>
            <p className={styles.deliveryEyebrow}>Beyond Project Delivery</p>
            <h3>Built for Today. Ready for Tomorrow.</h3>
            <p className={styles.deliverySupportLead}>Launch. Support. Evolve.</p>
            </div>
            <div className={styles.deliverySupportPillars}>
              {SUPPORT_PILLARS.map((pillar) => (
                <article key={pillar.number}>
                  <span>{pillar.number}</span>
                  <strong>{pillar.title}</strong>
                  <p>{pillar.description}</p>
                </article>
              ))}
            </div>
          </div>
        </div>

      </div>
    </section>

    <section className={styles.whyPartnerSection} aria-labelledby="why-trevyk-heading">
      <div className={styles.container}>
        <div className={styles.deliveryWhyPartner}>
            <p className={styles.deliveryEyebrow}>Why Partner With Trevyk Technologies?</p>
            <h2 id="why-trevyk-heading">More Than Building Technology — Helping Businesses Move Forward.</h2>
            <div className={styles.deliveryReasonsGrid}>
              <div className={styles.deliveryReasonsHeader} aria-hidden="true">
                <span>#</span>
                <span>What we bring</span>
                <span>What it means for you</span>
              </div>
              {WHY_TREVYK_REASONS.map((reason) => (
                <article key={reason.number}>
                  <span>{reason.number}</span>
                  <h4>{reason.title}</h4>
                  <p>{reason.description}</p>
                </article>
              ))}
            </div>
        </div>
      </div>
    </section>
    </>
  );
};
