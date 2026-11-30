
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

type InvestorProfile = {
  name: string;
  organisation: string;
  investorType: string;
  industries: string;
  investmentRange: string;
  preferredStage: string;
  location: string;
  investmentGoal: string;
};

const initialProfile: InvestorProfile = {
  name: "",
  organisation: "",
  investorType: "Angel Investor",
  industries: "",
  investmentRange: "",
  preferredStage: "Early Stage",
  location: "",
  investmentGoal: "",
};

const inputClass =
  "w-full rounded-xl border border-white/10 bg-[#0b1022] px-4 py-3 text-sm text-white outline-none transition placeholder:text-slate-600 focus:border-blue-500";

export default function InvestorPortal() {
  const [profile, setProfile] = useState<InvestorProfile>(initialProfile);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    const stored = localStorage.getItem("udyam_investor_profile");
    if (stored) {
      try {
        setProfile({ ...initialProfile, ...JSON.parse(stored) });
        setSaved(true);
      } catch {
        localStorage.removeItem("udyam_investor_profile");
      }
    }
  }, []);

  function update(field: keyof InvestorProfile, value: string) {
    setProfile((current) => ({ ...current, [field]: value }));
    setSaved(false);
  }

  function saveProfile(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    localStorage.setItem(
      "udyam_investor_profile",
      JSON.stringify(profile)
    );
    setSaved(true);
  }

  return (
    <main className="min-h-screen bg-[#070916] text-white">
      <nav className="flex items-center justify-between border-b border-white/10 px-6 py-5 md:px-12">
        <Link href="/" className="flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500 to-violet-600 font-bold">
            U
          </div>
          <span className="text-lg font-bold tracking-[0.2em]">UDYAM</span>
        </Link>

        <Link
          href="/invest"
          className="text-sm text-slate-400 transition hover:text-white"
        >
          ← Back to INVEST
        </Link>
      </nav>

      <section className="mx-auto max-w-6xl px-6 py-16 md:px-12">
        <div className="mb-12">
          <p className="mb-4 text-xs font-bold tracking-[0.35em] text-violet-400">
            INVESTOR ECOSYSTEM · 01
          </p>

          <h1 className="max-w-3xl text-4xl font-bold leading-tight md:text-6xl">
            CAPITAL WITH
            <span className="block bg-gradient-to-r from-blue-400 via-violet-400 to-purple-400 bg-clip-text text-transparent">
              A PURPOSE.
            </span>
          </h1>

          <p className="mt-5 max-w-2xl text-base leading-7 text-slate-400">
            Tell UDYAM what you invest in. Build your investor identity
            and prepare to discover businesses aligned with your vision.
          </p>
        </div>

        <div className="grid gap-8 lg:grid-cols-[1fr_0.65fr]">
          <form
            onSubmit={saveProfile}
            className="rounded-3xl border border-white/10 bg-[#0b1022] p-6 md:p-9"
          >
            <div className="mb-8">
              <p className="text-xs font-bold tracking-[0.25em] text-blue-400">
                INVESTOR PROFILE
              </p>
              <h2 className="mt-2 text-2xl font-semibold">
                Define your investment identity
              </h2>
              <p className="mt-2 text-sm text-slate-500">
                Complete your profile to prepare for founder discovery.
              </p>
            </div>

            <div className="grid gap-5 md:grid-cols-2">
              <label className="text-sm text-slate-300">
                Your name
                <input
                  required
                  className={`${inputClass} mt-2`}
                  placeholder="Enter your name"
                  value={profile.name}
                  onChange={(e) => update("name", e.target.value)}
                />
              </label>

              <label className="text-sm text-slate-300">
                Organisation / Fund
                <input
                  className={`${inputClass} mt-2`}
                  placeholder="Optional"
                  value={profile.organisation}
                  onChange={(e) => update("organisation", e.target.value)}
                />
              </label>

              <label className="text-sm text-slate-300">
                Investor type
                <select
                  className={`${inputClass} mt-2`}
                  value={profile.investorType}
                  onChange={(e) => update("investorType", e.target.value)}
                >
                  <option>Angel Investor</option>
                  <option>Venture Capital</option>
                  <option>Private Equity</option>
                  <option>Impact Investor</option>
                  <option>Corporate Investor</option>
                  <option>Individual Investor</option>
                  <option>Other</option>
                </select>
              </label>

              <label className="text-sm text-slate-300">
                Preferred industries
                <input
                  required
                  className={`${inputClass} mt-2`}
                  placeholder="e.g. Technology, Agriculture"
                  value={profile.industries}
                  onChange={(e) => update("industries", e.target.value)}
                />
              </label>

              <label className="text-sm text-slate-300">
                Investment range
                <select
                  required
                  className={`${inputClass} mt-2`}
                  value={profile.investmentRange}
                  onChange={(e) => update("investmentRange", e.target.value)}
                >
                  <option value="">Select a range</option>
                  <option>Below ₹5 lakh</option>
                  <option>₹5 lakh – ₹25 lakh</option>
                  <option>₹25 lakh – ₹1 crore</option>
                  <option>₹1 crore – ₹5 crore</option>
                  <option>₹5 crore – ₹10 crore</option>
                  <option>Above ₹10 crore</option>
                  <option>Prefer not to disclose</option>
                </select>
              </label>

              <label className="text-sm text-slate-300">
                Preferred business stage
                <select
                  className={`${inputClass} mt-2`}
                  value={profile.preferredStage}
                  onChange={(e) => update("preferredStage", e.target.value)}
                >
                  <option>Idea Stage</option>
                  <option>Pre-seed</option>
                  <option>Seed Stage</option>
                  <option>Early Stage</option>
                  <option>Growth Stage</option>
                  <option>Established Business</option>
                  <option>Open to All Stages</option>
                </select>
              </label>

              <label className="text-sm text-slate-300 md:col-span-2">
                Preferred geography
                <input
                  className={`${inputClass} mt-2`}
                  placeholder="e.g. India, Odisha, Global"
                  value={profile.location}
                  onChange={(e) => update("location", e.target.value)}
                />
              </label>

              <label className="text-sm text-slate-300 md:col-span-2">
                What are you looking for in a business?
                <textarea
                  rows={4}
                  className={`${inputClass} mt-2 resize-none`}
                  placeholder="Describe your investment interests, expectations and goals..."
                  value={profile.investmentGoal}
                  onChange={(e) => update("investmentGoal", e.target.value)}
                />
              </label>
            </div>

            <button
              type="submit"
              className="mt-8 w-full rounded-xl bg-gradient-to-r from-blue-600 to-violet-600 px-6 py-4 text-sm font-bold tracking-wider transition hover:opacity-90"
            >
              SAVE INVESTOR PROFILE →
            </button>

            {saved && (
              <p className="mt-4 text-center text-sm text-emerald-400">
                ✓ Investor profile saved in this browser.
              </p>
            )}
          </form>

          <div className="space-y-5">
            <div className="rounded-3xl border border-blue-500/20 bg-gradient-to-br from-blue-950/60 to-violet-950/40 p-7">
              <p className="text-xs font-bold tracking-[0.25em] text-blue-300">
                YOUR NEXT STEP
              </p>
              <h3 className="mt-4 text-2xl font-semibold">
                Discover businesses worth believing in.
              </h3>
              <p className="mt-3 text-sm leading-7 text-slate-400">
                UDYAM is being designed to connect investor interests with
                founder opportunities through structured profiles and
                permission-based information sharing.
              </p>
            </div>

            <div className="rounded-3xl border border-white/10 bg-[#0b1022] p-7">
              <p className="text-xs font-bold tracking-[0.25em] text-violet-400">
                THE INVEST ECOSYSTEM
              </p>

              <div className="mt-6 space-y-5">
                {[
                  ["01", "SETU AI", "Investment intelligence and connections"],
                  ["02", "TEN SHARKS", "Ten specialised evaluation perspectives"],
                  ["03", "MASTER AI", "Final synthesis and decision support"],
                ].map(([number, title, description]) => (
                  <div key={number} className="flex gap-4">
                    <span className="text-sm font-bold text-blue-400">
                      {number}
                    </span>
                    <div>
                      <h4 className="text-sm font-bold">{title}</h4>
                      <p className="mt-1 text-xs leading-5 text-slate-500">
                        {description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-2xl border border-amber-500/20 bg-amber-500/5 p-5">
              <p className="text-xs font-bold tracking-wider text-amber-300">
                DEVELOPMENT STATUS
              </p>
              <p className="mt-2 text-sm leading-6 text-slate-400">
                Investor profiles currently save locally in this browser.
                Live founder discovery, matching and secure connections
                are planned next.
              </p>
            </div>
          </div>
        </div>
      </section>

      <footer className="border-t border-white/10 px-6 py-8 text-center text-xs tracking-widest text-slate-600">
        UDYAM · YOUR VOICE. YOUR BUSINESS. YOUR UDYAM.
      </footer>
    </main>
  );
}
