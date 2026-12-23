import React, { useEffect, useMemo, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { BUSINESS_CHALLENGES, SOLUTION_PILLARS } from '../portfolio.data';
import { SectionHeading } from './SectionHeading';
import styles from '../PortfolioPage.module.css';

interface ChallengesSectionProps {
  onNavigateToChapter: (targetId: string) => void;
}

const PILLAR_VISUALS: Record<string, string> = {
  '01': '/images/portfolio/portfolio-hero-devices.jpg',
  '02': '/images/portfolio/portfolio-hero-impact.jpg',
  '03': '/images/portfolio/portfolio-hero-collage.jpg',
  '04': '/images/work/digital-marketing-hero.jpg',
  '05': '/portfolio/images/hero-trevyk-sculpture.jpg',
};

const carouselSlideVariants = {
  enter: (direction: number) => ({ opacity: 0, x: direction * 90 }),
  center: { opacity: 1, x: 0 },
  exit: (direction: number) => ({ opacity: 0, x: direction * -90 }),
};

export const ChallengesSection: React.FC<ChallengesSectionProps> = ({
  onNavigateToChapter,
}) => {
  const [activeFilter, setActiveFilter] = useState('all');
  const [activeIndex, setActiveIndex] = useState(0);
  const [slideDirection, setSlideDirection] = useState<1 | -1>(1);

  const filteredPillars = useMemo(() => {
    if (activeFilter === 'all') return SOLUTION_PILLARS;
    const selectedChallenge = BUSINESS_CHALLENGES.find(
      (challenge) => challenge.id === activeFilter,
    );
    return SOLUTION_PILLARS.filter((pillar) =>
      selectedChallenge
        ? pillar.addressesChallenges.includes(selectedChallenge.title)
        : true,
    );
  }, [activeFilter]);

  const activePillar = filteredPillars[activeIndex] || filteredPillars[0];

  useEffect(() => {
    setSlideDirection(1);
    setActiveIndex(0);
  }, [activeFilter]);

  useEffect(() => {
    if (filteredPillars.length < 2) return;
    const carouselTimer = window.setInterval(() => {
      setSlideDirection(1);
      setActiveIndex((current) => (current + 1) % filteredPillars.length);
    }, 4500);
    return () => window.clearInterval(carouselTimer);
  }, [filteredPillars.length]);

  const moveCarousel = (direction: 1 | -1) => {
    setSlideDirection(direction);
    setActiveIndex(
      (current) =>
        (current + direction + filteredPillars.length) % filteredPillars.length,
    );
  };

  return (
    <section
      id="chapter-02-challenges"
      className={styles.sectionDark}
      aria-labelledby="chapter-02-heading"
    >
      <div className={styles.container}>
        <SectionHeading
          chapterNumber="02"
          eyebrow="Understanding Your Business"
          title="Every Business Challenge Is an Opportunity for Progress."
          lead="Technology should solve problems, not create additional complexity."
          headingId="chapter-02-heading"
        />

        <div className={styles.ecosystemBlock}>
          <p className={styles.ecosystemOverline}>
            From challenges to solutions
          </p>
          <p className={styles.ecosystemIntro}>
            Filter our five solution pillars by the operational challenge you
            want to address, then explore the capability that fits.
          </p>

          <div
            className={styles.challengeFilters}
            aria-label="Filter solution pillars by business challenge"
          >
            <button
              type="button"
              onClick={() => setActiveFilter('all')}
              className={`${styles.challengeFilter} ${
                activeFilter === 'all' ? styles.challengeFilterActive : ''
              }`}
              aria-pressed={activeFilter === 'all'}
            >
              All 5 Pillars
            </button>
            {BUSINESS_CHALLENGES.map((challenge) => (
              <button
                key={challenge.id}
                type="button"
                onClick={() => setActiveFilter(challenge.id)}
                className={`${styles.challengeFilter} ${
                  activeFilter === challenge.id
                    ? styles.challengeFilterActive
                    : ''
                }`}
                aria-pressed={activeFilter === challenge.id}
              >
                {challenge.title}
              </button>
            ))}
          </div>

          {activePillar ? (
            <div className={styles.pillarCarousel} aria-live="polite">
              <div className={styles.pillarCarouselStage}>
                <AnimatePresence initial={false} custom={slideDirection} mode="sync">
                  <motion.article
                    key={`${activeFilter}-${activePillar.number}`}
                    custom={slideDirection}
                    variants={carouselSlideVariants}
                    initial="enter"
                    animate="center"
                    exit="exit"
                    transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                    className={styles.pillarCarouselCard}
                  >
                    <div
                      className={styles.pillarCarouselVisual}
                      style={{
                        backgroundImage: `url(${PILLAR_VISUALS[activePillar.number]})`,
                      }}
                      aria-hidden="true"
                    />
                    <div className={styles.pillarCarouselContent}>
                      <div className={styles.pillarCarouselMeta}>
                        <span>{activePillar.number} · Solution pillar</span>
                        <span>{activeIndex + 1} / {filteredPillars.length}</span>
                      </div>
                      <h3 className={styles.pillarCarouselTitle}>{activePillar.title}</h3>
                      <p className={styles.pillarCarouselSummary}>{activePillar.summary}</p>
                      <p className={styles.pillarCarouselAddresses}>
                        Addresses: {activePillar.addressesChallenges.join(' · ')}
                      </p>
                      <a
                        href={`#${activePillar.targetServiceId}`}
                        onClick={(e) => {
                          e.preventDefault();
                          onNavigateToChapter(activePillar.targetServiceId);
                        }}
                        className={styles.pillarCarouselLink}
                      >
                        Explore this capability <span aria-hidden>→</span>
                      </a>
                    </div>
                  </motion.article>
                </AnimatePresence>
              </div>

              <div className={styles.pillarCarouselControls}>
                <button
                  type="button"
                  className={styles.pillarCarouselControl}
                  onClick={() => moveCarousel(-1)}
                  aria-label="Show previous solution pillar"
                >
                  <ChevronLeft size={22} aria-hidden="true" />
                </button>
                <button
                  type="button"
                  className={styles.pillarCarouselControl}
                  onClick={() => moveCarousel(1)}
                  aria-label="Show next solution pillar"
                >
                  <ChevronRight size={22} aria-hidden="true" />
                </button>
              </div>
            </div>
          ) : null}
        </div>
      </div>
    </section>
  );
};
