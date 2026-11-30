
"use client";

import { useMemo, useState } from "react";
import Link from "next/link";

type Founder = {
  id: number;
  name: string;
  business: string;
  industry: string;
  stage: string;
  location: string;
  funding: string;
  description: string;
  tags: string[];
};

const demoFounders: Founder[] = [
  {
    id: 1,
    name: "Aarav Sharma",
    business: "AgriConnect",
    industry: "Agriculture",
    stage: "Seed Stage",
    location: "Odisha, India",
    funding: "₹25 lakh – ₹50 lakh",
    description:
      "A technology-driven platform helping farmers access markets, services and better business opportunities.",
    tags: ["Agritech", "Rural Innovation", "Technology"],
  },
  {
    id: 2,
    name: "Ananya Das",
    business: "MedBridge",
    industry: "Healthcare",
    stage: "Early Stage",
    location: "Bengaluru, India",
    funding: "₹50 lakh – ₹1 crore",
    description:
      "Building accessible digital healthcare solutions for underserved communities.",
    tags: ["Healthtech", "Digital Health", "Impact"],
  },
  {
    id: 3,
    name: "Rohan Verma",
    business: "GreenLoop",
    industry: "Clean Energy",
    stage: "Pre-seed",
    location: "Pune, India",
    funding: "₹10 lakh – ₹25 lakh",
    description:
      "Developing practical solutions for sustainable energy and resource efficiency.",
    tags: ["Climate", "Sustainability", "Innovation"],
  },
  {
    id: 4,
    name: "Meera Patel",
    business: "SkillSpring",
    industry: "Education",
    stage: "Growth Stage",
    location: "Ahmedabad, India",
    funding: "₹1 crore – ₹2 crore",
    description:
      "Connecting learners with practical skills and employment-focused learning opportunities.",
    tags: ["Edtech", "Skills", "Employment"],
  },
];

const industries = [
  "All Industries",
  "Agriculture",
  "Healthcare",
  "Clean Energy",
  "Education",
];

const stages = [
  "All Stages",
  "Idea Stage",
  "Pre-seed",
  "Seed Stage",
  "Early Stage",
  "Growth Stage",
];

