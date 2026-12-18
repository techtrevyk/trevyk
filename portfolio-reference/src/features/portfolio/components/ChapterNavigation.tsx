import React, { useEffect, useState } from 'react';
import { ArrowUp, ChevronDown, ChevronUp } from 'lucide-react';
import type { PortfolioChapter } from '../portfolio.types';
import styles from '../PortfolioPage.module.css';

interface ChapterNavigationProps {
  chapters: PortfolioChapter[];
  activeChapterId: string;
  readingProgress: number;
  onNavigateToChapter: (chapterId: string) => void;
  onBackToTop: () => void;
}

export const ChapterNavigation: React.FC<ChapterNavigationProps> = ({
  chapters,
  activeChapterId,
  readingProgress,
  onNavigateToChapter,
  onBackToTop,
}) => {
  const [mobileOpen, setMobileOpen] = useState(false);

  const activeChapter =
    chapters.find((c) => c.id === activeChapterId) || chapters[0];

  useEffect(() => {
    setMobileOpen(false);
  }, [activeChapterId]);

  const handleLinkClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    chapterId: string,
  ) => {
    e.preventDefault();
    setMobileOpen(false);
    onNavigateToChapter(chapterId);
  };

  return (
    <div className={styles.chapterNavWrapper}>
      <div
        className={styles.readingProgressTrack}
        role="progressbar"
        aria-label="Portfolio reading progress"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={Math.round(readingProgress * 100)}
      >
        <div
          className={styles.readingProgressBar}
          style={{ transform: `scaleX(${readingProgress})` }}
        />
      </div>

      <nav className={styles.chapterNavInner} aria-label="Portfolio chapters">
        <ul className={styles.chapterNavList}>
          {chapters.map((chapter) => {
            const isActive = chapter.id === activeChapterId;
            return (
              <li key={chapter.id}>
                <a
                  href={`#${chapter.id}`}
                  onClick={(e) => handleLinkClick(e, chapter.id)}
                  aria-current={isActive ? 'location' : undefined}
                  className={`${styles.chapterNavLink} ${
                    isActive ? styles.chapterNavLinkActive : ''
                  }`}
                >
                  <span className={styles.chapterNavNum}>{chapter.number}</span>
                  <span>{chapter.shortLabel}</span>
                </a>
              </li>
            );
          })}
        </ul>

        <div className={styles.chapterNavMobileBar}>
          <button
            type="button"
            className={styles.mobileNavTrigger}
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="trevyk-mobile-chapter-drawer"
          >
            <span className={styles.mobileNavCurrent}>
              {activeChapter.number} · {activeChapter.label}
            </span>
            {mobileOpen ? (
              <ChevronUp size={16} aria-hidden="true" />
            ) : (
              <ChevronDown size={16} aria-hidden="true" />
            )}
          </button>

          <button
            type="button"
            onClick={onBackToTop}
            className={styles.backToTopBtn}
            aria-label="Back to top of portfolio"
          >
            <ArrowUp size={15} aria-hidden="true" />
            <span>Top</span>
          </button>
        </div>

        <button
          type="button"
          onClick={onBackToTop}
          className={`${styles.backToTopBtn} ${styles.desktopOnlyBackToTop}`}
          aria-label="Back to top of portfolio"
        >
          <ArrowUp size={15} aria-hidden="true" />
          <span>Top</span>
        </button>
      </nav>

      {mobileOpen ? (
        <div
          id="trevyk-mobile-chapter-drawer"
          className={styles.mobileNavDrawer}
        >
          {chapters.map((chapter) => {
            const isActive = chapter.id === activeChapterId;
            return (
              <a
                key={chapter.id}
                href={`#${chapter.id}`}
                onClick={(e) => handleLinkClick(e, chapter.id)}
                className={`${styles.chapterNavLink} ${
                  isActive ? styles.chapterNavLinkActive : ''
                }`}
              >
                <span className={styles.chapterNavNum}>{chapter.number}</span>
                <span>{chapter.label}</span>
              </a>
            );
          })}
        </div>
      ) : null}
    </div>
  );
};
