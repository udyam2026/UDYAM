import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";

export const runtime = "nodejs";

export async function GET() {
  const supabase = await createClient();
  if (!supabase) return NextResponse.json({ error: "Supabase is not configured." }, { status: 503 });

  const { data: { user }, error: authError } = await supabase.auth.getUser();
  if (authError || !user) return NextResponse.json({ error: "Sign in to access your business profile." }, { status: 401 });

  const { data, error } = await supabase
    .from("business_profiles")
    .select("id, profile, pathway, onboarding_messages, updated_at")
    .eq("user_id", user.id)
    .maybeSingle();

  if (error) return NextResponse.json({ error: "Could not load your business profile." }, { status: 500 });
  return NextResponse.json({ profile: data });
}

export async function POST(request: Request) {
  const supabase = await createClient();
  if (!supabase) return NextResponse.json({ error: "Supabase is not configured." }, { status: 503 });

  const { data: { user }, error: authError } = await supabase.auth.getUser();
  if (authError || !user) return NextResponse.json({ error: "Sign in to save your business profile." }, { status: 401 });

  const body = await request.json().catch(() => null);
  if (!body || typeof body.profile !== "object" || !body.profile || !["BUILD", "EXPAND", "INVEST"].includes(body.pathway)) {
    return NextResponse.json({ error: "A valid business profile and pathway are required." }, { status: 400 });
  }

  const { data, error } = await supabase
    .from("business_profiles")
    .upsert({
      user_id: user.id,
      profile: body.profile,
      pathway: body.pathway,
      onboarding_messages: Array.isArray(body.messages) ? body.messages.slice(-100) : [],
      updated_at: new Date().toISOString(),
    }, { onConflict: "user_id" })
    .select("id, profile, pathway, updated_at")
    .single();

  if (error) {
    console.error("Business profile save failed:", error);
    return NextResponse.json({ error: "Your profile could not be saved. Please try again." }, { status: 500 });
  }

  return NextResponse.json({ success: true, profile: data });
}
