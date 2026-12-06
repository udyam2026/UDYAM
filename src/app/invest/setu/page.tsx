
"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";

export default function SetuPage() {
  const [listening, setListening] = useState(false);
  const [transcript, setTranscript] = useState("");
  const [reply, setReply] = useState(
    "Hello, founder. I am SETU AI. Tell me about your business, your investment goals, or the challenges you are facing."
  );
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [messages, setMessages] = useState<{ role: "user" | "assistant"; content: string }[]>([]);

  const recognitionRef = useRef<any>(null);

  useEffect(() => {
    async function restoreBusinessProfile() {
      if (sessionStorage.getItem("udyam_business_profile")) return;
      try {
        const response = await fetch("/api/business-profile", { cache: "no-store" });
        if (response.ok) {
          const data = await response.json();
          if (data.profile?.profile) {
            sessionStorage.setItem("udyam_business_profile", JSON.stringify({
              pathway: data.profile.pathway,
              profile: data.profile.profile,
              messages: data.profile.onboarding_messages || [],
            }));
          }
        }
      } catch (loadError) {
        console.warn("Could not restore founder profile for SETU:", loadError);
      }
    }
    void restoreBusinessProfile();

    fetch("/api/business-conversation?agent=SETU", { cache: "no-store" })
      .then((response) => response.ok ? response.json() : null)
      .then((data) => {
        if (Array.isArray(data?.messages)) {
          setMessages(data.messages);
          const lastAssistant = [...data.messages].reverse().find((item: { role: string; content: string }) => item.role === "assistant");
          if (lastAssistant) setReply(lastAssistant.content);
        }
      })
      .catch((loadError) => console.warn("Could not restore SETU conversation:", loadError));

    return () => {
      recognitionRef.current?.stop();
      window.speechSynthesis?.cancel();
    };
  }, []);

  function speak(text: string) {
    if (!("speechSynthesis" in window)) return;

    window.speechSynthesis.cancel();

    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = "en-IN";
    utterance.rate = 0.95;
    utterance.pitch = 1;

    window.speechSynthesis.speak(utterance);
  }

  async function analyseVoice(text: string) {
    if (!text.trim()) return;

    setLoading(true);
    setError("");

    try {
      const nextMessages = [...messages, { role: "user" as const, content: text }];
      const response = await fetch("/api/setu-ai", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          message: text,
          messages: nextMessages,
          profile: sessionStorage.getItem("udyam_business_profile"),
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "SETU could not respond.");
      }

      const completedMessages = [...nextMessages, { role: "assistant" as const, content: data.reply }];
      setMessages(completedMessages);
      setReply(data.reply);
      speak(data.reply);
      void fetch("/api/business-conversation", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ agent: "SETU", messages: completedMessages }),
      }).then((saveResponse) => {
        if (!saveResponse.ok) console.warn("SETU conversation was not persisted.");
      }).catch((saveError) => console.warn("SETU conversation save failed:", saveError));
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "SETU could not connect to its intelligence system."
      );
    } finally {
      setLoading(false);
    }
  }

  function startListening() {
    setError("");

    const SpeechRecognition =
      (window as any).SpeechRecognition ||
      (window as any).webkitSpeechRecognition;

    if (!SpeechRecognition) {
      setError("Voice recognition is not supported. Please use Google Chrome.");
      return;
    }

    window.speechSynthesis?.cancel();

    const recognition = new SpeechRecognition();
    recognition.lang = "en-IN";
    recognition.continuous = false;
    recognition.interimResults = true;

    recognition.onstart = () => {
      setListening(true);
      setTranscript("");
    };

    recognition.onresult = (event: any) => {
      let finalText = "";
      let interimText = "";

      for (let i = event.resultIndex; i < event.results.length; i++) {
        const text = event.results[i][0].transcript;

        if (event.results[i].isFinal) {
          finalText += text;
        } else {
          interimText += text;
        }
      }

      setTranscript((previous) =>
        finalText ? previous + " " + finalText : previous
      );

      if (interimText) {
        setTranscript((previous) => {
          const stable = previous.trim();
          return stable ? `${stable} ${interimText}` : interimText;
        });
      }
    };

    recognition.onerror = (event: any) => {
      setListening(false);
      setError(`Microphone error: ${event.error}`);
    };

    recognition.onend = () => {
      setListening(false);

      // Send the completed voice transcript for analysis.
      const capturedText = recognitionRef.current?.capturedText;

      if (capturedText?.trim()) {
        analyseVoice(capturedText.trim());
      }
    };

    recognitionRef.current = recognition;
    recognitionRef.current.capturedText = "";

    recognition.addEventListener("result", (event: any) => {
      let text = "";

      for (let i = 0; i < event.results.length; i++) {
        if (event.results[i].isFinal) {
          text += event.results[i][0].transcript + " ";
        }
      }

      recognitionRef.current.capturedText = text;
    });

    recognition.start();
  }

  function stopListening() {
    recognitionRef.current?.stop();
  }

  return (
    <main className="relative min-h-screen overflow-hidden bg-[#070916] text-white">
      <div className="pointer-events-none fixed inset-0">
        <div className="absolute -top-40 left-1/3 h-[450px] w-[450px] rounded-full bg-blue-600/10 blur-[140px]" />
        <div className="absolute right-[-150px] top-[35%] h-[400px] w-[400px] rounded-full bg-violet-600/10 blur-[140px]" />
      </div>

      <div className="relative z-10">
        <nav className="flex h-20 items-center justify-between border-b border-white/[0.07] px-6 md:px-12">
          <Link href="/invest" className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500 to-violet-600 font-black">
              U
            </div>
            <span className="text-xl font-black tracking-[0.18em]">
              UDYAM
            </span>
          </Link>

          <Link
            href="/invest"
            className="text-sm text-slate-400 transition hover:text-white"
          >
            ← INVEST
          </Link>
        </nav>

        <section className="mx-auto max-w-6xl px-6 py-16 md:px-12">
          <div className="text-center">
            <p className="text-xs font-bold tracking-[0.3em] text-blue-400">
              INVESTMENT INTELLIGENCE / SETU
            </p>

            <h1 className="mt-5 text-5xl font-black tracking-tight md:text-7xl">
              MEET{" "}
              <span className="bg-gradient-to-r from-blue-400 via-violet-400 to-purple-400 bg-clip-text text-transparent">
                SETU AI.
              </span>
            </h1>

            <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-slate-400 md:text-base">
              Your bridge between business ambition and investment
              opportunities. Speak to SETU about your funding journey.
            </p>
          </div>

          <div className="mx-auto mt-14 max-w-3xl rounded-[2rem] border border-blue-400/20 bg-gradient-to-b from-blue-950/30 to-[#0a0d1d] p-7 md:p-12">
            <div className="flex flex-col items-center text-center">
              <div className="relative flex h-36 w-36 items-center justify-center rounded-full border border-blue-400/30 bg-blue-500/10 shadow-[0_0_100px_rgba(59,130,246,0.15)]">
                {listening && (
                  <div className="absolute inset-[-12px] animate-ping rounded-full border border-blue-400/30" />
                )}

                <div className="flex h-24 w-24 items-center justify-center rounded-full bg-gradient-to-br from-blue-500 to-violet-600 text-5xl font-black shadow-2xl">
                  S
                </div>
              </div>

              <p className="mt-7 text-xs font-bold tracking-[0.25em] text-blue-300">
                SETU AI · INVESTMENT ADVISOR
              </p>

              <h2 className="mt-3 text-xl font-black">
                {listening
                  ? "LISTENING TO YOU"
                  : loading
                    ? "ANALYSING YOUR REQUEST"
                    : "READY TO GUIDE YOU"}
              </h2>

              <p className="mt-3 max-w-md text-sm leading-7 text-slate-400">
                {listening
                  ? "Speak naturally. SETU is listening."
                  : loading
                    ? "SETU is thinking through your investment question."
                    : "Press the microphone and tell SETU what you want to achieve."}
              </p>

              <button
                type="button"
                onClick={listening ? stopListening : startListening}
                disabled={loading}
                className={`mt-9 flex h-20 w-20 items-center justify-center rounded-full text-3xl shadow-xl transition hover:scale-105 disabled:cursor-not-allowed disabled:opacity-40 ${
                  listening
                    ? "bg-red-500 shadow-red-500/30"
                    : "bg-gradient-to-br from-blue-500 to-violet-600 shadow-blue-500/30"
                }`}
                aria-label={listening ? "Stop recording" : "Start recording"}
              >
                {listening ? "■" : "🎙"}
              </button>

              <p className="mt-4 text-[10px] font-bold tracking-[0.2em] text-slate-500">
                {listening ? "TAP TO FINISH" : "VOICE INPUT ONLY"}
              </p>
            </div>

            <div className="mt-12 border-t border-white/[0.08] pt-8">
              <p className="text-xs font-bold tracking-[0.2em] text-blue-400">
                YOUR VOICE · LIVE TRANSCRIPT
              </p>

              <div className="mt-4 min-h-20 rounded-xl border border-white/[0.07] bg-black/20 p-5 text-sm leading-7 text-slate-300">
                {transcript || (
                  <span className="text-slate-600">
                    Your spoken words will appear here...
                  </span>
                )}
              </div>

              <p className="mt-7 text-xs font-bold tracking-[0.2em] text-violet-400">
                SETU AI SAYS
              </p>

              <div className="mt-4 min-h-24 rounded-xl border border-violet-400/10 bg-violet-500/[0.04] p-5 text-sm leading-7 text-slate-200">
                {loading ? "SETU is analysing..." : reply}
              </div>

              {error && (
                <p className="mt-4 text-sm text-red-400">{error}</p>
              )}
            </div>
          </div>

          <div className="mt-10 grid gap-5 md:grid-cols-3">
            <Link
              href="/invest/readiness"
              className="rounded-2xl border border-white/[0.08] bg-white/[0.025] p-6 transition hover:border-blue-400/30"
            >
              <span className="text-2xl text-blue-400">◈</span>
              <h3 className="mt-4 font-black">FUNDING READINESS</h3>
              <p className="mt-2 text-xs leading-6 text-slate-500">
                Assess how prepared your business is for investment.
              </p>
            </Link>

            <div className="rounded-2xl border border-white/[0.08] bg-white/[0.025] p-6">
              <span className="text-2xl text-violet-400">◎</span>
              <h3 className="mt-4 font-black">TEN SHARKS</h3>
              <p className="mt-2 text-xs leading-6 text-slate-500">
                Ten specialised investor perspectives. Coming in a future
                development stage.
              </p>
            </div>

            <div className="rounded-2xl border border-white/[0.08] bg-white/[0.025] p-6">
              <span className="text-2xl text-emerald-400">✳</span>
              <h3 className="mt-4 font-black">MASTER AI</h3>
              <p className="mt-2 text-xs leading-6 text-slate-500">
                Final synthesis and investment decision support. Coming soon.
              </p>
            </div>
          </div>
        </section>

        <footer className="border-t border-white/[0.07] px-6 py-9 text-center">
          <p className="text-sm font-black tracking-[0.25em] text-slate-300">
            UDYAM
          </p>
          <p className="mt-3 text-xs text-slate-600">
            YOUR VOICE. YOUR BUSINESS. YOUR UDYAM.
          </p>
        </footer>
      </div>
    </main>
  );
}
