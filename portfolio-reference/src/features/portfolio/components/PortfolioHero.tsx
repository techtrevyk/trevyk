import React, { useState } from 'react';
import { ArrowDownRight, ArrowRight } from 'lucide-react';
import { HERO_DATA, PORTFOLIO_CHAPTERS } from '../portfolio.data';
import type { ContactEnquiryContext } from '../portfolio.types';
import styles from '../PortfolioPage.module.css';

interface PortfolioHeroProps {
  assetBasePath: string;
  contactHref?: string;
  onContactClick?: (context: ContactEnquiryContext) => void;
  onNavigateToChapter: (chapterId: string) => void;
}

export const TrevykBrandMark: React.FC<{ size?: number }> = ({ size = 34 }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 40 40"
    fill="none"
    aria-hidden="true"
    style={{ flexShrink: 0 }}
  >
    {/* Top-left isometric cube */}
    <polygon points="10,4 17,8 17,16 10,12" fill="#9677A1" />
    <polygon points="10,4 3,8 10,12 17,8" fill="#F4D6D9" />
    <polygon points="3,8 10,12 10,20 3,16" fill="#593F6E" />
    {/* Top-right isometric cube */}
    <polygon points="30,4 37,8 37,16 30,12" fill="#9677A1" />
    <polygon points="30,4 23,8 30,12 37,8" fill="#FFFFFF" />
    <polygon points="23,8 30,12 30,20 23,16" fill="#593F6E" />
    {/* Bottom-center isometric cube */}
    <polygon points="20,18 27,22 27,30 20,26" fill="#9677A1" />
    <polygon points="20,18 13,22 20,26 27,22" fill="#F4D6D9" />
    <polygon points="13,22 20,26 20,34 13,30" fill="#593F6E" />
  </svg>
);

export const PortfolioHero: React.FC<PortfolioHeroProps> = ({
  assetBasePath,
  contactHref,
  onContactClick,
  onNavigateToChapter,
}) => {
  const [imgFailed, setImgFailed] = useState(false);

  const handleExploreClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    onNavigateToChapter('chapter-05-selected-work');
  };

  const handleDiscussClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (onContactClick) {
      e.preventDefault();
      onContactClick({
        source: 'hero',
        subject: 'Project Discussion — Trevyk Technologies',
      });
      return;
    }
    if (!contactHref) {
      e.preventDefault();
      onNavigateToChapter('chapter-10-contact');
    }
  };

  const heroImgUrl = `${assetBasePath}${HERO_DATA.heroImage}`;

  return (
    <section
      id="trevyk-portfolio-top"
      className={styles.heroSection}
      aria-labelledby="trevyk-portfolio-hero-heading"
    >
      <div className={styles.container}>
        <div className={styles.heroTopMeta}>
          <div className={styles.brandLockup}>
            <TrevykBrandMark size={36} />
            <div className={styles.brandNameText}>
              <span className={styles.brandWordmark}>TREVYK</span>
              <span className={styles.brandSub}>TECHNOLOGIES</span>
            </div>
          </div>
          <span className={styles.heroDocumentTag}>{HERO_DATA.eyebrow}</span>
        </div>

        <div className={styles.heroGrid}>
          <div className={styles.heroContent}>
            <p className={styles.heroDisciplines}>
              {HERO_DATA.disciplines.join(' · ')}
            </p>
            <h1 id="trevyk-portfolio-hero-heading" className={styles.heroHeadline}>
              {HERO_DATA.headline}
            </h1>
            <p className={styles.heroSubheadline}>{HERO_DATA.subheadline}</p>
            <p className={styles.heroIntro}>{HERO_DATA.intro}</p>

            <div className={styles.heroActions}>
              <a
                href="#chapter-05-selected-work"
                onClick={handleExploreClick}
                className={styles.btnPrimaryOnDark}
              >
                <span>{HERO_DATA.primaryCta}</span>
                <ArrowDownRight size={17} aria-hidden="true" />
              </a>
              <a
                href={contactHref || '#chapter-10-contact'}
                onClick={handleDiscussClick}
                className={styles.btnSecondaryOnDark}
              >
                <span>{HERO_DATA.secondaryCta}</span>
                <ArrowRight size={17} aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className={styles.heroVisualFrame}>
            {!imgFailed ? (
              <img
                src={heroImgUrl}
                alt={HERO_DATA.heroImageAlt}
                className={styles.heroVisualImg}
                referrerPolicy="no-referrer"
                onError={() => setImgFailed(true)}
              />
            ) : (
              <div
                style={{
                  width: '100%',
                  height: '100%',
                  minHeight: '300px',
                  background:
                    'radial-gradient(circle at 55% 45%, rgba(244,214,217,0.22), rgba(52,26,63,0.95) 68%)',
                }}
              />
            )}
            <div className={styles.heroVisualScrim} aria-hidden="true" />
            <div className={styles.heroVisualCaption}>
              <span>Trevyk Technologies</span>
              <span>{HERO_DATA.websiteDisplay}</span>
            </div>
          </div>
        </div>

        <nav
          className={styles.contentsStrip}
          aria-label="Portfolio chapters overview"
        >
          <div className={styles.contentsHeader}>
            <h2 className={styles.contentsTitle}>Portfolio Contents</h2>
            <p className={styles.contentsSubtitle}>
              Ten chapters on who we are, what we build and how we work together.
            </p>
          </div>
          <div className={styles.contentsGrid}>
            {PORTFOLIO_CHAPTERS.map((chapter) => (
              <a
                key={chapter.id}
                href={`#${chapter.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigateToChapter(chapter.id);
                }}
                className={styles.contentsItem}
              >
                <span className={styles.contentsNum}>{chapter.number}</span>
                <span className={styles.contentsLabel}>{chapter.label}</span>
              </a>
            ))}
          </div>
        </nav>
      </div>
    </section>
  );
};
