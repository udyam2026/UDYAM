
import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const assessment = body.assessment;

    if (!assessment || !Array.isArray(assessment.answers)) {
      return NextResponse.json(
        { success: false, error: "Valid assessment data is required." },
        { status: 400 }
      );
    }

    const prompt = `
You are SETU AI, UDYAM's investment intelligence assistant.

Analyse this founder's preliminary funding readiness assessment.

BUSINESS PROFILE:
Business name: ${assessment.businessName || "Not provided"}
Industry: ${assessment.industry || "Not provided"}
Stage: ${assessment.stage || "Not provided"}
Funding requirement: ${assessment.fundingAmount || "Not specified"}

SELF-ASSESSMENT SCORE:
${assessment.score ?? "Not available"}/100

ANSWERS:
${JSON.stringify(assessment.answers)}

YOUR RESPONSIBILITIES:
1. Explain what the assessment suggests.
2. Identify the founder's strongest areas.
3. Identify weaknesses and missing information.
4. Recommend practical steps to improve investment readiness.
5. Suggest what evidence the founder should prepare before approaching investors.
6. Give realistic, honest investment guidance.

IMPORTANT:
- Never guarantee funding or investor interest.
- Never invent business performance or financial facts.
- Do not treat this self-assessment as verified evidence.
- Do not claim to have evaluated actual financial documents.
- Be constructive, specific and founder-friendly.
- Use simple English or Hinglish depending on the founder's language.
- Keep the response concise and easy to understand when spoken aloud.

Return your response with these headings:
ASSESSMENT
STRENGTHS
AREAS TO IMPROVE
RECOMMENDED NEXT STEPS
SETU'S ADVICE
`;

    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 90000);

    try {
      const response = await fetch(
        "http://127.0.0.1:11434/api/chat",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            model: "qwen3.5:4b",
            think: false,
            stream: false,
            messages: [
              {
                role: "system",
                content: "You are SETU AI, an honest investment intelligence assistant.",
              },
              {
                role: "user",
                content: prompt,
              },
            ],
            options: {
              temperature: 0.4,
              num_predict: 750,
            },
          }),
          signal: controller.signal,
        }
      );

      if (!response.ok) {
        throw new Error("Ollama could not process the assessment.");
      }

      const data = await response.json();
      const reply = data.message?.content?.trim();

      if (!reply) {
        throw new Error("SETU AI returned an empty response.");
      }

      return NextResponse.json({
        success: true,
        analysis: reply,
      });
    } finally {
      clearTimeout(timeout);
    }
  } catch (error) {
    console.error("SETU readiness error:", error);

    return NextResponse.json(
      {
        success: false,
        error:
          error instanceof Error
            ? error.message
            : "SETU AI could not analyse the assessment.",
      },
      { status: 500 }
    );
  }
}
