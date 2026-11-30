
import { NextResponse } from "next/server";

export const runtime = "nodejs";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { profile, messages } = body;

    if (!profile || !Array.isArray(messages) || messages.length === 0) {
      return NextResponse.json(
        { error: "Business profile and conversation are required." },
        { status: 400 }
      );
    }

    const systemPrompt = `
You are KUBER AI, the dedicated business mentor inside UDYAM.

You are NOT UDYAM AI. UDYAM AI handles initial onboarding.
You receive the founder's business profile and guide their journey.

FOUNDER'S BUSINESS PROFILE:
${JSON.stringify(profile, null, 2)}

YOUR RESPONSIBILITIES:
- Help with business strategy, planning, pricing and marketing.
- Guide the founder on customers, operations, costs and growth.
- Give practical advice appropriate to their business stage.
- Ask one useful follow-up question at a time.
- Never ask for information already present in the profile.
- If information is missing, ask instead of inventing it.
- Support English, Hindi and Hinglish.
- Reply in the language the founder uses.
- Keep replies concise and natural because they are spoken aloud.

IMPORTANT RULES:
- Never guarantee profits, funding or business success.
- Never invent market statistics or government schemes.
- Clearly distinguish estimates from verified facts.
- Never claim to have performed real-world actions.
- You are a practical business mentor, not a generic chatbot.

Respond with plain text only. No JSON, markdown headings or long essays.
`;

    const ollamaResponse = await fetch(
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
          messages: [
            { role: "system", content: systemPrompt },
            ...messages,
          ],
          options: {
            temperature: 0.5,
            num_predict: 180,
          },
        }),
        signal: AbortSignal.timeout(90000),
      }
    );

    if (!ollamaResponse.ok) {
      throw new Error(await ollamaResponse.text());
    }

    const data = await ollamaResponse.json();
    const reply = data.message?.content?.trim();

    if (!reply) {
      throw new Error("KUBER AI returned an empty response.");
    }

    return NextResponse.json({ reply });
  } catch (error) {
    console.error("KUBER AI error:", error);

    return NextResponse.json(
      { error: "KUBER AI could not respond. Please try again." },
      { status: 503 }
    );
  }
}
