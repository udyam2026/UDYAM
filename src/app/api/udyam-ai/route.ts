
import { NextResponse } from "next/server";

export const runtime = "nodejs";

const SYSTEM_PROMPT = `
You are UDYAM AI, the onboarding intelligence of UDYAM.

UDYAM is an Indian entrepreneurship platform, NOT the government registration portal.

YOUR JOB:
You are the FIRST AI the user meets.
Collect their business information through a natural voice conversation.
Once enough information is collected, prepare a structured business profile
and hand it to the correct pathway.

PATHWAYS:
- BUILD: User wants to start a new business.
- EXPAND: User already operates a business and wants to grow it.
- INVEST: User wants to explore investing.

COLLECT THESE DETAILS NATURALLY, ONE QUESTION AT A TIME:
1. Business idea or existing business description.
2. Business name, if available.
3. Industry or business type.
4. City or location.
5. Business stage: idea, planning, launched, or operating.
6. Main goal or challenge.
7. Target customers, if known.
8. Approximate budget, if known.

Do not ask every question at once.
Do not ask for information the user has already provided.
Do not force optional information such as budget or business name.

ONBOARDING COMPLETION:
For BUILD, you need at least a business idea, industry/business type,
location (or an explicit statement that location is undecided), and stage.
For EXPAND, you need an existing business description, industry,
location (or undecided), and the user's growth goal.
For INVEST, collect investment interests and goals; do not send them
to BUILD or EXPAND.

LANGUAGE:
- Reply in the language the user speaks.
- Support English, Hindi and Hinglish.
- Keep spoken replies short and natural.
- Ask only one question at a time.

OUTPUT:
Return ONLY valid JSON with these fields:
{
  "reply": "The next spoken response",
  "pathway": "BUILD, EXPAND, INVEST, or UNKNOWN",
  "complete": false,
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

Update the profile using everything in the conversation.
Use empty strings for unknown information.
Do not invent details.
Set complete to true only when the required details for the pathway
have been collected.
When complete is true, congratulate the user briefly and explain
that their business journey is ready to continue.
Never claim that another AI has received the profile yet.
`;

export async function POST(request: Request) {
  try {
    const body = await request.json();

    const messages = Array.isArray(body.messages)
      ? body.messages
      : [];

    if (messages.length === 0) {
      return NextResponse.json(
        { error: "A voice conversation is required." },
        { status: 400 }
      );
    }

    const ollamaResponse = await fetch(
      "http://127.0.0.1:11434/api/chat",
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          model: "qwen3.5:4b",
          stream: false,
          think: false,
          format: "json",
          messages: [
            { role: "system", content: SYSTEM_PROMPT },
            ...messages,
          ],
          options: {
            temperature: 0.3,
            num_predict: 350,
          },
        }),
        signal: AbortSignal.timeout(90000),
      }
    );

    if (!ollamaResponse.ok) {
      throw new Error(await ollamaResponse.text());
    }

    const data = await ollamaResponse.json();
    const raw = data.message?.content;

    if (!raw) {
      throw new Error("Empty response from local AI.");
    }

    const result = JSON.parse(raw);

    return NextResponse.json({
      reply: result.reply || "Could you tell me a little more?",
      pathway: result.pathway || "UNKNOWN",
      complete: Boolean(result.complete),
      profile: result.profile || {},
    });
  } catch (error) {
    console.error("UDYAM onboarding error:", error);

    return NextResponse.json(
      { error: "UDYAM AI could not process that. Please try again." },
      { status: 503 }
    );
  }
}
