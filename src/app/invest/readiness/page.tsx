
"use client";

import { useState } from "react";
import Link from "next/link";

const questions = [
  {
    title: "BUSINESS MODEL",
    question: "How clearly have you defined your business model?",
    options: [
      "Still developing my idea",
      "I know what I sell and who I sell to",
      "I have a clear and tested business model",
      "My business model is proven and scalable",
    ],
  },
  {
    title: "REVENUE",
    question: "What is your current revenue situation?",
    options: [
      "No revenue yet",
      "Occasional sales",
      "Regular monthly revenue",
      "Consistent and growing revenue",
    ],
  },
  {
    title: "CUSTOMERS",
    question: "How would you describe your customer traction?",
    options: [
      "I have not acquired customers yet",
      "I have a few early customers",
      "I have recurring customers",
      "I have a growing and established customer base",
    ],
  },
  {
    title: "FINANCIAL RECORDS",
    question: "How well do you maintain financial records?",
    options: [
      "I do not maintain formal records yet",
      "I track basic income and expenses",
      "I maintain organised financial records",
      "I have structured financial statements and projections",
    ],
  },
  {
    title: "MARKET OPPORTUNITY",
    question: "How well do you understand your target market?",
    options: [
      "I am still researching",
      "I have identified my target customers",
      "I understand competitors and customer demand",
      "I have validated demand and a growth opportunity",
    ],
  },
  {
    title: "FUNDING REQUIREMENT",
    question: "How clearly have you defined your funding requirement?",
    options: [
      "I am unsure whether I need funding",
      "I have an approximate amount in mind",
      "I know how much I need and why",
      "I have a detailed funding plan and use of funds",
    ],
  },
  {
    title: "BUSINESS DOCUMENTATION",
    question: "How prepared are your business documents?",
    options: [
      "I have not prepared documents yet",
      "I have basic business information",
      "I have a business plan and supporting documents",
      "I have organised legal, financial and business documents",
    ],
  },
];

