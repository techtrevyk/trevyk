import React from "react";
import { PortfolioHeroSection } from "../components/portfolio/PortfolioHeroSection";
import { PortfolioProjectsSection } from "../components/portfolio/PortfolioProjectsSection";
import { OfferStrip } from "../components/offers/OfferStrip";

export const PortfolioPage: React.FC = () => {
  return (
    <div className="relative overflow-hidden">
      <PortfolioHeroSection />
      <PortfolioProjectsSection />
      <OfferStrip surface="portfolio_inline" />
    </div>
  );
};
