
"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";

type Report = {
  report: {
    sales: number | null;
    expenses: number | null;
    customers: number | null;
    targetSales: number | null;
    goalAchieved: boolean | null;
    challenge: string;
    wins: string;
  };
  score: number | null;
  provisional: boolean;
  observation: string;
  mistakes: string[];
  actions: string[];
  createdAt: string;
};

type SpeechRecognitionInstance = {
  lang: string;
  continuous: boolean;
  interimResults: boolean;
  onresult: ((event: any) => void) | null;
  onerror: ((event: any) => void) | null;
  onend: (() => void) | null;
  start: () => void;
  stop: () => void;
};

declare global {
  interface Window {
    SpeechRecognition?: new () => SpeechRecognitionInstance;
    webkitSpeechRecognition?: new () => SpeechRecognitionInstance;
  }
}

export default function DailyPulsePage() {
  const [listening, setListening] = useState(false);
  const [busy, setBusy] = useState(false);
  const [transcript, setTranscript] = useState("");
  const [status, setStatus] = useState("READY FOR YOUR DAILY CHECK-IN");
  const [result, setResult] = useState<Report | null>(null);
  const [history, setHistory] = useState<Report[]>([]);

  const recognitionRef = useRef<SpeechRecognitionInstance | null>(null);
  const transcriptRef = useRef("");

  useEffect(() => {
    const saved = localStorage.getItem("kuber_daily_pulse_history");

    if (saved) {
      try {
        setHistory(JSON.parse(saved));
      } catch {
        localStorage.removeItem("kuber_daily_pulse_history");
      }
    }
  }, []);

  function speak(text: string) {
    if (!("speechSynthesis" in window)) return;

    window.speechSynthesis.cancel();

    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = "en-IN";
    utterance.rate = 0.95;

    window.speechSynthesis.speak(utterance);
  }

  async function analyseFeedback(text: string) {
    if (!text.trim()) {
      setStatus("I DID NOT HEAR ANY FEEDBACK. TRY AGAIN.");
      setBusy(false);
      return;
    }

    setBusy(true);
    setStatus("KUBER IS ANALYSING YOUR BUSINESS DAY...");

    try {
      const response = await fetch("/api/kuber-pulse", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ transcript: text }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Analysis failed.");
      }

      const report: Report = data;

      setResult(report);

      const updated = [report, ...history].slice(0, 30);

      setHistory(updated);

      localStorage.setItem(
        "kuber_daily_pulse_history",
        JSON.stringify(updated)
      );

      setStatus("YOUR DAILY BUSINESS REPORT IS READY.");

      const spoken =
        report.score === null
          ? "Your feedback has been analysed, but there is not enough information to calculate your business scale yet."
          : `Your daily business scale is ${report.score} out of 100. ${
              report.observation || "Let's keep improving."
            }`;

      speak(spoken);
    } catch (error) {
      setStatus(
        error instanceof Error ? error.message : "Something went wrong."
      );
    } finally {
      setBusy(false);
    }
  }

  function startListening() {
    const Speech =
      window.SpeechRecognition || window.webkitSpeechRecognition;

    if (!Speech) {
      setStatus("VOICE RECOGNITION IS NOT SUPPORTED. PLEASE USE CHROME.");
      return;
    }

    transcriptRef.current = "";
    setTranscript("");
    setResult(null);

    const recognition = new Speech();

    recognition.lang = "en-IN";
    recognition.continuous = true;
    recognition.interimResults = true;

    recognition.onresult = (event: any) => {
      let finalText = "";
      let interimText = "";

      for (let i = event.resultIndex; i < event.results.length; i++) {
        const text = event.results[i][0].transcript;

        if (event.results[i].isFinal) {
          finalText += text + " ";
        } else {
          interimText += text;
        }
      }

      if (finalText) {
        transcriptRef.current += finalText;
      }

      setTranscript(transcriptRef.current + interimText);
    };

    recognition.onerror = () => {
      setListening(false);
      setStatus("VOICE INPUT INTERRUPTED. PLEASE TRY AGAIN.");
    };

    recognition.onend = () => {
      setListening(false);

      if (transcriptRef.current.trim()) {
        setTranscript(transcriptRef.current.trim());
        analyseFeedback(transcriptRef.current.trim());
      } else {
        setStatus("NO FEEDBACK CAPTURED. PLEASE TRY AGAIN.");
      }
    };

    recognitionRef.current = recognition;

    setListening(true);
    setStatus("LISTENING TO YOUR DAILY BUSINESS UPDATE...");

    recognition.start();
  }

  function stopListening() {
    recognitionRef.current?.stop();
  }

  return (
    <main className="min-h-screen bg-[#070916] text-white">

      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute -left-40 top-20 h-96 w-96 rounded-full bg-blue-600/10 blur-[130px]" />
        <div className="absolute -right-40 top-60 h-96 w-96 rounded-full bg-violet-600/10 blur-[130px]" />
      </div>

      <div className="relative mx-auto max-w-6xl px-6">

        <nav className="flex h-20 items-center justify-between border-b border-white/10">

          <Link href="/" className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500 to-violet-600 font-black">
              U
            </div>

            <span className="font-bold tracking-[0.2em]">
              UDYAM
            </span>
          </Link>

          <Link
            href="/expand"
            className="text-sm text-white/50 hover:text-white"
          >
            ← EXPAND
          </Link>

        </nav>

        <section className="py-12">

          <p className="text-xs font-bold tracking-[0.25em] text-blue-300">
            KUBER AI · DAILY PERFORMANCE INTELLIGENCE
          </p>

          <h1 className="mt-4 text-4xl font-bold sm:text-6xl">
            DAILY{" "}
            <span className="bg-gradient-to-r from-blue-400 to-violet-400 bg-clip-text text-transparent">
              PULSE.
            </span>
          </h1>

          <p className="mt-4 max-w-2xl leading-7 text-white/50">
            Every business day tells a story. Share yours with KUBER.
            Understand your performance, recognise mistakes and plan
            a smarter comeback for tomorrow.
          </p>

        </section>

        <section className="rounded-3xl border border-white/10 bg-gradient-to-br from-[#111a35] to-[#17112e] p-7 text-center sm:p-12">

          <div className="text-xs font-bold tracking-[0.25em] text-violet-300">
            YOUR DAILY VOICE CHECK-IN
          </div>

          <h2 className="mt-4 text-2xl font-bold">
            How did your business perform today?
          </h2>

          <p className="mx-auto mt-3 max-w-xl text-sm leading-7 text-white/45">
            Tell KUBER about your sales, expenses, customers, targets,
            achievements and challenges. Speak naturally.
          </p>

          <button
            onClick={listening ? stopListening : startListening}
            disabled={busy}
            className={`mx-auto mt-9 flex h-24 w-24 items-center justify-center rounded-full text-3xl shadow-[0_0_60px_rgba(79,70,229,0.25)] transition ${
              listening
                ? "animate-pulse bg-red-500"
                : "bg-gradient-to-br from-blue-600 to-violet-600 hover:scale-105"
            } disabled:cursor-not-allowed disabled:opacity-50`}
          >
            {busy ? "…" : listening ? "■" : "🎙"}
          </button>

          <p className="mt-6 text-xs font-bold tracking-[0.15em] text-blue-200">
            {status}
          </p>

          {listening && (
            <p className="mt-3 text-xs text-white/40">
              Tap the button again when you have finished speaking.
            </p>
          )}

          {transcript && (
            <div className="mt-8 rounded-2xl border border-white/10 bg-black/20 p-5 text-left">

              <p className="text-xs font-bold tracking-widest text-white/40">
                YOUR VOICE TRANSCRIPT
              </p>

              <p className="mt-3 text-sm leading-7 text-white/80">
                {transcript}
              </p>

            </div>
          )}

        </section>

        {result && (
          <section className="mt-8 space-y-6">

            <div className="rounded-3xl border border-white/10 bg-[#10152a] p-7">

              <div className="flex flex-wrap items-center justify-between gap-3">

                <p className="text-xs font-bold tracking-[0.2em] text-blue-300">
                  YOUR BUSINESS SCALE
                </p>

                <span className="rounded-full border border-white/10 px-3 py-1 text-[10px] text-white/50">
                  {result.provisional ? "PROVISIONAL SCORE" : "DAILY SCORE"}
                </span>

              </div>

              <div className="mt-5 flex items-end gap-2">

                <span className="text-6xl font-bold">
                  {result.score === null ? "—" : result.score}
                </span>

                <span className="pb-2 text-white/40">
                  / 100
                </span>

              </div>

              <div className="mt-5 h-2 overflow-hidden rounded-full bg-white/10">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-blue-500 to-violet-500"
                  style={{ width: `${result.score ?? 0}%` }}
                />
              </div>

              <p className="mt-4 text-sm leading-7 text-white/60">
                {result.observation || "Your daily feedback has been recorded."}
              </p>

              {result.provisional && (
                <p className="mt-3 text-xs text-amber-300/80">
                  Some information is missing. This score uses only the
                  available metrics and is not a complete assessment.
                </p>
              )}

            </div>

            <div className="grid gap-4 sm:grid-cols-3">

              {[
                ["SALES", result.report.sales],
                ["EXPENSES", result.report.expenses],
                ["CUSTOMERS", result.report.customers],
              ].map(([label, value]) => (

                <div
                  key={String(label)}
                  className="rounded-2xl border border-white/10 bg-[#10152a] p-5"
                >

                  <p className="text-xs tracking-widest text-white/40">
                    {label}
                  </p>

                  <p className="mt-3 text-2xl font-bold">
                    {value === null ? "Not reported" : value}
                  </p>

                </div>

              ))}

            </div>

            <div className="grid gap-5 md:grid-cols-2">

              <div className="rounded-3xl border border-red-400/20 bg-[#151323] p-7">

                <p className="text-xs font-bold tracking-widest text-red-300">
                  MISTAKES & WARNING SIGNS
                </p>

                {result.mistakes.length ? (
                  <ul className="mt-5 space-y-3 text-sm leading-6 text-white/70">
                    {result.mistakes.map((item, i) => (
                      <li key={i}>• {item}</li>
                    ))}
                  </ul>
                ) : (
                  <p className="mt-5 text-sm text-white/40">
                    No specific mistakes were identified from the information
                    provided.
                  </p>
                )}

              </div>

              <div className="rounded-3xl border border-emerald-400/20 bg-[#101b20] p-7">

                <p className="text-xs font-bold tracking-widest text-emerald-300">
                  YOUR STRATEGIC COMEBACK
                </p>

                {result.actions.length ? (
                  <ul className="mt-5 space-y-3 text-sm leading-6 text-white/70">
                    {result.actions.map((item, i) => (
                      <li key={i}>→ {item}</li>
                    ))}
                  </ul>
                ) : (
                  <p className="mt-5 text-sm text-white/40">
                    Share more details to receive specific recommendations.
                  </p>
                )}

              </div>

            </div>

          </section>
        )}

        <section className="py-14">

          <div className="flex items-center justify-between">

            <div>
              <p className="text-xs font-bold tracking-[0.2em] text-violet-300">
                YOUR JOURNEY
              </p>

              <h2 className="mt-2 text-2xl font-bold">
                Daily history
              </h2>
            </div>

            <span className="text-xs text-white/40">
              {history.length} saved reports
            </span>

          </div>

          <div className="mt-5 space-y-3">

            {history.length === 0 ? (

              <div className="rounded-2xl border border-white/10 bg-[#10152a] p-6 text-sm text-white/40">
                Your daily performance history will appear here after your
                first check-in.
              </div>

            ) : (

              history.map((item, index) => (

                <div
                  key={item.createdAt + index}
                  className="flex items-center justify-between gap-4 rounded-2xl border border-white/10 bg-[#10152a] p-5"
                >

                  <div>

                    <p className="text-sm font-semibold">
                      {new Date(item.createdAt).toLocaleDateString("en-IN", {
                        day: "numeric",
                        month: "short",
                        year: "numeric",
                      })}
                    </p>

                    <p className="mt-1 text-xs text-white/40">
                      {item.provisional ? "Provisional report" : "Daily report"}
                    </p>

                  </div>

                  <p className="text-2xl font-bold text-blue-300">
                    {item.score === null ? "—" : `${item.score}/100`}
                  </p>

                </div>

              ))

            )}

          </div>

        </section>

        {/* WEEKLY INTELLIGENCE */}

        <section className="mb-10 rounded-3xl border border-violet-400/20 bg-gradient-to-br from-violet-500/10 to-blue-500/10 p-7">

          <p className="text-xs font-bold tracking-[0.25em] text-violet-300">
            KUBER AI · WEEKLY INTELLIGENCE
          </p>

          <h2 className="mt-3 text-2xl font-bold">
            See the bigger picture.
          </h2>

          <p className="mt-2 max-w-xl text-sm leading-6 text-white/50">
            Discover recurring mistakes, performance trends and strategic
            priorities across your business reports.
          </p>

          <Link
            href="/expand/pulse/weekly"
            className="mt-6 inline-flex rounded-xl bg-violet-600 px-6 py-3 text-sm font-semibold transition hover:bg-violet-500"
          >
            Explore Weekly Intelligence →
          </Link>

        </section>

        <footer className="border-t border-white/10 py-8 text-center text-xs text-white/30">
          KUBER DAILY PULSE · POWERED BY UDYAM
        </footer>

      </div>
    </main>
  );
}
