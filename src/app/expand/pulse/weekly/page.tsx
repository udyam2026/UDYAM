
"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";

type Report = {
  score?: number | null;
  report?: {
    sales?: number | null;
    expenses?: number | null;
    customers?: number | null;
    targetSales?: number | null;
    goalAchieved?: boolean | null;
    challenge?: string;
    wins?: string;
  };
  observation?: string;
  mistakes?: string[];
  actions?: string[];
  createdAt?: string;
  provisional?: boolean;
};

type Analysis = {
  headline: string;
  performance: string;
  trends: string[];
  recurringMistakes: string[];
  recommendationReview: string;
  opportunities: string[];
  risks: string[];
  nextWeekPriorities: string[];
  missingInformation: string[];
  closingAdvice: string;
};

export default function WeeklyIntelligence() {
  const [reports, setReports] = useState<Report[]>([]);
  const [analysis, setAnalysis] = useState<Analysis | null>(null);
  const [loading, setLoading] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    try {
      const saved = localStorage.getItem("kuber_daily_pulse_history");

      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) {
          setReports(parsed.slice(0, 7));
        }
      }
    } catch {
      setError("Could not read your saved business reports.");
    }

    setLoaded(true);
  }, []);

  const stats = useMemo(() => {
    const scores = reports
      .map((r) => r.score)
      .filter((s): s is number => typeof s === "number" && Number.isFinite(s));

    const average = scores.length
      ? Math.round(scores.reduce((a, b) => a + b, 0) / scores.length)
      : 0;

    const best = scores.length ? Math.max(...scores) : 0;
    const first = scores.length ? scores[scores.length - 1] : 0;
    const latest = scores.length ? scores[0] : 0;

    return {
      count: reports.length,
      average,
      best,
      difference: latest - first,
    };
  }, [reports]);

  async function generateAnalysis() {
    if (!reports.length) {
      setError("Record a Daily Pulse before generating weekly intelligence.");
      return;
    }

    setLoading(true);
    setError("");
    setAnalysis(null);

    try {
      const response = await fetch("/api/kuber-weekly", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ reports }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Weekly analysis failed.");
      }

      setAnalysis(data.analysis);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "KUBER could not complete the analysis."
      );
    } finally {
      setLoading(false);
    }
  }

  const money = (value: number) =>
    new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 0,
    }).format(value);

  const sales = reports.reduce(
    (sum, r) => sum + (Number(r.report?.sales) || 0),
    0
  );

  const expenses = reports.reduce(
    (sum, r) => sum + (Number(r.report?.expenses) || 0),
    0
  );

  return (
    <main className="min-h-screen bg-[#070916] text-white">
      <nav className="flex h-20 items-center justify-between border-b border-white/10 px-6 md:px-12">
        <Link href="/" className="flex items-center gap-3">
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500 to-violet-600 text-xl font-black">
            U
          </span>
          <span className="text-xl font-bold tracking-[0.2em]">UDYAM</span>
        </Link>

        <Link
          href="/expand/pulse"
          className="text-sm text-blue-300 hover:text-white"
        >
          ← Back to Daily Pulse
        </Link>
      </nav>

      <div className="mx-auto max-w-6xl px-6 py-12">
        <p className="text-xs font-bold tracking-[0.35em] text-violet-400">
          KUBER AI · BUSINESS INTELLIGENCE
        </p>

        <h1 className="mt-4 text-4xl font-black md:text-6xl">
          WEEKLY{" "}
          <span className="bg-gradient-to-r from-blue-400 to-violet-400 bg-clip-text text-transparent">
            INTELLIGENCE.
          </span>
        </h1>

        <p className="mt-4 max-w-2xl text-gray-400">
          KUBER looks beyond individual business days to identify patterns,
          understand challenges and build your next strategic move.
        </p>

        {!loaded ? (
          <p className="mt-12 text-gray-400">Loading your business records...</p>
        ) : reports.length === 0 ? (
          <section className="mt-12 rounded-3xl border border-white/10 bg-white/[0.03] p-8">
            <h2 className="text-2xl font-bold">
              Your first insight starts today.
            </h2>
            <p className="mt-3 text-gray-400">
              No Daily Pulse reports found. Submit a daily voice check-in to
              begin building your business intelligence.
            </p>
            <Link
              href="/expand/pulse"
              className="mt-6 inline-block rounded-xl bg-blue-600 px-6 py-3 font-semibold hover:bg-blue-500"
            >
              Record today's business pulse →
            </Link>
          </section>
        ) : (
          <>
            <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {[
                { label: "REPORTS ANALYSED", value: stats.count },
                { label: "AVERAGE SCORE", value: `${stats.average}/100` },
                { label: "BEST SCORE", value: `${stats.best}/100` },
                {
                  label: "SCORE MOVEMENT",
                  value: `${stats.difference > 0 ? "+" : ""}${stats.difference}`,
                },
              ].map((item) => (
                <div
                  key={item.label}
                  className="rounded-2xl border border-white/10 bg-white/[0.035] p-6"
                >
                  <p className="text-xs tracking-widest text-gray-500">
                    {item.label}
                  </p>
                  <p className="mt-3 text-3xl font-black">{item.value}</p>
                </div>
              ))}
            </div>

            <section className="mt-8 rounded-3xl border border-white/10 bg-white/[0.03] p-7">
              <p className="text-xs font-bold tracking-widest text-blue-300">
                BUSINESS SNAPSHOT
              </p>
              <div className="mt-5 grid gap-6 sm:grid-cols-2">
                <div>
                  <p className="text-sm text-gray-500">Reported sales</p>
                  <p className="mt-2 text-2xl font-bold">{money(sales)}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-500">Reported expenses</p>
                  <p className="mt-2 text-2xl font-bold">{money(expenses)}</p>
                </div>
              </div>
              <p className="mt-4 text-xs text-gray-500">
                Totals use the saved reports available in this browser.
              </p>
            </section>

            <section className="mt-8 rounded-3xl border border-violet-400/20 bg-gradient-to-br from-violet-500/10 to-blue-500/10 p-8">
              <p className="text-xs font-bold tracking-[0.25em] text-violet-300">
                YOUR LOCAL AI BUSINESS MENTOR
              </p>

              <h2 className="mt-3 text-2xl font-bold">
                Ask KUBER to analyse your week.
              </h2>

              <p className="mt-3 text-sm leading-7 text-gray-400">
                KUBER will compare your available reports, identify repeated
                challenges, review previous recommendations and suggest
                priorities for the coming week.
              </p>

              <button
                onClick={generateAnalysis}
                disabled={loading || reports.length === 0}
                className="mt-7 rounded-xl bg-gradient-to-r from-blue-600 to-violet-600 px-7 py-4 font-bold transition hover:scale-[1.02] disabled:cursor-not-allowed disabled:opacity-50"
              >
                {loading ? "KUBER IS THINKING..." : "GENERATE WEEKLY AI REVIEW →"}
              </button>

              {loading && (
                <p className="mt-4 text-sm text-blue-300">
                  Your local Qwen model is analysing the business reports.
                  This may take a little time.
                </p>
              )}

              {error && (
                <p className="mt-5 rounded-xl border border-red-400/20 bg-red-500/10 p-4 text-sm text-red-300">
                  {error}
                </p>
              )}
            </section>

            {analysis && (
              <section className="mt-10 space-y-6">
                <div className="rounded-3xl border border-blue-400/20 bg-[#10152a] p-8">
                  <p className="text-xs font-bold tracking-widest text-blue-300">
                    KUBER'S WEEKLY VERDICT
                  </p>
                  <h2 className="mt-4 text-3xl font-bold">
                    {analysis.headline}
                  </h2>
                  <p className="mt-4 leading-7 text-gray-300">
                    {analysis.performance}
                  </p>
                </div>

                {[
                  {
                    title: "Performance trends",
                    items: analysis.trends,
                    color: "text-blue-300",
                  },
                  {
                    title: "Recurring mistakes",
                    items: analysis.recurringMistakes,
                    color: "text-red-300",
                  },
                  {
                    title: "Growth opportunities",
                    items: analysis.opportunities,
                    color: "text-emerald-300",
                  },
                  {
                    title: "Business risks",
                    items: analysis.risks,
                    color: "text-amber-300",
                  },
                  {
                    title: "Priorities for next week",
                    items: analysis.nextWeekPriorities,
                    color: "text-violet-300",
                  },
                  {
                    title: "Information still needed",
                    items: analysis.missingInformation,
                    color: "text-gray-300",
                  },
                ].map((section) => (
                  <div
                    key={section.title}
                    className="rounded-3xl border border-white/10 bg-white/[0.03] p-7"
                  >
                    <h3 className={`text-xl font-bold ${section.color}`}>
                      {section.title}
                    </h3>
                    {section.items?.length ? (
                      <ul className="mt-5 space-y-3 text-sm leading-7 text-gray-300">
                        {section.items.map((item, index) => (
                          <li key={index}>• {item}</li>
                        ))}
                      </ul>
                    ) : (
                      <p className="mt-4 text-sm text-gray-500">
                        No information available.
                      </p>
                    )}
                  </div>
                ))}

                <div className="rounded-3xl border border-emerald-400/20 bg-[#101b20] p-7">
                  <p className="text-xs font-bold tracking-widest text-emerald-300">
                    REVIEW OF PREVIOUS RECOMMENDATIONS
                  </p>
                  <p className="mt-4 leading-7 text-gray-300">
                    {analysis.recommendationReview}
                  </p>
                </div>

                <div className="rounded-3xl border border-violet-400/20 bg-gradient-to-br from-violet-500/10 to-blue-500/10 p-8">
                  <p className="text-xs font-bold tracking-widest text-violet-300">
                    A MESSAGE FROM KUBER
                  </p>
                  <p className="mt-4 text-xl font-semibold leading-8">
                    {analysis.closingAdvice}
                  </p>
                </div>
              </section>
            )}
          </>
        )}
      </div>
    </main>
  );
}