export default function ReadinessPage() {
  const [answers, setAnswers] = useState<number[]>(
    Array(questions.length).fill(-1)
  );

  const [businessName, setBusinessName] = useState("");
  const [industry, setIndustry] = useState("");
  const [fundingAmount, setFundingAmount] = useState("");
  const [stage, setStage] = useState("Early stage");

  const [result, setResult] = useState(false);
  const [analysis, setAnalysis] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const answered = answers.filter((answer) => answer !== -1).length;

  const totalScore = answers.reduce(
    (sum, answer) => sum + (answer === -1 ? 0 : answer + 1),
    0
  );

  const score = Math.round(
    (totalScore / (questions.length * 4)) * 100
  );

  function generateReport() {
    if (answered !== questions.length) return;

    const assessment = {
      businessName,
      industry,
      fundingAmount,
      stage,
      answers: questions.map((question, index) => ({
        category: question.title,
        answer: question.options[answers[index]],
        score: answers[index] + 1,
      })),
      score,
      createdAt: new Date().toISOString(),
    };

    localStorage.setItem(
      "udyam_investment_readiness",
      JSON.stringify(assessment)
    );

    setResult(true);
  }

  async function analyseWithSetu() {
    setLoading(true);
    setError("");
    setAnalysis("");

    try {
      const savedAssessment = localStorage.getItem(
        "udyam_investment_readiness"
      );

      if (!savedAssessment) {
        throw new Error("Assessment data not found. Please complete the assessment again.");
      }

      const assessment = JSON.parse(savedAssessment);

      const response = await fetch("/api/setu-readiness", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ assessment }),
      });

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(data.error || "SETU AI could not analyse your assessment.");
      }

      setAnalysis(data.analysis);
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

  const level =
    score >= 80
      ? "STRONG FOUNDATION"
      : score >= 60
        ? "DEVELOPING READINESS"
        : score >= 35
          ? "EARLY PREPARATION"
          : "FOUNDATION BUILDING";

  const recommendations = questions
    .map((question, index) => ({
      title: question.title,
      score: answers[index] + 1,
    }))
    .filter((item) => item.score <= 2)
    .map((item) => item.title);

  return (
    <main className="min-h-screen bg-[#070916] text-white">
      <nav className="flex h-20 items-center justify-between border-b border-white/[0.07] px-6 md:px-12">
        <Link href="/invest" className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500 to-violet-600 font-black">
            U
          </div>
          <span className="font-black tracking-[0.18em]">UDYAM</span>
        </Link>

        <Link
          href="/invest"
          className="text-sm text-slate-400 transition hover:text-white"
        >
          ← Back to INVEST
        </Link>
      </nav>

      <div className="mx-auto max-w-4xl px-6 py-16">
        <p className="text-xs font-bold tracking-[0.3em] text-blue-400">
          INVESTMENT INTELLIGENCE / 01
        </p>

        <h1 className="mt-5 text-4xl font-black md:text-6xl">
          FUNDING
          <br />
          <span className="bg-gradient-to-r from-blue-400 to-violet-400 bg-clip-text text-transparent">
            READINESS.
          </span>
        </h1>

        <p className="mt-6 max-w-2xl text-sm leading-7 text-slate-400">
          Understand where your business stands before approaching investors.
          Answer honestly. Your assessment is a starting point, not an
          investment guarantee.
        </p>

        {!result ? (
          <>
            <section className="mt-12 rounded-3xl border border-white/[0.08] bg-white/[0.025] p-6 md:p-8">
              <h2 className="text-lg font-black">YOUR BUSINESS PROFILE</h2>

              <p className="mt-2 text-xs text-slate-500">
                Tell us a little about your business.
              </p>

              <div className="mt-7 grid gap-5 md:grid-cols-2">
                <label className="text-xs font-bold tracking-wider text-slate-400">
                  BUSINESS NAME
                  <input
                    value={businessName}
                    onChange={(e) => setBusinessName(e.target.value)}
                    placeholder="Enter business name"
                    className="mt-3 w-full rounded-xl border border-white/10 bg-[#0b1022] px-4 py-4 text-sm text-white outline-none transition focus:border-blue-400"
                  />
                </label>

                <label className="text-xs font-bold tracking-wider text-slate-400">
                  INDUSTRY
                  <input
                    value={industry}
                    onChange={(e) => setIndustry(e.target.value)}
                    placeholder="e.g. Food, Technology, Retail"
                    className="mt-3 w-full rounded-xl border border-white/10 bg-[#0b1022] px-4 py-4 text-sm text-white outline-none transition focus:border-blue-400"
                  />
                </label>

                <label className="text-xs font-bold tracking-wider text-slate-400">
                  BUSINESS STAGE
                  <select
                    value={stage}
                    onChange={(e) => setStage(e.target.value)}
                    className="mt-3 w-full rounded-xl border border-white/10 bg-[#0b1022] px-4 py-4 text-sm text-white outline-none focus:border-blue-400"
                  >
                    <option>Idea stage</option>
                    <option>Early stage</option>
                    <option>Growth stage</option>
                    <option>Established business</option>
                  </select>
                </label>

                <label className="text-xs font-bold tracking-wider text-slate-400">
                  APPROXIMATE FUNDING NEEDED
                  <input
                    value={fundingAmount}
                    onChange={(e) => setFundingAmount(e.target.value)}
                    placeholder="e.g. ₹5,00,000 or Not sure"
                    className="mt-3 w-full rounded-xl border border-white/10 bg-[#0b1022] px-4 py-4 text-sm text-white outline-none focus:border-blue-400"
                  />
                </label>
              </div>
            </section>

            <div className="mt-12 flex items-center justify-between gap-4">
              <div>
                <p className="text-sm font-black">READINESS QUESTIONS</p>
                <p className="mt-1 text-xs text-slate-500">
                  {answered} of {questions.length} completed
                </p>
              </div>

              <span className="text-sm font-bold text-blue-400">
                {Math.round((answered / questions.length) * 100)}%
              </span>
            </div>

            <div className="mt-4 h-2 overflow-hidden rounded-full bg-white/10">
              <div
                className="h-full rounded-full bg-gradient-to-r from-blue-500 to-violet-500 transition-all"
                style={{
                  width: `${(answered / questions.length) * 100}%`,
                }}
              />
            </div>

            <div className="mt-8 space-y-5">
              {questions.map((question, index) => (
                <section
                  key={question.title}
                  className="rounded-3xl border border-white/[0.08] bg-white/[0.025] p-6 md:p-8"
                >
                  <p className="text-xs font-bold tracking-[0.2em] text-blue-400">
                    QUESTION 0{index + 1} / {question.title}
                  </p>

                  <h3 className="mt-4 text-lg font-bold leading-7">
                    {question.question}
                  </h3>

                  <div className="mt-6 grid gap-3">
                    {question.options.map((option, optionIndex) => (
                      <button
                        key={option}
                        type="button"
                        onClick={() =>
                          setAnswers((previous) =>
                            previous.map((value, i) =>
                              i === index ? optionIndex : value
                            )
                          )
                        }
                        className={`rounded-xl border px-4 py-4 text-left text-sm transition ${
                          answers[index] === optionIndex
                            ? "border-blue-400 bg-blue-500/15 text-white"
                            : "border-white/[0.08] bg-[#0b1022] text-slate-400 hover:border-white/20 hover:text-white"
                        }`}
                      >
                        <span className="mr-3 text-blue-400">
                          {String.fromCharCode(65 + optionIndex)}.
                        </span>
                        {option}
                      </button>
                    ))}
                  </div>
                </section>
              ))}
            </div>

            <button
              type="button"
              onClick={generateReport}
              disabled={answered !== questions.length}
              className="mt-8 w-full rounded-xl bg-gradient-to-r from-blue-600 to-violet-600 px-6 py-5 text-sm font-black tracking-wider transition hover:scale-[1.01] disabled:cursor-not-allowed disabled:opacity-40"
            >
              GENERATE MY READINESS REPORT →
            </button>

            <p className="mt-4 text-center text-xs text-slate-600">
              Complete all seven questions to generate your assessment.
            </p>
          </>
        ) : (
          <section className="mt-12">
            <div className="rounded-3xl border border-blue-400/20 bg-gradient-to-br from-blue-950/50 to-violet-950/30 p-8 md:p-12">
              <p className="text-xs font-bold tracking-[0.25em] text-blue-300">
                YOUR INITIAL ASSESSMENT
              </p>

              <h2 className="mt-5 text-2xl font-black md:text-3xl">
                {level}
              </h2>

              <div className="mt-8 flex items-end gap-3">
                <span className="text-7xl font-black text-white">
                  {score}
                </span>
                <span className="pb-3 text-sm text-slate-400">/ 100</span>
              </div>

              <div className="mt-5 h-3 overflow-hidden rounded-full bg-white/10">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-blue-400 to-violet-400"
                  style={{ width: `${score}%` }}
                />
              </div>

              <p className="mt-6 text-sm leading-7 text-slate-300">
                This preliminary score reflects your answers to the seven
                self-assessment categories. It is not a credit rating,
                investor endorsement or prediction of funding success.
              </p>
            </div>

            <div className="mt-6 rounded-3xl border border-white/10 bg-white/[0.025] p-8">
              <h3 className="text-lg font-black">AREAS TO STRENGTHEN</h3>

              {recommendations.length > 0 ? (
                <ul className="mt-5 space-y-3">
                  {recommendations.map((item) => (
                    <li
                      key={item}
                      className="flex items-center gap-3 text-sm text-slate-300"
                    >
                      <span className="text-amber-400">◆</span>
                      {item}
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="mt-4 text-sm leading-7 text-slate-400">
                  Your answers show a strong foundation across all assessed
                  categories. Continue validating your business with evidence.
                </p>
              )}
            </div>

            <div className="mt-6 rounded-3xl border border-blue-400/20 bg-white/[0.025] p-8">
              <p className="text-xs font-bold tracking-[0.25em] text-blue-400">
                SETU AI / INVESTMENT INTELLIGENCE
              </p>

              <h3 className="mt-3 text-xl font-black">
                Get your personalised analysis.
              </h3>

              <p className="mt-3 text-sm leading-7 text-slate-400">
                SETU AI will examine your answers, identify strengths and
                weaknesses, and suggest practical next steps before you
                approach investors.
              </p>

              <button
                type="button"
                onClick={analyseWithSetu}
                disabled={loading}
                className="mt-6 w-full rounded-xl bg-gradient-to-r from-blue-600 to-violet-600 px-6 py-5 text-sm font-black tracking-wider transition hover:scale-[1.01] disabled:cursor-wait disabled:opacity-50"
              >
                {loading
                  ? "SETU AI IS ANALYSING..."
                  : "ASK SETU AI TO ANALYSE MY BUSINESS →"}
              </button>

              {error && (
                <p className="mt-5 rounded-xl border border-red-400/20 bg-red-500/10 p-4 text-sm text-red-300">
                  {error}
                </p>
              )}

              {analysis && (
                <div className="mt-7 rounded-2xl border border-white/10 bg-[#0b1022] p-6">
                  <h4 className="text-sm font-black tracking-wider text-blue-300">
                    SETU AI ANALYSIS
                  </h4>

                  <div className="mt-5 whitespace-pre-wrap text-sm leading-8 text-slate-300">
                    {analysis}
                  </div>
                </div>
              )}
            </div>

            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              <Link
                href="/invest/setu"
                className="rounded-xl bg-gradient-to-r from-blue-600 to-violet-600 px-6 py-5 text-center text-sm font-black"
              >
                CONTINUE TO SETU AI →
              </Link>

              <Link
                href="/invest"
                className="rounded-xl border border-white/10 px-6 py-5 text-center text-sm font-bold text-slate-300 transition hover:bg-white/[0.05]"
              >
                BACK TO INVEST
              </Link>
            </div>
          </section>
        )}
      </div>
    </main>
  );
}
