import React from "react";
import { AiApproachSection } from "../components/ai/AiApproachSection";
import { AiDiscussProjectSection } from "../components/ai/AiDiscussProjectSection";
import { AiHeroSection } from "../components/ai/AiHeroSection";
import { AiUseCasesSection } from "../components/ai/AiUseCasesSection";
import { AiWhatWeBuildSection } from "../components/ai/AiWhatWeBuildSection";
import { OfferStrip } from "../components/offers/OfferStrip";

export const AiPage: React.FC = () => {
  return (
    <div className="relative overflow-hidden">
      <AiHeroSection />
      <AiWhatWeBuildSection />
      <AiUseCasesSection />
      <AiApproachSection />
      <OfferStrip offerId="ai_demo" surface="ai_inline" />
      <AiDiscussProjectSection />
    </div>
  );
};
