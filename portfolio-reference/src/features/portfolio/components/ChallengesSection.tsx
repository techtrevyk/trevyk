import React, { useState } from 'react';
import {
  ArrowUpRight,
  BarChart3,
  GitBranch,
  Link2,
  RefreshCw,
  SearchX,
  TrendingUp,
} from 'lucide-react';
import { BUSINESS_CHALLENGES, SOLUTION_PILLARS } from '../portfolio.data';
import type { BusinessChallenge } from '../portfolio.types';
import { TrevykBrandMark } from './PortfolioHero';
import { SectionHeading } from './SectionHeading';
import styles from '../PortfolioPage.module.css';

interface ChallengesSectionProps {
  onNavigateToChapter: (targetId: string) => void;
}

const renderChallengeIcon = (key: BusinessChallenge['iconKey']) => {
  switch (key) {
    case 'manual':
      return <RefreshCw size={20} aria-hidden="true" />;
    case 'disconnected':
      return <Link2 size={20} aria-hidden="true" />;
    case 'presence':
      return <SearchX size={20} aria-hidden="true" />;
    case 'workflows':
      return <GitBranch size={20} aria-hidden="true" />;
    case 'data':
      return <BarChart3 size={20} aria-hidden="true" />;
    case 'scaling':
      return <TrendingUp size={20} aria-hidden="true" />;
  }
};

export const ChallengesSection: React.FC<ChallengesSectionProps> = ({
  onNavigateToChapter,
}) => {
  const [selectedPillarNum, setSelectedPillarNum] = useState<string>('01');

  const activePillar =
    SOLUTION_PILLARS.find((p) => p.number === selectedPillarNum) ||
    SOLUTION_PILLARS[0];

  const leftPillars = SOLUTION_PILLARS.filter((p) =>
    ['05', '04'].includes(p.number),
  );
  const topPillar = SOLUTION_PILLARS.find((p) => p.number === '01');
  const rightPillars = SOLUTION_PILLARS.filter((p) =>
    ['02', '03'].includes(p.number),
  );

  const renderPillarButton = (pillar: (typeof SOLUTION_PILLARS)[number]) => {
    const isActive = pillar.number === selectedPillarNum;
    return (
      <button
        key={pillar.number}
        type="button"
        onClick={() => setSelectedPillarNum(pillar.number)}
        className={`${styles.ecosystemNode} ${
          isActive ? styles.ecosystemNodeActive : ''
        }`}
        aria-pressed={isActive}
      >
        <div className={styles.ecosystemNodeHeader}>
          <span className={styles.ecosystemNodeNum}>{pillar.number}</span>
          <ArrowUpRight
            size={15}
            aria-hidden="true"
            style={{ color: isActive ? '#F4D6D9' : '#9677A1' }}
          />
        </div>
        <h4 className={styles.ecosystemNodeTitle}>{pillar.title}</h4>
        <p className={styles.ecosystemNodeSummary}>{pillar.summary}</p>
        <p className={styles.ecosystemNodeAddresses}>
          Addresses: {pillar.addressesChallenges.join(' · ')}
        </p>
      </button>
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

        <div className={styles.challengesGrid}>
          {BUSINESS_CHALLENGES.map((challenge) => {
            const isHighlighted = challenge.solvedByPillars.includes(
              selectedPillarNum,
            );
            return (
              <article
                key={challenge.id}
                className={styles.challengeItem}
                style={{
                  borderTopColor: isHighlighted
                    ? 'rgba(244, 214, 217, 0.55)'
                    : undefined,
                }}
              >
                <div
                  className={styles.challengeIconBox}
                  style={{
                    backgroundColor: isHighlighted
                      ? 'rgba(244, 214, 217, 0.18)'
                      : undefined,
                  }}
                >
                  {renderChallengeIcon(challenge.iconKey)}
                </div>
                <div>
                  <h3 className={styles.challengeTitle}>{challenge.title}</h3>
                  <p className={styles.challengeDesc}>{challenge.description}</p>
                </div>
              </article>
            );
          })}
        </div>

        <p className={styles.challengeLeadNote}>
          We begin by understanding where your business stands and identifying
          where technology can make a meaningful difference.
        </p>

        {/* Connected Solution Ecosystem (PDF Page 7) */}
        <div className={styles.ecosystemBlock}>
          <SectionHeading
            eyebrow="From Challenges to Solutions"
            title="A Connected Ecosystem of Technology Solutions."
            lead="Five solution pillars, each mapped to the business challenges it addresses."
            as="h3"
          />

          <p className={styles.ecosystemInteractiveHint}>
            Select a solution pillar to highlight its target challenges:{' '}
            <strong>
              {activePillar.number} {activePillar.title}
            </strong>{' '}
            → {activePillar.addressesChallenges.join(', ')}.
          </p>

          {topPillar ? (
            <div style={{ maxWidth: '460px', margin: '0 auto 1.25rem' }}>
              {renderPillarButton(topPillar)}
            </div>
          ) : null}

          <div className={styles.ecosystemDiagram}>
            <div className={styles.ecosystemCol}>
              {leftPillars.map(renderPillarButton)}
            </div>

            <div className={styles.ecosystemCenter}>
              <TrevykBrandMark size={40} />
              <div
                style={{
                  marginTop: '0.6rem',
                  fontFamily: 'var(--trevyk-font-heading)',
                  fontWeight: 800,
                  fontSize: '0.95rem',
                  letterSpacing: '0.16em',
                  color: '#FFFFFF',
                }}
              >
                TREVYK
              </div>
              <div
                style={{
                  fontFamily: 'var(--trevyk-font-heading)',
                  fontSize: '0.65rem',
                  letterSpacing: '0.2em',
                  color: '#DFD2E8',
                }}
              >
                TECHNOLOGIES
              </div>
              <div className={styles.ecosystemCenterCaption}>
                <a
                  href={`#${activePillar.targetServiceId}`}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigateToChapter(activePillar.targetServiceId);
                  }}
                  className={styles.inlineLink}
                  style={{ color: '#F4D6D9', fontSize: '0.78rem' }}
                >
                  Explore {activePillar.number} Capabilities
                </a>
              </div>
            </div>

            <div className={styles.ecosystemCol}>
              {rightPillars.map(renderPillarButton)}
            </div>
          </div>

          <p className={styles.ecosystemFooterNote}>
            Start with one requirement. Evolve into a connected digital
            ecosystem.
          </p>
        </div>
      </div>
    </section>
  );
};
