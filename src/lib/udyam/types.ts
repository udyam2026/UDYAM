export type UdyamPathway = "BUILD" | "EXPAND" | "INVEST";
export type BusinessStage =
  | "idea"
  | "planning"
  | "published"
  | "operating"
  | "scaling"
  | "undecided";

export type BusinessMetric = {
  /** Numeric value and period are supplied by the user or a connected source. */
  value: number;
  currency?: string;
  period?: "month" | "quarter" | "year";
  recordedAt: string;
  source: "user" | "connected_source" | "verified_document";
};

export type BusinessProfile = {
  id: string;
  ownerId: string;
  businessName?: string;
  businessIdea?: string;
  industry?: string;
  location?: string;
  stage: BusinessStage;
  currentPathway: UdyamPathway;
  preferredLanguage: string;
  targetCustomers?: string;
  businessModel?: string;
  productsOrServices?: string[];
  publishedAt?: string;
  monthlyRevenue?: BusinessMetric;
  revenueGrowthPercent?: number;
  activeCustomers?: number;
  customerGrowthPercent?: number;
  fundingNeed?: {
    amount?: number;
    currency?: string;
    purpose?: string;
    statedAt?: string;
  };
  /** Profile facts the user has explicitly confirmed. */
  confirmedFields: string[];
  createdAt: string;
  updatedAt: string;
};

export type JourneyRecommendation = {
  targetPathway: UdyamPathway;
  reason: string;
  evidence: string[];
  missingInformation: string[];
  requiresUserConfirmation: true;
  recommendation:
    | "business_published"
    | "growth_opportunity"
    | "investment_readiness"
    | "insufficient_evidence";
};
