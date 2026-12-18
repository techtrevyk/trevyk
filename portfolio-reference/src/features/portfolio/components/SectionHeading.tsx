import React from 'react';
import styles from '../PortfolioPage.module.css';

interface SectionHeadingProps {
  chapterNumber?: string;
  eyebrow: string;
  title: string;
  lead?: string;
  asideNote?: string;
  headingId?: string;
  as?: 'h2' | 'h3';
}

export const SectionHeading: React.FC<SectionHeadingProps> = ({
  chapterNumber,
  eyebrow,
  title,
  lead,
  asideNote,
  headingId,
  as = 'h2',
}) => {
  const HeadingTag = as;

  return (
    <header
      className={`${styles.chapterHeader} ${asideNote ? styles.chapterHeaderSplit : ''}`}
    >
      <div>
        <div className={styles.chapterEyebrowRow}>
          {chapterNumber ? (
            <>
              <span className={styles.chapterIndex}>{chapterNumber}</span>
              <span className={styles.eyebrowDivider} aria-hidden="true" />
            </>
          ) : null}
          <span className={styles.chapterEyebrow}>{eyebrow}</span>
        </div>
        <HeadingTag id={headingId} className={styles.sectionTitle}>
          {title}
        </HeadingTag>
        {lead ? <p className={styles.sectionLead}>{lead}</p> : null}
      </div>
      {asideNote ? <p className={styles.sectionAsideNote}>{asideNote}</p> : null}
    </header>
  );
};
