import type {
  BusinessProfile,
  JourneyRecommendation,
  UdyamPathway,
} from "./types";

/**
 * Returns an explainable next-step recommendation.
 * This function never changes the user's pathway; the UI must ask for consent.
 */
export function recommendNextPathway(
  profile: BusinessProfile
): JourneyRecommendation | null {
  if (
    profile.currentPathway === "BUILD" &&
    ["published", "operating", "scaling"].includes(profile.stage)
  ) {
    return {
      targetPathway: "EXPAND",
      reason:
        "Your business is published or already operating. The next useful step is to establish repeatable operations, reach customers and track performance.",
      evidence: [
        `The business stage is recorded as ${profile.stage}.`,
        ...(profile.publishedAt
          ? [`Published on ${profile.publishedAt}.`]
          : []),
      ],
      missingInformation: [],
      requiresUserConfirmation: true,
      recommendation: "business_published",
    };
  }

  if (profile.currentPathway === "EXPAND") {
    const evidence: string[] = [];
    const missingInformation: string[] = [];

    if (typeof profile.monthlyRevenue?.value === "number") {
      evidence.push(
        `Monthly revenue recorded: ${profile.monthlyRevenue.currency ?? ""} ${profile.monthlyRevenue.value}.`
      );
    } else {
      missingInformation.push("A recent monthly revenue figure.");
    }

    if (typeof profile.revenueGrowthPercent === "number") {
      evidence.push(
        `Revenue growth recorded: ${profile.revenueGrowthPercent}%.`
      );
    } else {
      missingInformation.push("Revenue trend over at least two periods.");
    }

    if (typeof profile.activeCustomers === "number") {
      evidence.push(
        `Active customers recorded: ${profile.activeCustomers}.`
      );
    } else {
      missingInformation.push("An estimate of active customers or customer traction.");
    }

    if (profile.fundingNeed?.amount && profile.fundingNeed.purpose) {
      evidence.push(
        `Funding need stated: ${profile.fundingNeed.currency ?? ""} ${profile.fundingNeed.amount} for ${profile.fundingNeed.purpose}.`
      );
    } else {
      missingInformation.push("Whether external funding is needed and what it would be used for.");
    }

    const hasRevenue = typeof profile.monthlyRevenue?.value === "number" &&
      profile.monthlyRevenue.value > 0;
    const hasGrowth = typeof profile.revenueGrowthPercent === "number" &&
      profile.revenueGrowthPercent > 0;
    const hasTraction = typeof profile.activeCustomers === "number" &&
      profile.activeCustomers > 0;
    const hasFundingNeed = Boolean(
      profile.fundingNeed?.amount && profile.fundingNeed.purpose
    );

    // A conservative signal, not a credit or investment-readiness score.
    if (hasRevenue && hasGrowth && hasTraction && hasFundingNeed) {
      return {
        targetPathway: "INVEST",
        reason:
          "Your profile shows revenue, positive growth, customer traction and a stated use for funding. It may be useful to explore investment readiness with SETU.",
        evidence,
        missingInformation: [],
        requiresUserConfirmation: true,
        recommendation: "investment_readiness",
      };
    }

    if (hasFundingNeed) {
      return {
        targetPathway: "EXPAND",
        reason:
          "You've mentioned a funding need. Before exploring investors, let's strengthen the business evidence and clarify traction.",
        evidence,
        missingInformation,
        requiresUserConfirmation: true,
        recommendation: "growth_opportunity",
      };
    }

    return null;
  }

  return null;
}

/** Apply a pathway only after the user explicitly accepts the recommendation. */
export function acceptPathwayRecommendation(
  currentPathway: UdyamPathway,
  recommendation: JourneyRecommendation,
  accepted: boolean
): UdyamPathway {
  if (!accepted) return currentPathway;
  return recommendation.targetPathway;
}
