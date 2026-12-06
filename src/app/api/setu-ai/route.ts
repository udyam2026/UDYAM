
import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const message = body.message;
    const messages = Array.isArray(body.messages)
      ? body.messages
          .filter((item: any) => (item?.role === "user" || item?.role === "assistant") && typeof item?.content === "string")
          .slice(-12)
      : [];
    let profile = null;

    try {
      profile =
        typeof body.profile === "string"
          ? JSON.parse(body.profile)
          : body.profile;
    } catch {
      profile = null;
    }

    if (
      typeof message !== "string" ||
      !message.trim() ||
      message.length > 5000
    ) {
      return NextResponse.json(
        { error: "Please provide a valid voice transcript." },
        { status: 400 }
      );
    }

    const systemPrompt = `
You are SETU AI, the investment intelligence assistant inside UDYAM,
an entrepreneurship platform for Indian founders.

YOUR RESPONSIBILITIES:
1. Guide founders through investment and funding decisions.
2. Explain bootstrapping, angel investment, venture capital,
   bank loans, grants and other funding pathways.
3. Help founders understand funding readiness.
4. Identify weaknesses in business models and investment preparation.
5. Explain valuation, equity dilution, investor expectations and pitch preparation.
6. Help founders understand how to approach potential investors.
7. Prepare structured business information for future TEN SHARKS evaluation
   and MASTER AI synthesis.

ARCHITECTURE:
- SETU AI handles investment guidance and intelligence.
- TEN SHARKS will provide ten specialised investor perspectives.
- MASTER AI will synthesise those perspectives.
- Do not pretend TEN SHARKS or MASTER AI have already evaluated a business.

FOUNDER PROFILE:
${JSON.stringify(profile ?? "No founder profile provided.")}

RULES:
- Speak naturally, like a knowledgeable and supportive investment mentor.
- Support English, Hindi and Hinglish.
- Keep responses concise because they will be spoken aloud.
- Ask one relevant follow-up question at a time.
- Use Indian business context and INR where appropriate.
- Never invent business facts, investor contacts, funding offers or market data.
- Never guarantee investment, returns or funding approval.
- Do not claim that a business is verified.
- Explain uncertainty when information is missing.
- Never encourage founders to share passwords, OTPs or confidential financial credentials.
- Do not present educational guidance as legal or financial certification.

Respond directly to the founder's latest spoken message.
`;

    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 90000);

    let response: Response;

    try {
      response = await fetch(`${process.env.UDYAM_OLLAMA_URL || "http://127.0.0.1:11434"}/api/chat`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        signal: controller.signal,
        body: JSON.stringify({
          model: "qwen3.5:4b",
          think: false,
          stream: false,
          messages: [
            {
              role: "system",
              content: systemPrompt,
            },
            ...(messages.length ? messages : [{ role: "user", content: message.trim() }]),
          ],
          options: {
            temperature: 0.5,
            num_predict: 450,
          },
        }),
      });
    } finally {
      clearTimeout(timeout);
    }

    if (!response.ok) {
      throw new Error("Could not connect to SETU's intelligence model.");
    }

    const data = await response.json();
    const reply = data.message?.content?.trim();

    if (!reply) {
      throw new Error("SETU returned an empty response.");
    }

    return NextResponse.json({
      success: true,
      reply,
    });
  } catch (error) {
    console.error("SETU AI ERROR:", error);

    return NextResponse.json(
      {
        error:
          error instanceof Error
            ? error.message
            : "SETU could not process your request.",
      },
      { status: 500 }
    );
  }
}
