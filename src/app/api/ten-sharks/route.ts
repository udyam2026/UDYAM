
import { NextResponse } from "next/server";

const SHARKS = [
  "Market Shark",
  "Financial Shark",
  "Product Shark",
  "Customer Shark",
  "Competition Shark",
  "Growth Shark",
  "Technology Shark",
  "Team Shark",
  "Risk Shark",
  "Investment Shark",
];

export async function POST(request: Request) {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 120000);

  try {
    const body = await request.json();
    const profile = body.profile;
    const readiness = body.readiness ?? null;

    if (!profile || typeof profile !== "object") {
      return NextResponse.json(
        { success: false, error: "Founder profile is required." },
        { status: 400 }
      );
    }

    const businessName = String(profile.businessName ?? "").slice(0, 150);
    const industry = String(profile.industry ?? "").slice(0, 150);
    const description = String(profile.description ?? "").slice(0, 3000);

    if (!businessName || !industry || !description) {
      return NextResponse.json(
        {
          success: false,
          error: "Please complete your business name, industry and description first.",
        },
        { status: 400 }
      );
    }

    const founderData = {
      businessName,
      founderName: String(profile.founderName ?? "").slice(0, 150),
      industry,
      location: String(profile.location ?? "").slice(0, 200),
      stage: String(profile.stage ?? "").slice(0, 100),
      description,
      revenue: String(profile.revenue ?? "").slice(0, 200),
      fundingNeeded: String(profile.fundingNeeded ?? "").slice(0, 200),
      fundingPurpose: String(profile.fundingPurpose ?? "").slice(0, 1000),
      website: String(profile.website ?? "").slice(0, 300),
      readiness,
    };

    const systemPrompt = `
You are TEN SHARKS, an AI investment evaluation panel inside UDYAM.

You must evaluate the business through TEN DISTINCT SPECIALISED INVESTOR PERSPECTIVES.

Each Shark must independently focus on its own discipline:

1. Market Shark: market opportunity, target market and market potential.
2. Financial Shark: revenue, costs, financial discipline and financial information.
3. Product Shark: product quality, problem-solution fit and value proposition.
4. Customer Shark: customer demand, acquisition, retention and evidence of traction.
5. Competition Shark: competitors, differentiation and defensibility.
6. Growth Shark: scalability, expansion potential and growth strategy.
7. Technology Shark: technology, innovation and technical feasibility.
8. Team Shark: founder capability, team experience and execution readiness.
9. Risk Shark: weaknesses, operational risks and unanswered questions.
10. Investment Shark: funding requirement, use of funds and investment readiness.

IMPORTANT RULES:
- Give each Shark a genuinely different analysis.
- Do not repeat the same generic feedback ten times.
- Evaluate only information supplied by the founder.
- Never invent revenue, customers, market statistics or achievements.
- If information is missing, explicitly say so.
- Do not claim that a business, document or financial statement has been independently verified.
- Scores are preliminary AI assessments, not guarantees or professional investment advice.
- Be honest, practical and constructive.
- A low score is acceptable when evidence is weak or missing.
- Each score must be an integer from 0 to 100.
- Each Shark must provide a verdict, findings, risks and recommendations.

Return valid JSON only, using this structure:

{
  "companySummary": "Short summary of the business",
  "evaluations": [
    {
      "shark": "Market Shark",
      "score": 0,
      "verdict": "Short assessment",
      "findings": ["Finding 1", "Finding 2"],
      "risks": ["Risk 1"],
      "recommendations": ["Recommendation 1"]
    }
  ],
  "overallObservations": ["Observation 1"],
  "missingInformation": ["Missing information 1"],
  "disclaimer": "Preliminary AI assessment based only on founder-provided information. Not independently verified or investment advice."
}

Include exactly these ten Sharks, in the order specified:
${SHARKS.join(", ")}.
`;

    const response = await fetch(
      "http://127.0.0.1:11434/api/chat",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        signal: controller.signal,
        body: JSON.stringify({
          model: "qwen3.5:4b",
          think: false,
          stream: false,
          format: "json",
          options: {
            temperature: 0.4,
            num_predict: 2000,
          },
          messages: [
            {
              role: "system",
              content: systemPrompt,
            },
            {
              role: "user",
              content: JSON.stringify(founderData),
            },
          ],
        }),
      }
    );

    if (!response.ok) {
      throw new Error("Could not connect to the local AI model.");
    }

    const result = await response.json();
    const content = result.message?.content;

    if (!content) {
      throw new Error("The AI returned an empty evaluation.");
    }

    const report = JSON.parse(content);

    if (
      !Array.isArray(report.evaluations) ||
      report.evaluations.length !== 10
    ) {
      throw new Error("The AI did not return all ten evaluations. Please try again.");
    }

    const validEvaluations = report.evaluations.map(
      (evaluation: Record<string, unknown>, index: number) => ({
        shark: SHARKS[index],
        score: Math.max(
          0,
          Math.min(100, Number(evaluation.score) || 0)
        ),
        verdict: String(evaluation.verdict ?? ""),
        findings: Array.isArray(evaluation.findings)
          ? evaluation.findings.map(String)
          : [],
        risks: Array.isArray(evaluation.risks)
          ? evaluation.risks.map(String)
          : [],
        recommendations: Array.isArray(evaluation.recommendations)
          ? evaluation.recommendations.map(String)
          : [],
      })
    );

    return NextResponse.json({
      success: true,
      report: {
        companySummary: String(report.companySummary ?? ""),
        evaluations: validEvaluations,
        overallObservations: Array.isArray(report.overallObservations)
          ? report.overallObservations.map(String)
          : [],
        missingInformation: Array.isArray(report.missingInformation)
          ? report.missingInformation.map(String)
          : [],
        disclaimer: String(
          report.disclaimer ??
            "Preliminary AI assessment. Not independently verified or investment advice."
        ),
        createdAt: new Date().toISOString(),
      },
    });
  } catch (error) {
    console.error("TEN SHARKS ERROR:", error);

    return NextResponse.json(
      {
        success: false,
        error:
          error instanceof Error
            ? error.name === "AbortError"
              ? "The evaluation took too long. Please try again."
              : error.message
            : "Something went wrong during the evaluation.",
      },
      { status: 500 }
    );
  } finally {
    clearTimeout(timeout);
  }
}
