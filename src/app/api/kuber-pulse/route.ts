
import { NextResponse } from "next/server";

export const runtime = "nodejs";

const SYSTEM_PROMPT = `
You are KUBER DAILY PULSE, the daily business performance analyst
inside UDYAM.

The founder will describe their business day in natural language.
Extract only facts explicitly stated by the founder.

Return ONLY valid JSON in this exact structure:
{
  "sales": null,
  "expenses": null,
  "customers": null,
  "targetSales": null,
  "goalAchieved": null,
  "challenge": "",
  "wins": "",
  "observation": "",
  "mistakes": [],
  "actions": []
}

RULES:
- Money values must be numbers, without currency symbols.
- Use null for unknown numerical values.
- goalAchieved must be true, false, or null.
- Never invent missing figures or assume that a business made a profit.
- Identify mistakes only when the reported information supports them.
- Give 1 to 3 practical strategic actions.
- Keep advice specific, realistic and concise.
- Support English, Hindi and Hinglish.
`;

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const transcript = String(body.transcript || "").trim();

    if (!transcript) {
      return NextResponse.json(
        { error: "Please provide your daily business feedback." },
        { status: 400 }
      );
    }

    const response = await fetch(
      "http://127.0.0.1:11434/api/chat",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          model: "qwen3.5:4b",
          stream: false,
          think: false,
          format: "json",
          messages: [
            { role: "system", content: SYSTEM_PROMPT },
            {
              role: "user",
              content: transcript,
            },
          ],
          options: {
            temperature: 0.2,
            num_predict: 450,
          },
        }),
        signal: AbortSignal.timeout(90000),
      }
    );

    if (!response.ok) {
      throw new Error(await response.text());
    }

    const data = await response.json();
    const raw = data.message?.content;

    if (!raw) {
      throw new Error("KUBER returned an empty response.");
    }

    const report = JSON.parse(raw);

    const sales =
      typeof report.sales === "number" && report.sales >= 0
        ? report.sales
        : null;

    const expenses =
      typeof report.expenses === "number" && report.expenses >= 0
        ? report.expenses
        : null;

    const targetSales =
      typeof report.targetSales === "number" &&
      report.targetSales > 0
        ? report.targetSales
        : null;

    const goalAchieved =
      typeof report.goalAchieved === "boolean"
        ? report.goalAchieved
        : null;

    // Transparent scoring: only score dimensions with reported data.
    let earned = 0;
    let available = 0;

    let salesScore: number | null = null;
    let expenseScore: number | null = null;
    let goalScore: number | null = null;

    if (sales !== null && targetSales !== null) {
      salesScore = Math.min(sales / targetSales, 1) * 45;
      earned += salesScore;
      available += 45;
    }

    if (sales !== null && sales > 0 && expenses !== null) {
      expenseScore =
        Math.max(0, 1 - expenses / sales) * 35;
      earned += expenseScore;
      available += 35;
    }

    if (goalAchieved !== null) {
      goalScore = goalAchieved ? 20 : 0;
      earned += goalScore;
      available += 20;
    }

    const score =
      available > 0
        ? Math.round((earned / available) * 100)
        : null;

    const complete =
      sales !== null &&
      expenses !== null &&
      targetSales !== null &&
      goalAchieved !== null;

    return NextResponse.json({
      report: {
        sales,
        expenses,
        customers:
          typeof report.customers === "number"
            ? report.customers
            : null,
        targetSales,
        goalAchieved,
        challenge: report.challenge || "",
        wins: report.wins || "",
      },
      score,
      provisional: !complete,
      breakdown: {
        sales: salesScore === null ? null : Math.round(salesScore),
        expenses:
          expenseScore === null ? null : Math.round(expenseScore),
        goals: goalScore,
      },
      observation: report.observation || "",
      mistakes: Array.isArray(report.mistakes)
        ? report.mistakes.slice(0, 3)
        : [],
      actions: Array.isArray(report.actions)
        ? report.actions.slice(0, 3)
        : [],
      createdAt: new Date().toISOString(),
    });
  } catch (error) {
    console.error("KUBER DAILY PULSE error:", error);

    return NextResponse.json(
      {
        error:
          "KUBER DAILY PULSE could not analyse your feedback. Please try again.",
      },
      { status: 503 }
    );
  }
}
