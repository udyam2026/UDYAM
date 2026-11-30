
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

type FounderProfile = {
  founderName: string;
  businessName: string;
  industry: string;
  location: string;
  stage: string;
  description: string;
  revenue: string;
  fundingNeeded: string;
  fundingPurpose: string;
  website: string;
  allowDiscovery: boolean;
  allowFinancialSharing: boolean;
};

const initialProfile: FounderProfile = {
  founderName: "",
  businessName: "",
  industry: "",
  location: "",
  stage: "Idea Stage",
  description: "",
  revenue: "",
  fundingNeeded: "",
  fundingPurpose: "",
  website: "",
  allowDiscovery: false,
  allowFinancialSharing: false,
};

const inputClass =
  "mt-2 w-full rounded-xl border border-white/10 bg-[#070916] px-4 py-3 text-sm text-white outline-none placeholder:text-slate-600 focus:border-blue-500";

export default function FounderProfilePage() {
  const [profile, setProfile] = useState<FounderProfile>(initialProfile);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    try {
      const stored = localStorage.getItem("udyam_founder_investment_profile");
      if (stored) {
        setProfile({ ...initialProfile, ...JSON.parse(stored) });
        setSaved(true);
      }
    } catch {
      localStorage.removeItem("udyam_founder_investment_profile");
    }
  }, []);

  function update<K extends keyof FounderProfile>(
    field: K,
    value: FounderProfile[K]
  ) {
    setProfile((current) => ({ ...current, [field]: value }));
    setSaved(false);
  }

  function saveProfile(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    localStorage.setItem(
      "udyam_founder_investment_profile",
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

        <Link href="/invest" className="text-sm text-slate-400 hover:text-white">
          ← Back to INVEST
        </Link>
      </nav>

      <section className="mx-auto max-w-5xl px-6 py-16 md:px-12">
        <p className="text-xs font-bold tracking-[0.35em] text-blue-400">
          INVEST · FOUNDER ONBOARDING
        </p>

        <h1 className="mt-4 text-4xl font-bold leading-tight md:text-6xl">
          YOUR BUSINESS.
          <span className="block bg-gradient-to-r from-blue-400 to-violet-400 bg-clip-text text-transparent">
            YOUR NEXT CHAPTER.
          </span>
        </h1>

        <p className="mt-5 max-w-2xl text-sm leading-7 text-slate-400">
          Create your founder investment profile. Organise your business
          information and decide what you are comfortable sharing with
          potential investors.
        </p>

        <form
          onSubmit={saveProfile}
          className="mt-10 space-y-8 rounded-3xl border border-white/10 bg-[#0b1022] p-6 md:p-9"
        >
          <div>
            <p className="text-xs font-bold tracking-[0.25em] text-blue-400">
              01 · FOUNDER IDENTITY
            </p>
            <h2 className="mt-2 text-2xl font-semibold">About you</h2>

            <div className="mt-6 grid gap-5 md:grid-cols-2">
              <label className="text-sm text-slate-300">
                Founder name
                <input
                  required
                  className={inputClass}
                  placeholder="Your full name"
                  value={profile.founderName}
                  onChange={(e) => update("founderName", e.target.value)}
                />
              </label>

              <label className="text-sm text-slate-300">
                Business name
                <input
                  required
                  className={inputClass}
                  placeholder="Your business name"
                  value={profile.businessName}
                  onChange={(e) => update("businessName", e.target.value)}
                />
              </label>

              <label className="text-sm text-slate-300">
                Industry
                <input
                  required
                  className={inputClass}
                  placeholder="e.g. Agriculture, Technology"
                  value={profile.industry}
                  onChange={(e) => update("industry", e.target.value)}
                />
              </label>

              <label className="text-sm text-slate-300">
                Business location
                <input
                  required
                  className={inputClass}
                  placeholder="City, State"
                  value={profile.location}
                  onChange={(e) => update("location", e.target.value)}
                />
              </label>
            </div>
          </div>

          <div className="border-t border-white/10 pt-8">
            <p className="text-xs font-bold tracking-[0.25em] text-blue-400">
              02 · BUSINESS OVERVIEW
            </p>
            <h2 className="mt-2 text-2xl font-semibold">Your business</h2>

            <div className="mt-6 space-y-5">
              <label className="block text-sm text-slate-300">
                Current business stage
                <select
                  className={inputClass}
                  value={profile.stage}
                  onChange={(e) => update("stage", e.target.value)}
                >
                  <option>Idea Stage</option>
                  <option>Pre-seed</option>
                  <option>Seed Stage</option>
                  <option>Early Stage</option>
                  <option>Growth Stage</option>
                  <option>Established Business</option>
                </select>
              </label>

              <label className="block text-sm text-slate-300">
                Describe your business and what makes it valuable
                <textarea
                  required
                  rows={5}
                  className={`${inputClass} resize-none`}
                  placeholder="Explain the problem you solve, your solution and your customers..."
                  value={profile.description}
                  onChange={(e) => update("description", e.target.value)}
                />
              </label>

              <label className="block text-sm text-slate-300">
                Current revenue status
                <select
                  className={inputClass}
                  value={profile.revenue}
                  onChange={(e) => update("revenue", e.target.value)}
                >
                  <option value="">Select revenue status</option>
                  <option>Pre-revenue</option>
                  <option>Below ₹1 lakh per month</option>
                  <option>₹1 lakh – ₹5 lakh per month</option>
                  <option>₹5 lakh – ₹20 lakh per month</option>
                  <option>Above ₹20 lakh per month</option>
                  <option>Prefer not to disclose</option>
                </select>
              </label>

              <label className="block text-sm text-slate-300">
                Business website (optional)
                <input
                  className={inputClass}
                  placeholder="https://yourbusiness.com"
                  value={profile.website}
                  onChange={(e) => update("website", e.target.value)}
                />
              </label>
            </div>
          </div>

          <div className="border-t border-white/10 pt-8">
            <p className="text-xs font-bold tracking-[0.25em] text-violet-400">
              03 · FUNDING REQUIREMENT
            </p>
            <h2 className="mt-2 text-2xl font-semibold">What are you raising?</h2>

            <div className="mt-6 grid gap-5 md:grid-cols-2">
              <label className="text-sm text-slate-300">
                Funding required
                <select
                  required
                  className={inputClass}
                  value={profile.fundingNeeded}
                  onChange={(e) => update("fundingNeeded", e.target.value)}
                >
                  <option value="">Select funding requirement</option>
                  <option>Below ₹5 lakh</option>
                  <option>₹5 lakh – ₹25 lakh</option>
                  <option>₹25 lakh – ₹1 crore</option>
                  <option>₹1 crore – ₹5 crore</option>
                  <option>₹5 crore – ₹10 crore</option>
                  <option>Above ₹10 crore</option>
                  <option>Still determining</option>
                </select>
              </label>

              <label className="text-sm text-slate-300">
                Primary use of funding
                <select
                  required
                  className={inputClass}
                  value={profile.fundingPurpose}
                  onChange={(e) => update("fundingPurpose", e.target.value)}
                >
                  <option value="">Select funding purpose</option>
                  <option>Product development</option>
                  <option>Marketing and sales</option>
                  <option>Hiring and team expansion</option>
                  <option>Operations and infrastructure</option>
                  <option>Research and development</option>
                  <option>Business expansion</option>
                  <option>Working capital</option>
                  <option>Multiple purposes</option>
                </select>
              </label>
            </div>
          </div>

          <div className="border-t border-white/10 pt-8">
            <p className="text-xs font-bold tracking-[0.25em] text-violet-400">
              04 · INFORMATION PERMISSIONS
            </p>
            <h2 className="mt-2 text-2xl font-semibold">
              You control what you share
            </h2>

            <p className="mt-3 text-sm leading-6 text-slate-400">
              These preferences are saved locally in this prototype.
              They do not publish your information or grant anyone access
              to your records.
            </p>

            <div className="mt-6 space-y-5">
              <label className="flex cursor-pointer items-start gap-3 rounded-2xl border border-white/10 bg-[#070916] p-5">
                <input
                  type="checkbox"
                  checked={profile.allowDiscovery}
                  onChange={(e) => update("allowDiscovery", e.target.checked)}
                  className="mt-1 h-4 w-4 accent-blue-500"
                />
                <span>
                  <span className="block text-sm font-semibold">
                    Allow my business profile to appear in investor discovery
                  </span>
                  <span className="mt-1 block text-xs leading-5 text-slate-500">
                    Indicates your preference for being discoverable.
                    No live publication occurs in this prototype.
                  </span>
                </span>
              </label>

              <label className="flex cursor-pointer items-start gap-3 rounded-2xl border border-white/10 bg-[#070916] p-5">
                <input
                  type="checkbox"
                  checked={profile.allowFinancialSharing}
                  onChange={(e) =>
                    update("allowFinancialSharing", e.target.checked)
                  }
                  className="mt-1 h-4 w-4 accent-blue-500"
                />
                <span>
                  <span className="block text-sm font-semibold">
                    I may choose to share financial information with selected investors
                  </span>
                  <span className="mt-1 block text-xs leading-5 text-slate-500">
                    This records your preference only. It does not upload
                    or disclose financial documents.
                  </span>
                </span>
              </label>
            </div>
          </div>

          <button
            type="submit"
            className="w-full rounded-xl bg-gradient-to-r from-blue-600 to-violet-600 px-6 py-4 text-sm font-bold tracking-wider transition hover:opacity-90"
          >
            SAVE FOUNDER PROFILE →
          </button>

          {saved && (
            <p className="text-center text-sm text-emerald-400">
              ✓ Founder profile saved in this browser.
            </p>
          )}
        </form>

        <div className="mt-8 rounded-2xl border border-amber-500/20 bg-amber-500/5 p-5">
          <p className="text-xs font-bold tracking-widest text-amber-300">
            PROTOTYPE NOTICE
          </p>
          <p className="mt-2 text-sm leading-6 text-slate-400">
            This profile is stored only in your current browser.
            Secure accounts, cloud storage, investor access controls
            and document permissions will be implemented separately.
          </p>
        </div>

        <div className="mt-8 flex flex-wrap gap-4">
          <Link
            href="/invest/readiness"
            className="rounded-xl border border-white/10 px-5 py-3 text-sm text-slate-300 hover:border-blue-500/50"
          >
            FUNDING READINESS →
          </Link>
          <Link
            href="/invest/setu"
            className="rounded-xl border border-white/10 px-5 py-3 text-sm text-slate-300 hover:border-blue-500/50"
          >
            TALK TO SETU AI →
          </Link>
        </div>
      </section>

      <footer className="border-t border-white/10 px-6 py-8 text-center text-xs tracking-widest text-slate-600">
        UDYAM · YOUR VOICE. YOUR BUSINESS. YOUR UDYAM.
      </footer>
    </main>
  );
}
