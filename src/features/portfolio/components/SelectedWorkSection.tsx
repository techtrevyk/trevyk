import React from 'react';
import ProjectWheelSection from '../../../../sample_cards';
import styles from '../PortfolioPage.module.css';
import { SectionHeading } from './SectionHeading';

interface SelectedWorkSectionProps {
  assetBasePath: string;
  contactHref?: string;
  onContactClick?: unknown;
  onNavigateToChapter: (targetId: string) => void;
}

/**
 * Chapter 05 mounts the supplied project-card wheel directly. Its card design
 * and scroll choreography intentionally remain in sample_cards.tsx.
 */
export const SelectedWorkSection: React.FC<SelectedWorkSectionProps> = () => (
  <section
    id="chapter-05-selected-work"
    className={styles.sectionDark}
    aria-labelledby="chapter-05-heading"
  >
    <div className={styles.container}>
      <SectionHeading
        chapterNumber="05"
        eyebrow="Our Work"
        title="Ideas Transformed Into Digital Experiences."
        lead="A selection of proprietary products, client solutions and ongoing technology initiatives."
        headingId="chapter-05-heading"
      />
    </div>
    <ProjectWheelSection />
  </section>
);
