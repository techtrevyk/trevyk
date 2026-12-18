export interface PortfolioChapter {
  id: string;
  number: string;
  label: string;
  shortLabel: string;
  subtitle: string;
  pdfPages: string;
}

export interface SolutionPillar {
  number: string;
  title: string;
  summary: string;
  targetServiceId: string;
  addressesChallenges: string[];
}

export interface CorePrinciple {
  number: string;
  title: string;
  description: string;
}

export interface FounderProfile {
  id: string;
  name: string;
  designation: string;
  biography: string;
  responsibilities: string[];
  linkedinUrl?: string;
  photoSrc?: string;
  isConfirmed: boolean;
}

export interface ConfigurableField {
  label: string;
  value: string;
  isConfirmed: boolean;
}

export interface BusinessChallenge {
  id: string;
  title: string;
  description: string;
  iconKey: 'manual' | 'disconnected' | 'presence' | 'workflows' | 'data' | 'scaling';
  solvedByPillars: string[];
}

export interface ServiceItem {
  number: string;
  title: string;
  description: string;
}

export interface SearchTermDefinition {
  acronym: string;
  fullName: string;
  description: string;
}

export interface KnowledgeStep {
  number: string;
  title: string;
  description: string;
  isHighlighted?: boolean;
}

export interface InfrastructureLayer {
  name: string;
  details: string;
  tone: 'lightest' | 'soft' | 'muted' | 'deep';
}

export interface ServiceCategory {
  id: string;
  number: string;
  title: string;
  eyebrow: string;
  headline: string;
  lead: string;
  theme: 'dark' | 'light';
  illustrationSrc?: string;
  illustrationAlt?: string;
  services: ServiceItem[];
  businessValue?: string;
  closingNote?: string;
  tagsLabel?: string;
  tags?: string[];
  knowledgeSteps?: KnowledgeStep[];
  searchTerms?: SearchTermDefinition[];
  infrastructureLayers?: InfrastructureLayer[];
  infrastructureCrossCuttingLabel?: string;
  infrastructureCaption?: string;
  hasDesignSpecimen?: boolean;
}

export interface IndustryItem {
  number: string;
  name: string;
  description: string;
  experienceNote?: string;
  experienceType?: 'proprietary-live' | 'client-live' | 'in-development';
}

export interface UseCaseMapping {
  requirement: string;
  solution: string;
}

export interface KiduartCapability {
  number: string;
  title: string;
  description: string;
  iconKey: 'student' | 'academic' | 'attendance' | 'finance' | 'hr' | 'access' | 'communication' | 'ai';
}

export interface KiduartEngineeringPoint {
  number: string;
  capability: string;
  howItWorks: string;
  whyItMatters: string;
}

export interface AglJourneyStage {
  number: string;
  title: string;
  description: string;
  screenshotSrc: string;
  screenshotAlt: string;
  cropPosition: 'top' | 'upper' | 'middle' | 'lower' | 'bottom';
}

export interface OngoingInitiative {
  id: string;
  number: string;
  statusLabel: string;
  title: string;
  description: string;
  illustrationSrc: string;
  illustrationAlt: string;
  capabilities?: string[];
  confidentialityNote?: string;
}

export interface ConfirmedTechItem {
  name: string;
  role: string;
  usedIn: string;
  shortCode: string;
}

export interface CapabilityGroup {
  category: string;
  items: string[];
}

export interface EngineeringStandard {
  number: string;
  title: string;
  description: string;
}

export interface DeliveryStage {
  number: string;
  title: string;
  description: string;
  outcome: string;
  isFinal?: boolean;
}

export interface SupportPillar {
  number: string;
  title: string;
  description: string;
}

export interface EngagementModel {
  number: string;
  model: string;
  howItWorks: string;
  bestFor: string;
}

export interface WhyTrevykReason {
  number: string;
  title: string;
  description: string;
}

export interface ComplimentaryOffer {
  number: string;
  badge: string;
  title: string;
  bestFor: string;
  description: string;
  includes: string[];
  ctaLabel: string;
  illustrationSrc: string;
  illustrationAlt: string;
  enquirySubject: string;
}

export interface CompanyContactDetails {
  email: string;
  websiteUrl: string;
  websiteDisplay: string;
  linkedinUrl: string;
  linkedinDisplay: string;
  phone?: ConfigurableField;
  location?: ConfigurableField;
  serviceCoverage?: ConfigurableField;
  instagram?: ConfigurableField;
  youtube?: ConfigurableField;
  whatsapp?: ConfigurableField;
  otherChannels?: ConfigurableField;
}

export interface ContactEnquiryContext {
  source: string;
  subject?: string;
}

export interface PortfolioPageProps {
  /**
   * Offset in px or CSS length for sticky chapter navigation when integrated
   * beneath an existing website's fixed header (e.g., 72 or "4.5rem").
   */
  stickyOffset?: number | string;
  /**
   * Base public path where `/images`, `/illustrations`, and `/projects` reside.
   * Defaults to "/portfolio".
   */
  assetBasePath?: string;
  /**
   * Optional destination URL for primary project enquiry CTAs (e.g. "/contact").
   * If omitted, CTAs smoothly scroll to the Contact section or use mailto.
   */
  contactHref?: string;
  /**
   * Optional callback invoked when any project enquiry or complimentary audit CTA is clicked.
   */
  onContactClick?: (context: ContactEnquiryContext) => void;
  /**
   * Optional confirmed founder profiles to override the default hidden placeholders.
   */
  founders?: FounderProfile[];
  /**
   * Optional confirmed company details (headquarters, service coverage, phone, social channels).
   */
  companyDetails?: Partial<CompanyContactDetails>;
  /**
   * Whether to show the subtle portfolio closing attribution line at the bottom.
   * Defaults to true.
   */
  showColophon?: boolean;
  /**
   * Optional additional className on the root container.
   */
  className?: string;
}
