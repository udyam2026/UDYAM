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
  preferredLanguage?: string;
};

const EXTRACTION_PROMPT = `
You extract facts for UDYAM, an Indian entrepreneurship platform.
Do not ask questions. Do not write conversational replies. Do not invent facts.
Use the existing profile and recent conversation to update only facts the user
has stated or clearly implied.

Choose one pathway:
- BUILD: starting a new business.
- EXPAND: already runs a business and wants growth.
- INVEST: exploring investment as a founder or investor.
- UNKNOWN: intention is unclear.

Extract: preferredLanguage, businessName, businessIdea, industry, location, stage, goal,
targetCustomers, budget. preferredLanguage must be the language the user explicitly chooses.
Stage must be idea, planning, launched, operating, or undecided.
If the user says they do not know or have not decided, store "undecided".
Preserve existing values when no new information is given.
Return ONLY this JSON shape:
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
    "budget": "",
    "preferredLanguage": ""
  }
}
`;

function nextQuestion(pathway: Pathway, profile: Profile): string | null {
  if (!profile.preferredLanguage) {
    return "Before we begin, which language would you feel most comfortable speaking in? You can choose English, Hindi, Bengali, Telugu, Marathi, Tamil, Urdu, Gujarati, Kannada, Malayalam, Odia, Punjabi, Assamese, Maithili, Sanskrit, Kashmiri, Konkani, Nepali, Bodo, Dogri, Manipuri (Meitei), or Santali.";
  }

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
    const existingProfile: Profile =
      body.profile && typeof body.profile === "object" ? body.profile : {};

    if (messages.length === 0) {
      return NextResponse.json(
        { error: "A voice conversation is required." },
        { status: 400 }
      );
    }

    // The profile already stores earlier answers, so sending the entire chat
    // on every turn only increases prompt processing time.
    const recentMessages = messages.slice(-6);

    const ollamaResponse = await fetch(`${process.env.UDYAM_OLLAMA_URL || "http://127.0.0.1:11434"}/api/chat`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        model: process.env.UDYAM_OLLAMA_MODEL || "qwen3.5:4b",
        stream: false,
        think: false,
        keep_alive: "30m",
        format: "json",
        messages: [
          { role: "system", content: EXTRACTION_PROMPT },
          {
            role: "user",
            content: JSON.stringify({
              existingProfile,
              recentConversation: recentMessages,
            }),
          },
        ],
        options: {
          temperature: 0,
          num_ctx: 4096,
          num_predict: 220,
        },
      }),
      signal: AbortSignal.timeout(30000),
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
    const extractedProfile =
      extracted.profile && typeof extracted.profile === "object"
        ? (extracted.profile as Profile)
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
      "preferredLanguage",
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
