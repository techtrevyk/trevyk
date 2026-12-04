import React from "react";
import { SolutionsHeroSection } from "../components/solutions/SolutionsHeroSection";
import { SolutionsHubSection } from "../components/solutions/SolutionsHubSection";
import { OfferStrip } from "../components/offers/OfferStrip";

export const SolutionsPage: React.FC = () => {
  return (
    <div className="relative overflow-hidden">
      <SolutionsHeroSection />
      <SolutionsHubSection />
      <OfferStrip surface="solutions_inline" />
    </div>
  );
};
