import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  ABOUT_DATA,
  DEFAULT_CONTACT_DETAILS,
  DEFAULT_FOUNDERS,
  PORTFOLIO_CHAPTERS,
} from './portfolio.data';
import type { PortfolioPageProps } from './portfolio.types';
import { PortfolioHero } from './components/PortfolioHero';
import { ChapterNavigation } from './components/ChapterNavigation';
import { AboutSection } from './components/AboutSection';
import { ChallengesSection } from './components/ChallengesSection';
import { ServicesSection } from './components/ServicesSection';
import { IndustriesSection } from './components/IndustriesSection';
import { SelectedWorkSection } from './components/SelectedWorkSection';
import { ProductInnovationSection } from './components/ProductInnovationSection';
import { TechnologySection } from './components/TechnologySection';
import { DeliverySection } from './components/DeliverySection';
import { ComplimentaryServicesSection } from './components/ComplimentaryServicesSection';
import { ContactSection } from './components/ContactSection';
import styles from './PortfolioPage.module.css';

const formatStickyOffset = (offset?: number | string): string => {
  if (typeof offset === 'number') {
    return `${offset}px`;
  }
  if (typeof offset === 'string' && offset.trim().length > 0) {
    return offset;
  }
  return '0px';
};

export const PortfolioPage: React.FC<PortfolioPageProps> = ({
  stickyOffset = 0,
  assetBasePath = '/portfolio',
  contactHref,
  onContactClick,
  founders = DEFAULT_FOUNDERS,
  companyDetails,
  showColophon = true,
  className,
}) => {
  const rootRef = useRef<HTMLDivElement>(null);
  const [activeChapterId, setActiveChapterId] = useState<string>(
    PORTFOLIO_CHAPTERS[0].id,
  );
  const [readingProgress, setReadingProgress] = useState<number>(0);

  const normalizedAssetBase = useMemo(
    () => assetBasePath.replace(/\/+$/, ''),
    [assetBasePath],
  );

  const mergedContactDetails = useMemo(
    () => ({
      ...DEFAULT_CONTACT_DETAILS,
      ...companyDetails,
    }),
    [companyDetails],
  );

  const handleNavigateToChapter = useCallback((targetId: string) => {
    const el = document.getElementById(targetId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  const handleBackToTop = useCallback(() => {
    const topEl = rootRef.current;
    if (topEl) {
      topEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, []);

  useEffect(() => {
    const chapterIds = PORTFOLIO_CHAPTERS.map((c) => c.id);
    const elements = chapterIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0 || typeof IntersectionObserver === 'undefined') {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort(
            (a, b) =>
              Math.abs(a.boundingClientRect.top) -
              Math.abs(b.boundingClientRect.top),
          );

        if (visible.length > 0) {
          setActiveChapterId(visible[0].target.id);
        }
      },
      {
        rootMargin: '-25% 0px -55% 0px',
        threshold: [0, 0.1, 0.25],
      },
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    let rafId = 0;

    const updateProgress = () => {
      const rootEl = rootRef.current;
      if (!rootEl) return;
      const rect = rootEl.getBoundingClientRect();
      const totalScrollable = Math.max(
        1,
        rootEl.offsetHeight - window.innerHeight,
      );
      const scrolled = Math.min(
        totalScrollable,
        Math.max(0, -rect.top),
      );
      setReadingProgress(scrolled / totalScrollable);
    };

    const onScroll = () => {
      if (rafId) return;
      rafId = window.requestAnimationFrame(() => {
        rafId = 0;
        updateProgress();
      });
    };

    updateProgress();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });

    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  const rootStyle = {
    '--trevyk-sticky-offset': formatStickyOffset(stickyOffset),
  } as React.CSSProperties;

  return (
    <div
      ref={rootRef}
      style={rootStyle}
      className={`${styles.portfolioRoot}${className ? ` ${className}` : ''}`}
    >
      <PortfolioHero
        assetBasePath={normalizedAssetBase}
        contactHref={contactHref}
        onContactClick={onContactClick}
        onNavigateToChapter={handleNavigateToChapter}
      />

      <ChapterNavigation
        chapters={PORTFOLIO_CHAPTERS}
        activeChapterId={activeChapterId}
        readingProgress={readingProgress}
        onNavigateToChapter={handleNavigateToChapter}
        onBackToTop={handleBackToTop}
      />

      <AboutSection
        assetBasePath={normalizedAssetBase}
        founders={founders}
        headquarters={
          companyDetails?.location || ABOUT_DATA.configurableMeta.headquarters
        }
        serviceCoverage={
          companyDetails?.serviceCoverage ||
          ABOUT_DATA.configurableMeta.serviceCoverage
        }
        onNavigateToChapter={handleNavigateToChapter}
      />

      <ChallengesSection onNavigateToChapter={handleNavigateToChapter} />

      <ServicesSection assetBasePath={normalizedAssetBase} />

      <IndustriesSection
        contactHref={contactHref}
        onContactClick={onContactClick}
        onNavigateToChapter={handleNavigateToChapter}
      />

      <SelectedWorkSection
        assetBasePath={normalizedAssetBase}
        contactHref={contactHref}
        onContactClick={onContactClick}
        onNavigateToChapter={handleNavigateToChapter}
      />

      <ProductInnovationSection assetBasePath={normalizedAssetBase} />

      <TechnologySection />

      <DeliverySection
        contactHref={contactHref}
        onContactClick={onContactClick}
        onNavigateToChapter={handleNavigateToChapter}
        email={mergedContactDetails.email}
      />

      <ComplimentaryServicesSection
        assetBasePath={normalizedAssetBase}
        contactHref={contactHref}
        onContactClick={onContactClick}
        email={mergedContactDetails.email}
      />

      <ContactSection
        assetBasePath={normalizedAssetBase}
        contactHref={contactHref}
        onContactClick={onContactClick}
        details={mergedContactDetails}
        showColophon={showColophon}
      />
    </div>
  );
};

export default PortfolioPage;
