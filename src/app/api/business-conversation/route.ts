import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";

export const runtime = "nodejs";
const allowedAgents = ["UDYAM", "KUBER", "SETU"] as const;

export async function GET(request: Request) {
  const supabase = await createClient();
  if (!supabase) return NextResponse.json({ error: "Supabase is not configured." }, { status: 503 });
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return NextResponse.json({ error: "Sign in required." }, { status: 401 });

  const agent = new URL(request.url).searchParams.get("agent") || "KUBER";
  if (!allowedAgents.includes(agent as (typeof allowedAgents)[number])) {
    return NextResponse.json({ error: "Unknown AI agent." }, { status: 400 });
  }

  const { data: business } = await supabase.from("business_profiles").select("id").eq("user_id", user.id).maybeSingle();
  if (!business) return NextResponse.json({ messages: [] });

  const { data, error } = await supabase
    .from("business_conversations")
    .select("messages, updated_at")
    .eq("business_profile_id", business.id)
    .eq("agent", agent)
    .maybeSingle();

  if (error) return NextResponse.json({ error: "Could not load conversation." }, { status: 500 });
  return NextResponse.json({ messages: Array.isArray(data?.messages) ? data.messages : [] });
}

export async function POST(request: Request) {
  const supabase = await createClient();
  if (!supabase) return NextResponse.json({ error: "Supabase is not configured." }, { status: 503 });
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return NextResponse.json({ error: "Sign in required." }, { status: 401 });

  const body = await request.json().catch(() => null);
  const agent = body?.agent;
  const messages = Array.isArray(body?.messages) ? body.messages : [];
  if (!allowedAgents.includes(agent) || messages.length > 200) {
    return NextResponse.json({ error: "A valid agent and conversation are required." }, { status: 400 });
  }

  const safeMessages = messages
    .filter((item: any) => (item?.role === "user" || item?.role === "assistant") && typeof item?.content === "string")
    .slice(-100)
    .map((item: any) => ({ role: item.role, content: item.content.slice(0, 12000) }));

  const { data: business } = await supabase.from("business_profiles").select("id").eq("user_id", user.id).maybeSingle();
  if (!business) return NextResponse.json({ error: "Complete your business onboarding first." }, { status: 409 });

  const { error } = await supabase.from("business_conversations").upsert({
    business_profile_id: business.id,
    agent,
    messages: safeMessages,
    updated_at: new Date().toISOString(),
  }, { onConflict: "business_profile_id,agent" });

  if (error) {
    console.error("Conversation save failed:", error);
    return NextResponse.json({ error: "Conversation could not be saved." }, { status: 500 });
  }
  return NextResponse.json({ success: true });
}
