"use client";

import { Suspense, useState, type FormEvent } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { createClient } from "@/lib/supabase/client";

function LoginForm() {
  const searchParams = useSearchParams();
  const next = searchParams.get("next") || "/assistant";
  const [mode, setMode] = useState<"signin" | "signup">("signin");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");
  const supabase = createClient();

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!supabase) {
      setMessage("Connect your Supabase project to activate accounts. Add the two NEXT_PUBLIC_SUPABASE values from your Supabase project settings.");
      return;
    }
    setBusy(true);
    setMessage("");
    try {
      if (mode === "signup") {
        const { data, error } = await supabase.auth.signUp({
          email,
          password,
          options: {
            data: { full_name: name },
            emailRedirectTo: window.location.origin + "/auth/callback?next=" + encodeURIComponent(next),
          },
        });
        if (error) throw error;
        if (data.session) window.location.assign(next);
        else setMessage("Account created. Check your email to confirm your address, then sign in.");
      } else {
        const { error } = await supabase.auth.signInWithPassword({ email, password });
        if (error) throw error;
        window.location.assign(next);
      }
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "Authentication failed. Please try again.");
    } finally {
      setBusy(false);
    }
  }

  async function oauth(provider: "google" | "azure") {
    if (!supabase) {
      setMessage("Connect your Supabase project first to activate Google and Microsoft sign-in.");
      return;
    }
    setBusy(true);
    setMessage("");
    const { error } = await supabase.auth.signInWithOAuth({
      provider,
      options: {
        redirectTo: window.location.origin + "/auth/callback?next=" + encodeURIComponent(next),
      },
    });
    if (error) {
      setMessage(error.message);
      setBusy(false);
    }
  }

  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#070916] px-5 py-12 text-white">
      <div className="pointer-events-none absolute -left-40 top-0 h-[28rem] w-[28rem] rounded-full bg-blue-600/20 blur-[130px]" />
      <div className="pointer-events-none absolute -bottom-40 -right-20 h-[30rem] w-[30rem] rounded-full bg-violet-600/20 blur-[140px]" />
      <div className="relative grid w-full max-w-6xl overflow-hidden rounded-[2rem] border border-white/10 bg-[#0b1022]/90 shadow-[0_35px_120px_rgba(0,0,0,.55)] backdrop-blur-2xl lg:grid-cols-[1.05fr_.95fr]">
        <section className="relative hidden min-h-[680px] flex-col justify-between overflow-hidden border-r border-white/10 bg-[radial-gradient(ellipse_at_20%_20%,rgba(59,130,246,.28),transparent_45%),radial-gradient(ellipse_at_85%_85%,rgba(124,58,237,.3),transparent_45%),#0a1024] p-12 lg:flex">
          <Link href="/" className="flex items-center gap-3">
            <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-blue-300/30 bg-blue-500/20 text-2xl font-black text-blue-200">U</span>
            <span className="text-xl font-black tracking-[.2em]">UDYAM</span>
          </Link>
          <div className="max-w-md">
            <p className="text-xs font-bold tracking-[.25em] text-blue-300">YOUR VOICE. YOUR BUSINESS.</p>
            <h1 className="mt-6 text-5xl font-semibold leading-[1.08] tracking-[-.05em]">Big ambitions deserve <span className="font-serif italic text-blue-300">a starting point.</span></h1>
            <p className="mt-6 text-base leading-8 text-white/55">One account for your entire business journey — from your first idea to your next opportunity.</p>
            <div className="mt-12 space-y-4">
              {["One profile that grows with your business", "A continuous journey across BUILD, EXPAND and INVEST", "Guidance from UDYAM AI, KUBER and SETU"].map((item) => (
                <div key={item} className="flex items-center gap-3 text-sm text-white/70"><span className="text-blue-300">✦</span>{item}</div>
              ))}
            </div>
          </div>
          <p className="text-xs tracking-widest text-white/30">YOUR NEXT BIG MOVE STARTS HERE.</p>
        </section>

        <section className="flex min-h-[650px] flex-col justify-center p-7 sm:p-12">
          <Link href="/" className="mb-12 flex items-center gap-3 lg:hidden">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500 to-violet-600 font-black">U</span>
            <span className="font-black tracking-[.2em]">UDYAM</span>
          </Link>
          <p className="text-xs font-bold tracking-[.24em] text-violet-300">{mode === "signin" ? "WELCOME BACK" : "YOUR JOURNEY BEGINS"}</p>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">{mode === "signin" ? "Sign in to UDYAM." : "Create your account."}</h2>
          <p className="mt-3 text-sm leading-7 text-white/45">{mode === "signin" ? "Pick up where your business journey left off." : "Your business profile will stay with you as you grow."}</p>

          <div className="mt-8 grid grid-cols-2 gap-3">
            <button type="button" onClick={() => oauth("google")} disabled={busy} className="rounded-xl border border-white/10 bg-white/[.04] px-4 py-3 text-sm font-medium transition hover:bg-white/[.09] disabled:opacity-50">◎ Google</button>
            <button type="button" onClick={() => oauth("azure")} disabled={busy} className="rounded-xl border border-white/10 bg-white/[.04] px-4 py-3 text-sm font-medium transition hover:bg-white/[.09] disabled:opacity-50">▦ Microsoft</button>
          </div>

          <div className="my-6 flex items-center gap-4 text-[10px] font-bold tracking-[.2em] text-white/25"><span className="h-px flex-1 bg-white/10" /> OR CONTINUE WITH EMAIL <span className="h-px flex-1 bg-white/10" /></div>

          <form onSubmit={submit} className="space-y-4">
            {mode === "signup" && <label className="block text-xs font-medium text-white/60">Your name<input required value={name} onChange={(e) => setName(e.target.value)} autoComplete="name" className="mt-2 w-full rounded-xl border border-white/10 bg-white/[.04] px-4 py-3.5 text-sm text-white outline-none transition placeholder:text-white/25 focus:border-blue-400/60" placeholder="Enter your name" /></label>}
            <label className="block text-xs font-medium text-white/60">Email address<input required type="email" value={email} onChange={(e) => setEmail(e.target.value)} autoComplete="email" className="mt-2 w-full rounded-xl border border-white/10 bg-white/[.04] px-4 py-3.5 text-sm text-white outline-none transition placeholder:text-white/25 focus:border-blue-400/60" placeholder="you@example.com" /></label>
            <label className="block text-xs font-medium text-white/60">Password<input required minLength={8} type="password" value={password} onChange={(e) => setPassword(e.target.value)} autoComplete={mode === "signin" ? "current-password" : "new-password"} className="mt-2 w-full rounded-xl border border-white/10 bg-white/[.04] px-4 py-3.5 text-sm text-white outline-none transition placeholder:text-white/25 focus:border-blue-400/60" placeholder="At least 8 characters" /></label>
            <button disabled={busy} className="w-full rounded-xl bg-gradient-to-r from-blue-600 to-violet-600 px-5 py-4 text-sm font-bold shadow-[0_10px_35px_rgba(79,70,229,.25)] transition hover:-translate-y-0.5 disabled:opacity-50">{busy ? "Please wait..." : mode === "signin" ? "Sign in →" : "Create account →"}</button>
          </form>

          {message && <p role="status" className="mt-5 rounded-xl border border-blue-300/15 bg-blue-400/[.07] p-4 text-xs leading-6 text-blue-100/80">{message}</p>}
          <p className="mt-7 text-center text-sm text-white/45">{mode === "signin" ? "New to UDYAM?" : "Already have an account?"} <button onClick={() => { setMode(mode === "signin" ? "signup" : "signin"); setMessage(""); }} className="font-semibold text-blue-300 hover:text-blue-200">{mode === "signin" ? "Create an account" : "Sign in"}</button></p>
          <p className="mt-8 text-center text-[11px] leading-5 text-white/25">By continuing, you agree to use UDYAM responsibly. Your business data is private to your account.</p>
        </section>
      </div>
    </main>
  );
}

export default function LoginPage() {
  return <Suspense fallback={<main className="min-h-screen bg-[#070916]" />}><LoginForm /></Suspense>;
}
