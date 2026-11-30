
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

type Evaluation = {
  shark: string;
  score: number;
  verdict: string;
  findings: string[];
  risks: string[];
  recommendations: string[];
};

type Report = {
  companySummary: string;
  evaluations: Evaluation[];
  overallObservations: string[];
  missingInformation: string[];
  disclaimer: string;
  createdAt: string;
};

const sharkDetails = [
  { name: "Market Shark", focus: "Market opportunity", icon: "◈" },
  { name: "Financial Shark", focus: "Financial health", icon: "₹" },
  { name: "Product Shark", focus: "Product strength", icon: "◇" },
  { name: "Customer Shark", focus: "Customer demand", icon: "◎" },
  { name: "Competition Shark", focus: "Competitive advantage", icon: "⚔" },
  { name: "Growth Shark", focus: "Scalability", icon: "↗" },
  { name: "Technology Shark", focus: "Innovation and technology", icon: "⌘" },
  { name: "Team Shark", focus: "Founder and team", icon: "♙" },
  { name: "Risk Shark", focus: "Business risks", icon: "△" },
  { name: "Investment Shark", focus: "Investment readiness", icon: "◉" },
];

export default function TenSharksPage() {
  const [profile, setProfile] = useState<Record<string, unknown> | null>(null);
  const [readiness, setReadiness] = useState<Record<string, unknown> | null>(null);
  const [report, setReport] = useState<Report | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [expanded, setExpanded] = useState<number | null>(0);

  useEffect(() => {
    try {
      const savedProfile = localStorage.getItem(
        "udyam_founder_investment_profile"
      );
      const savedReadiness = localStorage.getItem(
        "udyam_investment_readiness"
      );

      if (savedProfile) setProfile(JSON.parse(savedProfile));
      if (savedReadiness) setReadiness(JSON.parse(savedReadiness));

      const savedReport = localStorage.getItem("udyam_ten_sharks_report");
      if (savedReport) setReport(JSON.parse(savedReport));
    } catch {
      setError("Could not load your saved business information.");
    }
  }, []);

  async function runEvaluation() {
    if (!profile) {
      setError("Please create your Founder Investment Profile first.");
      return;
    }

    setLoading(true);
    setError("");
    setReport(null);

    try {
      const response = await fetch("/api/ten-sharks", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ profile, readiness }),
      });

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(data.error || "Evaluation could not be completed.");
      }

      setReport(data.report);
      localStorage.setItem(
        "udyam_ten_sharks_report",
        JSON.stringify(data.report)
      );
      setExpanded(0);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Something went wrong. Please try again."
      );
    } finally {
      setLoading(false);
    }
  }

  const averageScore = report
    ? Math.round(
        report.evaluations.reduce((sum, item) => sum + item.score, 0) /
          report.evaluations.length
      )
    : 0;

  function scoreLabel(score: number) {
    if (score >= 80) return "STRONG";
    if (score >= 60) return "PROMISING";
    if (score >= 40) return "NEEDS WORK";
    return "WEAK EVIDENCE";
  }

  return (
    <main className="min-h-screen bg-[#070916] text-white">
      <nav className="border-b border-white/10 bg-[#090d1d]/80 px-6 py-5 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between">
          <Link href="/" className="text-2xl font-black tracking-wider">
            <span className="text-blue-400">U</span>DYAM
          </Link>
          <Link
            href="/invest"
            className="text-sm text-gray-400 transition hover:text-white"
          >
            ← BACK TO INVEST
          </Link>
        </div>
      </nav>

      <section className="mx-auto max-w-7xl px-6 py-14">
        <div className="mb-12">
          <p className="mb-4 text-xs font-bold tracking-[0.35em] text-cyan-400">
            INVEST / INTELLIGENCE SYSTEM
          </p>

          <h1 className="text-4xl font-black tracking-tight md:text-6xl">
            TEN <span className="text-blue-400">SHARKS.</span>
            <br />
            TEN PERSPECTIVES.
          </h1>

          <p className="mt-5 max-w-2xl text-base leading-7 text-gray-400">
            Ten specialised investor perspectives examine your business,
            challenge its assumptions and identify what needs to improve
            before approaching investors.
          </p>
        </div>

        <div className="mb-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {sharkDetails.map((shark, index) => (
            <div
              key={shark.name}
              className="rounded-2xl border border-white/10 bg-[#0c1225] p-5 transition hover:border-blue-400/40"
            >
              <div className="mb-4 flex items-center justify-between">
                <span className="text-xs font-bold text-gray-500">
                  SHARK {String(index + 1).padStart(2, "0")}
                </span>
                <span className="text-2xl text-blue-400">{shark.icon}</span>
              </div>
              <h3 className="font-bold">{shark.name}</h3>
              <p className="mt-2 text-xs text-gray-500">{shark.focus}</p>
            </div>
          ))}
        </div>

        <div className="rounded-3xl border border-blue-400/20 bg-gradient-to-br from-blue-500/10 via-[#10152c] to-purple-500/10 p-7 md:p-10">
          <div className="flex flex-col justify-between gap-7 md:flex-row md:items-center">
            <div>
              <p className="text-xs font-bold tracking-[0.25em] text-blue-400">
                YOUR BUSINESS EVALUATION
              </p>
              <h2 className="mt-3 text-2xl font-bold">
                {profile?.businessName
                  ? String(profile.businessName)
                  : "Founder profile required"}
              </h2>
              <p className="mt-2 max-w-xl text-sm leading-6 text-gray-400">
                {profile
                  ? "Your saved founder profile will be evaluated by all ten specialised perspectives."
                  : "Complete your Founder Investment Profile before starting the evaluation."}
              </p>
            </div>

            <button
              onClick={runEvaluation}
              disabled={loading || !profile}
              className="rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 px-8 py-4 text-sm font-bold tracking-wider shadow-lg shadow-blue-900/30 transition hover:scale-[1.02] disabled:cursor-not-allowed disabled:opacity-50"
            >
              {loading ? "SHARKS ARE EVALUATING..." : "START EVALUATION →"}
            </button>
          </div>

          {loading && (
            <div className="mt-8 rounded-xl border border-blue-400/20 bg-black/20 p-5">
              <div className="mb-3 flex items-center justify-between text-sm">
                <span className="text-blue-300">
                  TEN SHARKS PANEL IS THINKING
                </span>
                <span className="text-gray-500">AI analysis</span>
              </div>
              <div className="h-1.5 overflow-hidden rounded-full bg-white/10">
                <div className="h-full w-2/3 animate-pulse rounded-full bg-blue-500" />
              </div>
              <p className="mt-3 text-xs text-gray-500">
                This may take a little time while your local AI model prepares
                the ten evaluations. Please keep this page open.
              </p>
            </div>
          )}

          {error && (
            <div className="mt-6 rounded-xl border border-red-400/20 bg-red-500/10 p-4 text-sm text-red-300">
              {error}
              {!profile && (
                <div className="mt-3">
                  <Link
                    href="/invest/founder"
                    className="font-bold text-white underline"
                  >
                    Complete Founder Profile →
                  </Link>
                </div>
              )}
            </div>
          )}
        </div>

        {report && (
          <section className="mt-12">
            <div className="mb-8 flex flex-col justify-between gap-5 md:flex-row md:items-end">
              <div>
                <p className="text-xs font-bold tracking-[0.3em] text-cyan-400">
                  EVALUATION COMPLETE
                </p>
                <h2 className="mt-3 text-3xl font-black">
                  THE SHARKS HAVE SPOKEN.
                </h2>
                <p className="mt-3 max-w-2xl text-sm leading-6 text-gray-400">
                  {report.companySummary}
                </p>
              </div>

              <div className="rounded-2xl border border-blue-400/20 bg-blue-500/10 px-8 py-5 text-center">
                <p className="text-xs tracking-widest text-gray-400">
                  PANEL AVERAGE
                </p>
                <p className="mt-1 text-5xl font-black text-blue-400">
                  {averageScore}
                  <span className="text-xl text-gray-500">/100</span>
                </p>
                <p className="mt-2 text-xs font-bold text-gray-300">
                  {scoreLabel(averageScore)}
                </p>
              </div>
            </div>

            <div className="mb-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
              {report.evaluations.map((evaluation, index) => (
                <button
                  key={`${evaluation.shark}-${index}`}
                  onClick={() =>
                    setExpanded(expanded === index ? null : index)
                  }
                  className={`rounded-2xl border p-5 text-left transition ${
                    expanded === index
                      ? "border-blue-400/60 bg-blue-500/10"
                      : "border-white/10 bg-[#0c1225] hover:border-white/30"
                  }`}
                >
                  <p className="text-xs text-gray-500">
                    SHARK {String(index + 1).padStart(2, "0")}
                  </p>
                  <p className="mt-3 text-sm font-bold">
                    {evaluation.shark}
                  </p>
                  <p className="mt-4 text-3xl font-black text-blue-400">
                    {evaluation.score}
                  </p>
                  <p className="mt-1 text-[10px] tracking-wider text-gray-500">
                    {scoreLabel(evaluation.score)}
                  </p>
                </button>
              ))}
            </div>

            {expanded !== null && report.evaluations[expanded] && (
              <div className="rounded-3xl border border-blue-400/20 bg-[#0c1225] p-7 md:p-9">
                <div className="flex flex-col justify-between gap-4 md:flex-row">
                  <div>
                    <p className="text-xs font-bold tracking-widest text-blue-400">
                      SPECIALIST EVALUATION
                    </p>
                    <h3 className="mt-2 text-2xl font-black">
                      {report.evaluations[expanded].shark}
                    </h3>
                  </div>
                  <div className="text-4xl font-black text-blue-400">
                    {report.evaluations[expanded].score}/100
                  </div>
                </div>

                <p className="mt-5 border-l-2 border-blue-400 pl-4 text-sm leading-7 text-gray-300">
                  {report.evaluations[expanded].verdict}
                </p>

                <div className="mt-8 grid gap-8 md:grid-cols-3">
                  <div>
                    <h4 className="mb-4 text-sm font-bold text-emerald-400">
                      KEY FINDINGS
                    </h4>
                    <ul className="space-y-3">
                      {report.evaluations[expanded].findings.map(
                        (item, index) => (
                          <li
                            key={index}
                            className="text-sm leading-6 text-gray-400"
                          >
                            <span className="mr-2 text-emerald-400">✓</span>
                            {item}
                          </li>
                        )
                      )}
                    </ul>
                  </div>

                  <div>
                    <h4 className="mb-4 text-sm font-bold text-red-400">
                      RISKS IDENTIFIED
                    </h4>
                    <ul className="space-y-3">
                      {report.evaluations[expanded].risks.map(
                        (item, index) => (
                          <li
                            key={index}
                            className="text-sm leading-6 text-gray-400"
                          >
                            <span className="mr-2 text-red-400">!</span>
                            {item}
                          </li>
                        )
                      )}
                    </ul>
                  </div>

                  <div>
                    <h4 className="mb-4 text-sm font-bold text-blue-400">
                      RECOMMENDATIONS
                    </h4>
                    <ul className="space-y-3">
                      {report.evaluations[expanded].recommendations.map(
                        (item, index) => (
                          <li
                            key={index}
                            className="text-sm leading-6 text-gray-400"
                          >
                            <span className="mr-2 text-blue-400">→</span>
                            {item}
                          </li>
                        )
                      )}
                    </ul>
                  </div>
                </div>

                <div className="mt-8 flex flex-wrap gap-3">
                  <button
                    onClick={() =>
                      setExpanded(
                        (expanded + 1) % report.evaluations.length
                      )
                    }
                    className="rounded-lg border border-white/10 px-5 py-3 text-xs font-bold text-gray-300 transition hover:border-blue-400/50"
                  >
                    NEXT SHARK →
                  </button>
                  <button
                    onClick={() =>
                      setExpanded(
                        (expanded - 1 + report.evaluations.length) %
                          report.evaluations.length
                      )
                    }
                    className="rounded-lg border border-white/10 px-5 py-3 text-xs font-bold text-gray-300 transition hover:border-blue-400/50"
                  >
                    ← PREVIOUS SHARK
                  </button>
                </div>
              </div>
            )}

            <div className="mt-8 grid gap-6 md:grid-cols-2">
              <div className="rounded-2xl border border-white/10 bg-[#0c1225] p-7">
                <h3 className="font-bold text-blue-400">
                  PANEL OBSERVATIONS
                </h3>
                <ul className="mt-5 space-y-3">
                  {report.overallObservations.map((item, index) => (
                    <li
                      key={index}
                      className="text-sm leading-6 text-gray-400"
                    >
                      • {item}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-2xl border border-white/10 bg-[#0c1225] p-7">
                <h3 className="font-bold text-amber-400">
                  INFORMATION STILL NEEDED
                </h3>
                <ul className="mt-5 space-y-3">
                  {report.missingInformation.map((item, index) => (
                    <li
                      key={index}
                      className="text-sm leading-6 text-gray-400"
                    >
                      • {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <p className="mt-6 rounded-xl border border-white/10 bg-white/[0.03] p-5 text-xs leading-6 text-gray-500">
              {report.disclaimer}
            </p>

            <p className="mt-3 text-right text-xs text-gray-600">
              Generated {new Date(report.createdAt).toLocaleString("en-IN")}
            </p>
          </section>
        )}

        <div className="mt-12 flex flex-wrap gap-4">
          <Link
            href="/invest/founder"
            className="rounded-xl border border-white/10 px-6 py-4 text-sm font-bold text-gray-300 transition hover:border-blue-400/50"
          >
            EDIT FOUNDER PROFILE
          </Link>
          <Link
            href="/invest/setu"
            className="rounded-xl border border-white/10 px-6 py-4 text-sm font-bold text-gray-300 transition hover:border-blue-400/50"
          >
            TALK TO SETU AI →
          </Link>
        </div>
      </section>

      <footer className="border-t border-white/10 bg-[#050713] px-6 py-8 text-center text-xs tracking-widest text-gray-600">
        UDYAM · TEN SHARKS · INVESTMENT INTELLIGENCE
      </footer>
    </main>
  );
}