export default function DiscoverPage() {
  const [industry, setIndustry] = useState("All Industries");
  const [stage, setStage] = useState("All Stages");
  const [search, setSearch] = useState("");
  const [selected, setSelected] = useState<Founder | null>(null);

  const filteredFounders = useMemo(() => {
    return demoFounders.filter((founder) => {
      const matchesIndustry =
        industry === "All Industries" || founder.industry === industry;

      const matchesStage =
        stage === "All Stages" || founder.stage === stage;

      const term = search.toLowerCase();

      const matchesSearch =
        !term ||
        founder.business.toLowerCase().includes(term) ||
        founder.industry.toLowerCase().includes(term) ||
        founder.location.toLowerCase().includes(term) ||
        founder.description.toLowerCase().includes(term);

      return matchesIndustry && matchesStage && matchesSearch;
    });
  }, [industry, stage, search]);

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
          className="text-sm text-slate-400 hover:text-white"
        >
          ← Back to INVEST
        </Link>
      </nav>

      <section className="mx-auto max-w-7xl px-6 py-16 md:px-12">
        <div className="mb-12">
          <p className="mb-4 text-xs font-bold tracking-[0.35em] text-blue-400">
            INVEST · FOUNDER DISCOVERY
          </p>

          <h1 className="max-w-4xl text-4xl font-bold leading-tight md:text-6xl">
            DISCOVER
            <span className="block bg-gradient-to-r from-blue-400 via-violet-400 to-purple-400 bg-clip-text text-transparent">
              WHAT'S NEXT.
            </span>
          </h1>

          <p className="mt-5 max-w-2xl leading-7 text-slate-400">
            Explore emerging businesses, understand their vision and
            discover opportunities that align with your investment interests.
          </p>
        </div>

        <div className="mb-8 rounded-2xl border border-amber-500/20 bg-amber-500/5 p-5">
          <p className="text-xs font-bold tracking-widest text-amber-300">
            DEMONSTRATION DATA
          </p>
          <p className="mt-2 text-sm leading-6 text-slate-400">
            These founder profiles are fictional examples to demonstrate
            the discovery experience. They are not real businesses,
            verified opportunities or live funding requests.
          </p>
        </div>

        <div className="mb-8 grid gap-4 rounded-3xl border border-white/10 bg-[#0b1022] p-5 md:grid-cols-3">
          <div>
            <label className="mb-2 block text-xs font-bold tracking-wider text-slate-400">
              SEARCH BUSINESSES
            </label>
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search business or location..."
              className="w-full rounded-xl border border-white/10 bg-[#070916] px-4 py-3 text-sm outline-none focus:border-blue-500"
            />
          </div>

          <div>
            <label className="mb-2 block text-xs font-bold tracking-wider text-slate-400">
              INDUSTRY
            </label>
            <select
              value={industry}
              onChange={(e) => setIndustry(e.target.value)}
              className="w-full rounded-xl border border-white/10 bg-[#070916] px-4 py-3 text-sm outline-none focus:border-blue-500"
            >
              {industries.map((item) => (
                <option key={item}>{item}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="mb-2 block text-xs font-bold tracking-wider text-slate-400">
              BUSINESS STAGE
            </label>
            <select
              value={stage}
              onChange={(e) => setStage(e.target.value)}
              className="w-full rounded-xl border border-white/10 bg-[#070916] px-4 py-3 text-sm outline-none focus:border-blue-500"
            >
              {stages.map((item) => (
                <option key={item}>{item}</option>
              ))}
            </select>
          </div>
        </div>

        <div className="mb-6 flex items-center justify-between">
          <h2 className="text-xl font-semibold">Founder opportunities</h2>
          <span className="text-xs text-slate-500">
            {filteredFounders.length} demo profiles
          </span>
        </div>

        <div className="grid gap-5 md:grid-cols-2">
          {filteredFounders.map((founder) => (
            <article
              key={founder.id}
              className="rounded-3xl border border-white/10 bg-[#0b1022] p-7 transition hover:border-blue-500/40"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-xs font-bold tracking-widest text-blue-400">
                    {founder.industry.toUpperCase()}
                  </p>
                  <h3 className="mt-3 text-2xl font-bold">
                    {founder.business}
                  </h3>
                  <p className="mt-1 text-sm text-slate-500">
                    Founded by {founder.name}
                  </p>
                </div>

                <span className="rounded-full border border-violet-500/30 bg-violet-500/10 px-3 py-1 text-xs text-violet-300">
                  {founder.stage}
                </span>
              </div>

              <p className="mt-5 text-sm leading-7 text-slate-400">
                {founder.description}
              </p>

              <div className="mt-5 flex flex-wrap gap-2">
                {founder.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-lg border border-white/10 px-3 py-1.5 text-xs text-slate-400"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <div className="mt-6 grid grid-cols-2 gap-4 border-t border-white/10 pt-5">
                <div>
                  <p className="text-xs text-slate-500">Funding sought</p>
                  <p className="mt-1 text-sm font-semibold">
                    {founder.funding}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-slate-500">Location</p>
                  <p className="mt-1 text-sm font-semibold">
                    {founder.location}
                  </p>
                </div>
              </div>

              <button
                onClick={() => setSelected(founder)}
                className="mt-6 w-full rounded-xl border border-blue-500/40 bg-blue-500/10 px-5 py-3 text-sm font-bold text-blue-300 transition hover:bg-blue-500/20"
              >
                VIEW OPPORTUNITY →
              </button>
            </article>
          ))}
        </div>

        {filteredFounders.length === 0 && (
          <div className="rounded-3xl border border-white/10 bg-[#0b1022] py-16 text-center">
            <h3 className="text-xl font-semibold">No matching businesses</h3>
            <p className="mt-2 text-sm text-slate-500">
              Try changing your search or filters.
            </p>
          </div>
        )}

        <div className="mt-12 rounded-3xl border border-violet-500/20 bg-gradient-to-br from-violet-950/40 to-blue-950/30 p-8 md:p-10">
          <p className="text-xs font-bold tracking-[0.3em] text-violet-300">
            POWERED BY THE INVEST VISION
          </p>
          <h2 className="mt-4 text-3xl font-bold">
            Better discovery. Better connections.
          </h2>
          <p className="mt-3 max-w-2xl text-sm leading-7 text-slate-400">
            SETU AI will help interpret investment interests and founder
            information. Future matching will respect founder consent and
            information-sharing permissions.
          </p>
          <Link
            href="/invest/setu"
            className="mt-7 inline-flex rounded-xl bg-gradient-to-r from-blue-600 to-violet-600 px-6 py-3 text-sm font-bold"
          >
            EXPLORE SETU AI →
          </Link>
        </div>
      </section>

      {selected && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-5 backdrop-blur-sm">
          <div className="w-full max-w-xl rounded-3xl border border-white/10 bg-[#0b1022] p-7 shadow-2xl">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-xs font-bold tracking-widest text-blue-400">
                  DEMO OPPORTUNITY
                </p>
                <h2 className="mt-2 text-3xl font-bold">
                  {selected.business}
                </h2>
              </div>

              <button
                onClick={() => setSelected(null)}
                className="rounded-lg border border-white/10 px-3 py-2 text-slate-400 hover:text-white"
              >
                ✕
              </button>
            </div>

            <p className="mt-4 text-sm leading-7 text-slate-400">
              {selected.description}
            </p>

            <div className="mt-6 space-y-4 border-t border-white/10 pt-5 text-sm">
              <p>
                <span className="text-slate-500">Founder: </span>
                {selected.name}
              </p>
              <p>
                <span className="text-slate-500">Industry: </span>
                {selected.industry}
              </p>
              <p>
                <span className="text-slate-500">Stage: </span>
                {selected.stage}
              </p>
              <p>
                <span className="text-slate-500">Funding sought: </span>
                {selected.funding}
              </p>
              <p>
                <span className="text-slate-500">Location: </span>
                {selected.location}
              </p>
            </div>

            <p className="mt-6 rounded-xl border border-amber-500/20 bg-amber-500/5 p-4 text-xs leading-6 text-amber-200/80">
              This is a fictional demonstration profile. Contact and
              investment actions are not enabled.
            </p>

            <button
              onClick={() => setSelected(null)}
              className="mt-5 w-full rounded-xl bg-gradient-to-r from-blue-600 to-violet-600 px-5 py-3 text-sm font-bold"
            >
              CLOSE PROFILE
            </button>
          </div>
        </div>
      )}

      <footer className="border-t border-white/10 px-6 py-8 text-center text-xs tracking-widest text-slate-600">
        UDYAM · YOUR VOICE. YOUR BUSINESS. YOUR UDYAM.
      </footer>
    </main>
  );
}
    