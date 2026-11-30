
import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const reports = body.reports;

    if (!Array.isArray(reports) || reports.length === 0) {
      return NextResponse.json(
        { error: "No business reports were provided." },
        { status: 400 }
      );
    }

    const safeReports = reports.slice(0, 7).map((r: any) => ({
      sales: r.report?.sales ?? null,
      expenses: r.report?.expenses ?? null,
      customers: r.report?.customers ?? null,
      targetSales: r.report?.targetSales ?? null,
      goalAchieved: r.report?.goalAchieved ?? null,
      score: r.score ?? null,
      observation: r.observation ?? "",
      mistakes: Array.isArray(r.mistakes) ? r.mistakes : [],
      actions: Array.isArray(r.actions) ? r.actions : [],
      challenge: r.report?.challenge ?? "",
      wins: r.report?.wins ?? "",
      date: r.createdAt ?? "",
    }));

    const prompt = `
You are KUBER, an experienced Indian small-business growth mentor.

Analyse these actual daily business reports together:
${JSON.stringify(safeReports)}

Create a useful weekly business intelligence review.

Identify:
1. Overall business performance.
2. Improving or declining trends, only where data supports them.
3. Repeated mistakes and their possible causes.
4. Whether previous recommended actions appear to be working.
5. Important opportunities and risks.
6. Three specific priorities for the coming week.

Rules:
- Never invent sales, customers, profits or business facts.
- Clearly identify missing information.
- Do not claim an action worked unless the reports provide evidence.
- Give practical, affordable advice for a small Indian business.
- Be direct, supportive and specific.
- Do not guarantee growth or profits.

Return ONLY valid JSON in this format:
{
  "headline": "short weekly headline",
  "performance": "overall assessment",
  "trends": ["trend one", "trend two"],
  "recurringMistakes": ["mistake one"],
  "recommendationReview": "assessment of previous recommendations",
  "opportunities": ["opportunity one"],
  "risks": ["risk one"],
  "nextWeekPriorities": ["priority one", "priority two", "priority three"],
  "missingInformation": ["missing data"],
  "closingAdvice": "short motivating advice"
}
`;

    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 90000);

    let response: Response;

    try {
      response = await fetch("http://127.0.0.1:11434/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        signal: controller.signal,
        body: JSON.stringify({
          model: "qwen3.5:4b",
          think: false,
          stream: false,
          format: "json",
          messages: [
            {
              role: "system",
              content: "You are KUBER AI. Return valid JSON only.",
            },
            {
              role: "user",
              content: prompt,
            },
          ],
          options: {
            temperature: 0.3,
            num_predict: 900,
          },
        }),
      });
    } finally {
      clearTimeout(timeout);
    }

    if (!response.ok) {
      throw new Error("Could not connect to the local KUBER intelligence model.");
    }

    const data = await response.json();
    const content = data.message?.content;

    if (!content) {
      throw new Error("KUBER returned an empty weekly analysis.");
    }

    const analysis = JSON.parse(content);

    return NextResponse.json({
      success: true,
      reportCount: safeReports.length,
      analysis,
      createdAt: new Date().toISOString(),
    });
  } catch (error) {
    console.error("KUBER WEEKLY ERROR:", error);

    return NextResponse.json(
      {
        error:
          error instanceof Error
            ? error.message
            : "Weekly intelligence could not be generated.",
      },
      { status: 500 }
    );
  }
}
