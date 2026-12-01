import { NextResponse } from "next/server";

export const runtime = "nodejs";

type Pathway = "BUILD" | "EXPAND" | "INVEST" | "UNKNOWN";

type Profile = {
  businessName?: string;
  businessIdea?: string;
  industry?: string;
  location?: string;
  stage?: string;
  goal?: string;
  targetCustomers?: string;
  budget?: string;
};

const EXTRACTION_PROMPT = `
You are the information extractor for UDYAM, an Indian entrepreneurship platform.
Read the complete conversation and update the business profile using facts the user
has already provided. Never ask questions. Never repeat questions. Do not invent facts.

Choose exactly one pathway:
- BUILD: the user wants to start a new business.
- EXPAND: the user already runs a business and wants to grow it.
- INVEST: the user wants to explore investment as a founder or investor.
- UNKNOWN: the user's intention is not clear yet.

Extract these fields when explicitly stated or clearly implied:
businessName, businessIdea, industry, location, stage, goal, targetCustomers, budget.
For stage, use one of: idea, planning, launched, operating, or undecided.
If a field is unknown, preserve any existing value; otherwise use an empty string.
An answer such as "I haven't decided" or "I don't know yet" counts as an answer
for the relevant field and should be stored as "undecided".
Return ONLY valid JSON:
{
  "pathway": "BUILD",
  "profile": {
    "businessName": "",
    "businessIdea": "",
    "industry": "",
    "location": "",
    "stage": "",
    "goal": "",
    "targetCustomers": "",
    "budget": ""
  }
}
`;

function nextQuestion(pathway: Pathway, profile: Profile): string | null {
  if (pathway === "BUILD") {
    if (!profile.businessIdea) return "Lovely! Tell me about the business you have in mind. What would you like to create or sell?";
    if (!profile.industry) return "Which industry does this idea belong to — for example, food, technology, farming, fashion, or something else?";
    if (!profile.location) return "Where are you planning to start this business? You can tell me your city or say that you haven't decided yet.";
    if (!profile.stage) return "What stage are you at right now — just an idea, planning, already launched, or operating?";
    return null;
  }

  if (pathway === "EXPAND") {
    if (!profile.businessIdea) return "Tell me a little about the business you're currently running. What do you offer?";
    if (!profile.industry) return "Which industry or business category are you in?";
    if (!profile.location) return "Where is your business based? Your city is enough, or you can say it's undecided.";
    if (!profile.goal) return "What's the main thing you'd like to improve or achieve in your business?";
    return null;
  }

  if (pathway === "INVEST") {
    if (!profile.goal) return "Are you looking to invest in a business, or are you a founder seeking investment? Tell me what you're hoping to achieve.";
    if (!profile.location) return "Which city or region should we consider for your investment journey? You can also say anywhere in India.";
    return null;
  }

  return "Are you looking to start a business, grow a business you already run, or explore investing?";
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const messages = Array.isArray(body.messages) ? body.messages : [];
    const existingProfile: Profile = body.profile && typeof body.profile === "object"
      ? body.profile
      : {};

    if (messages.length === 0) {
      return NextResponse.json(
        { error: "A voice conversation is required." },
        { status: 400 }
      );
    }

    const ollamaResponse = await fetch("http://127.0.0.1:11434/api/chat", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        model: "qwen3.5:4b",
        stream: false,
        think: false,
        format: "json",
        messages: [
          { role: "system", content: EXTRACTION_PROMPT },
          {
            role: "user",
            content: JSON.stringify({
              existingProfile,
              conversation: messages,
            }),
          },
        ],
        options: {
          temperature: 0.1,
          num_predict: 450,
        },
      }),
      signal: AbortSignal.timeout(90000),
    });

    if (!ollamaResponse.ok) {
      throw new Error(await ollamaResponse.text());
    }

    const data = await ollamaResponse.json();
    const raw = data.message?.content;
    if (!raw) throw new Error("Empty response from local AI.");

    const extracted = JSON.parse(raw);
    const pathway: Pathway = ["BUILD", "EXPAND", "INVEST"].includes(extracted.pathway)
      ? extracted.pathway
      : "UNKNOWN";
    const extractedProfile = extracted.profile && typeof extracted.profile === "object"
      ? extracted.profile as Profile
      : {};
    const profile: Profile = { ...existingProfile };
    for (const key of [
      "businessName",
      "businessIdea",
      "industry",
      "location",
      "stage",
      "goal",
      "targetCustomers",
      "budget",
    ] as const) {
      const value = extractedProfile[key];
      if (typeof value === "string" && value.trim()) {
        profile[key] = value.trim();
      }
    }

    const question = nextQuestion(pathway, profile);
    const complete = question === null;

    const reply = complete
      ? pathway === "INVEST"
        ? "Brilliant. I've got a clearer picture of your investment journey. Let's take you to the INVEST workspace."
        : "Wonderful! I've got the key details. Let's prepare your business workspace and take the next step together."
      : question;

    return NextResponse.json({ reply, pathway, complete, profile });
  } catch (error) {
    console.error("UDYAM onboarding error:", error);
    return NextResponse.json(
      { error: "UDYAM AI could not process that. Please try again." },
      { status: 503 }
    );
  }
}
