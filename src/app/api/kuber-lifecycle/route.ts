import { NextResponse } from "next/server";
import type { BusinessProfile, BusinessStage, UdyamPathway } from "@/lib/udyam/types";
import { recommendNextPathway } from "@/lib/udyam/lifecycle";

export const runtime = "nodejs";

const stages: BusinessStage[] = [
  "idea", "planning", "published", "operating", "scaling", "undecided",
];

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const input = body?.profile;
    if (!input || typeof input !== "object" || Array.isArray(input)) {
      return NextResponse.json({ error: "A business profile is required." }, { status: 400 });
    }

    const rawPath = String(input.currentPathway || input.pathway || "BUILD").toUpperCase();
    const currentPathway: UdyamPathway =
      rawPath === "EXPAND" || rawPath === "INVEST" ? rawPath : "BUILD";

    const rawStage = String(input.stage || "undecided").toLowerCase();
    const stage: BusinessStage = stages.includes(rawStage as BusinessStage)
      ? rawStage as BusinessStage
      : ["launched", "live", "active"].includes(rawStage)
        ? "published"
        : "undecided";

    const profile: BusinessProfile = {
      id: String(input.id || "active-business"),
      ownerId: String(input.ownerId || "local-user"),
      businessName: typeof input.businessName === "string" ? input.businessName : undefined,
      businessIdea: typeof input.businessIdea === "string" ? input.businessIdea : undefined,
      industry: typeof input.industry === "string" ? input.industry : undefined,
      location: typeof input.location === "string" ? input.location : undefined,
      stage,
      currentPathway,
      preferredLanguage: String(input.preferredLanguage || "en-IN"),
      targetCustomers: typeof input.targetCustomers === "string" ? input.targetCustomers : undefined,
      businessModel: typeof input.businessModel === "string" ? input.businessModel : undefined,
      productsOrServices: Array.isArray(input.productsOrServices)
        ? input.productsOrServices.filter((item: unknown): item is string => typeof item === "string")
        : undefined,
      publishedAt: typeof input.publishedAt === "string" ? input.publishedAt : undefined,
      monthlyRevenue: input.monthlyRevenue && typeof input.monthlyRevenue.value === "number"
        ? input.monthlyRevenue
        : undefined,
      revenueGrowthPercent: typeof input.revenueGrowthPercent === "number" ? input.revenueGrowthPercent : undefined,
      activeCustomers: typeof input.activeCustomers === "number" ? input.activeCustomers : undefined,
      customerGrowthPercent: typeof input.customerGrowthPercent === "number" ? input.customerGrowthPercent : undefined,
      fundingNeed: input.fundingNeed && typeof input.fundingNeed === "object"
        ? input.fundingNeed
        : undefined,
      confirmedFields: Array.isArray(input.confirmedFields)
        ? input.confirmedFields.filter((item: unknown): item is string => typeof item === "string")
        : [],
      createdAt: String(input.createdAt || new Date().toISOString()),
      updatedAt: new Date().toISOString(),
    };

    const recommendation = recommendNextPathway(profile);
    return NextResponse.json({
      success: true,
      currentPathway: profile.currentPathway,
      recommendation,
      profileCompleteness: {
        hasRevenue: typeof profile.monthlyRevenue?.value === "number",
        hasGrowth: typeof profile.revenueGrowthPercent === "number",
        hasCustomerTraction: typeof profile.activeCustomers === "number",
        hasFundingPurpose: Boolean(profile.fundingNeed?.amount && profile.fundingNeed?.purpose),
      },
    });
  } catch {
    return NextResponse.json({ error: "Could not evaluate the business journey." }, { status: 400 });
  }
}
