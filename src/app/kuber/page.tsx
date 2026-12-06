
"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";

type Message = {
  role: "user" | "assistant";
  content: string;
};

type BusinessProfile = {
  currentPathway?: "BUILD" | "EXPAND" | "INVEST";
  monthlyRevenue?: { value: number; currency?: string; period?: "month" | "quarter" | "year"; recordedAt?: string; source?: "user" | "connected_source" | "verified_document" };
  revenueGrowthPercent?: number;
  activeCustomers?: number;
  fundingNeed?: { amount?: number; currency?: string; purpose?: string };
  businessName?: string;
  businessIdea?: string;
  industry?: string;
  location?: string;
  stage?: string;
  goal?: string;
  targetCustomers?: string;
  budget?: string;
};

type SpeechRecognitionResultLike = {
  isFinal: boolean;
  [index: number]: {
    transcript: string;
  };
};

type SpeechRecognitionEventLike = {
  resultIndex: number;
  results: ArrayLike<SpeechRecognitionResultLike>;
};

type SpeechRecognitionLike = {
  lang: string;
  interimResults: boolean;
  continuous: boolean;
  onresult: ((event: any) => void) | null;
  onend: (() => void) | null;
  onerror: (() => void) | null;
  start: () => void;
  stop: () => void;
};

type JourneyRecommendation = {
  targetPathway: "BUILD" | "EXPAND" | "INVEST";
  reason: string;
  evidence: string[];
  missingInformation: string[];
  requiresUserConfirmation: true;
};

export default function KuberPage() {
  const [profile, setProfile] = useState<BusinessProfile | null>(null);
  const [journey, setJourney] = useState<JourneyRecommendation | null>(null);
  const [transitioning, setTransitioning] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [reply, setReply] = useState(
    "Your business journey starts here. I'm ready to guide you."
  );
  const [transcript, setTranscript] = useState("");
  const [status, setStatus] = useState("READY TO HELP");
  const [listening, setListening] = useState(false);
  const [busy, setBusy] = useState(false);

  const recognitionRef = useRef<SpeechRecognitionLike | null>(null);
  const messagesRef = useRef<Message[]>([]);
  const finalTranscriptRef = useRef("");

  useEffect(() => {
    let active = true;

    async function loadBusiness() {
      try {
        let handoff: any = null;
        const saved = sessionStorage.getItem("udyam_business_profile");
        if (saved) handoff = JSON.parse(saved);

        if (!handoff?.profile) {
          const response = await fetch("/api/business-profile", { cache: "no-store" });
          if (!response.ok) throw new Error("Could not load the saved business profile.");
          const data = await response.json();
          if (data.profile?.profile) {
            handoff = {
              pathway: data.profile.pathway,
              profile: data.profile.profile,
              messages: data.profile.onboarding_messages || [],
            };
            sessionStorage.setItem("udyam_business_profile", JSON.stringify(handoff));
          }
        }

        if (!handoff?.profile || !active) return;
        const businessProfile = handoff.profile;
        setProfile(businessProfile);

        fetch("/api/kuber-lifecycle", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ profile: businessProfile }),
        })
          .then((response) => response.json())
          .then((data) => {
            if (data.success && data.recommendation && active) setJourney(data.recommendation);
          })
          .catch((error) => console.error("KUBER journey check failed:", error));

        const name = businessProfile.businessName || businessProfile.businessIdea || "your business";
        const greeting: Message = {
          role: "assistant",
          content: `Welcome to KUBER AI. I've received your business profile for ${name}. I'm your dedicated business mentor. Let's build something meaningful together. What would you like to work on first?`,
        };

        messagesRef.current = [greeting];
        setMessages([greeting]);
        setReply(greeting.content);

        const conversationResponse = await fetch("/api/business-conversation?agent=KUBER", { cache: "no-store" });
        if (conversationResponse.ok) {
          const data = await conversationResponse.json();
          if (Array.isArray(data.messages) && data.messages.length && active) {
            messagesRef.current = data.messages;
            setMessages(data.messages);
            const lastAssistant = [...data.messages].reverse().find((item: Message) => item.role === "assistant");
            if (lastAssistant) setReply(lastAssistant.content);
          }
        }
      } catch (error) {
        console.error("KUBER profile load failed:", error);
        if (active) setStatus("PROFILE COULD NOT BE LOADED");
      }
    }

    void loadBusiness();
    return () => { active = false; };
  }, []);

  function acceptJourneyRecommendation() {
    if (!journey || !profile || transitioning) return;
    setTransitioning(true);
    const nextProfile = {
      ...profile,
      currentPathway: journey.targetPathway,
      pathway: journey.targetPathway,
      stage: journey.targetPathway === "EXPAND" ? "operating" : profile.stage,
    };
    try {
      const saved = sessionStorage.getItem("udyam_business_profile");
      const handoff = saved ? JSON.parse(saved) : {};
      sessionStorage.setItem("udyam_business_profile", JSON.stringify({ ...handoff, profile: nextProfile }));
      window.location.href = journey.targetPathway === "EXPAND" ? "/expand" : "/invest";
    } catch (error) {
      console.error("Could not save pathway transition:", error);
      setTransitioning(false);
    }
  }

  function speak(text: string) {
    if (!("speechSynthesis" in window)) return;

    window.speechSynthesis.cancel();

    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = "en-IN";
    utterance.rate = 1;
    utterance.pitch = 1;

    window.speechSynthesis.speak(utterance);
  }

  async function processVoice(text: string) {
    if (!text.trim() || busy || !profile) return;

    setBusy(true);
    setStatus("KUBER IS THINKING...");
    setTranscript(text);

    const nextMessages: Message[] = [
      ...messagesRef.current,
      { role: "user", content: text },
    ];

    messagesRef.current = nextMessages;
    setMessages(nextMessages);

    try {
      const response = await fetch("/api/kuber-ai", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          profile,
          messages: nextMessages,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "KUBER AI could not respond.");
      }

      const answer = data.reply;

      const updatedMessages: Message[] = [
        ...nextMessages,
        { role: "assistant", content: answer },
      ];

      messagesRef.current = updatedMessages;
      setMessages(updatedMessages);
      setReply(answer);
      setStatus("KUBER IS SPEAKING");

      void fetch("/api/business-conversation", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ agent: "KUBER", messages: updatedMessages }),
      }).then((response) => {
        if (!response.ok) console.warn("KUBER conversation was not persisted.");
      }).catch((error) => console.warn("KUBER conversation save failed:", error));

      speak(answer);
    } catch (error) {
      console.error(error);
      setReply(
        "I'm having trouble connecting to my intelligence system. Please try again."
      );
      setStatus("CONNECTION ERROR");
    } finally {
      setBusy(false);
    }
  }

  function startListening() {
    if (busy || listening) return;

    const speechWindow = window as unknown as {
      SpeechRecognition?: new () => SpeechRecognitionLike;
      webkitSpeechRecognition?: new () => SpeechRecognitionLike;
    };

    const SpeechRecognition =
      speechWindow.SpeechRecognition ||
      speechWindow.webkitSpeechRecognition;

    if (!SpeechRecognition) {
      setStatus("VOICE RECOGNITION NOT SUPPORTED");
      setReply("Please open UDYAM in Google Chrome to use voice features.");
      return;
    }

    window.speechSynthesis?.cancel();

    const recognition = new SpeechRecognition();

    recognition.lang = "en-IN";
    recognition.interimResults = true;
    recognition.continuous = false;

    finalTranscriptRef.current = "";
    setTranscript("");
    recognitionRef.current = recognition;

    recognition.onresult = (event: SpeechRecognitionEventLike) => {
      let interim = "";

      for (let i = event.resultIndex; i < event.results.length; i++) {
        const result = event.results[i];
        const words = result[0].transcript;

        if (result.isFinal) {
          finalTranscriptRef.current += words + " ";
        } else {
          interim += words;
        }
      }

      setTranscript(
        (finalTranscriptRef.current + interim).trim()
      );
    };

    recognition.onerror = () => {
      setListening(false);
      setStatus("VOICE INPUT ERROR");
    };

    recognition.onend = () => {
      setListening(false);

      const spokenText = finalTranscriptRef.current.trim();

      if (spokenText) {
        processVoice(spokenText);
      } else {
        setStatus("READY TO HELP");
      }
    };

    try {
      recognition.start();
      setListening(true);
      setStatus("LISTENING TO YOU...");
    } catch {
      setListening(false);
      setStatus("MICROPHONE COULD NOT START");
    }
  }

  if (!profile) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#070916] px-6 text-white">
        <div className="max-w-lg text-center">
          <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-600 to-violet-600 text-2xl font-black">
            K
          </div>

          <h1 className="text-3xl font-bold">KUBER AI</h1>

          <p className="mt-4 leading-7 text-white/50">
            Your business profile has not arrived yet.
            Complete your UDYAM onboarding first.
          </p>

          <Link
            href="/assistant"
            className="mt-8 inline-flex rounded-full bg-gradient-to-r from-blue-600 to-violet-600 px-7 py-3 font-semibold"
          >
            Start onboarding →
          </Link>
        </div>
      </main>
    );
  }

  const details = [
    ["BUSINESS", profile.businessName || profile.businessIdea],
    ["INDUSTRY", profile.industry],
    ["LOCATION", profile.location],
    ["STAGE", profile.stage],
    ["GOAL", profile.goal],
    ["CUSTOMERS", profile.targetCustomers],
    ["BUDGET", profile.budget],
  ].filter((item) => item[1]);

  return (
    <main className="min-h-screen overflow-hidden bg-[#070916] text-white">
      <div className="pointer-events-none fixed inset-0">
        <div className="absolute -left-40 top-20 h-96 w-96 rounded-full bg-blue-600/10 blur-[130px]" />
        <div className="absolute -right-40 top-60 h-96 w-96 rounded-full bg-violet-600/10 blur-[130px]" />
      </div>

      <div className="relative mx-auto max-w-7xl px-6">
        <nav className="flex h-20 items-center justify-between border-b border-white/10">
          <Link href="/" className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500 to-violet-600 font-black">
              U
            </div>
            <span className="text-lg font-bold tracking-[0.2em]">
              UDYAM
            </span>
          </Link>

          <Link
            href="/build"
            className="text-sm text-white/50 transition hover:text-white"
          >
            ← BUILD workspace
          </Link>
        </nav>

        <section className="grid gap-8 py-12 lg:grid-cols-[1fr_340px]">
          <div>
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-violet-400/20 bg-violet-500/10 px-4 py-2 text-[10px] font-bold tracking-[0.2em] text-violet-300">
              <span className="h-2 w-2 rounded-full bg-violet-400" />
              YOUR PERSONAL BUSINESS MENTOR
            </div>

            <h1 className="text-4xl font-bold tracking-tight sm:text-6xl">
              Meet{" "}
              <span className="bg-gradient-to-r from-blue-400 to-violet-400 bg-clip-text text-transparent">
                KUBER AI.
              </span>
            </h1>

            <p className="mt-5 max-w-xl leading-7 text-white/50">
              One mentor. Your entire business journey.
              Ask questions, explore opportunities and
              make smarter business decisions through your voice.
            </p>

            <div className="mt-10 overflow-hidden rounded-[2rem] border border-white/10 bg-gradient-to-br from-[#111a35] via-[#10132c] to-[#1c1234] p-7 shadow-[0_20px_100px_rgba(37,50,120,0.15)] sm:p-10">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs font-bold tracking-[0.25em] text-blue-300">
                    KUBER INTELLIGENCE
                  </p>
                  <h2 className="mt-2 text-2xl font-bold">
                    Your mentor is listening.
                  </h2>
                </div>

                <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-white/10 bg-white/5 text-xl">
                  ✦
                </div>
              </div>

              <div className="my-10 flex flex-col items-center">
                <button
                  onClick={startListening}
                  disabled={busy || listening}
                  aria-label="Start voice conversation with KUBER AI"
                  className={`relative flex h-32 w-32 items-center justify-center rounded-full bg-gradient-to-br from-blue-500 to-violet-600 text-4xl shadow-[0_0_70px_rgba(99,102,241,0.35)] transition duration-300 hover:scale-105 disabled:cursor-not-allowed disabled:opacity-70 ${
                    listening ? "animate-pulse scale-110" : ""
                  }`}
                >
                  🎙
                  {listening && (
                    <span className="absolute inset-[-12px] rounded-full border border-blue-400/50 animate-ping" />
                  )}
                </button>

                <p className="mt-6 text-xs font-bold tracking-[0.25em] text-blue-300">
                  {listening
                    ? "I'M LISTENING"
                    : busy
                    ? "THINKING..."
                    : "TAP TO SPEAK"}
                </p>

                <p className="mt-2 text-xs text-white/35">
                  Speak naturally. KUBER is here to help.
                </p>
              </div>

              <div className="rounded-2xl border border-white/10 bg-black/20 p-5">
                <div className="mb-3 flex items-center justify-between">
                  <span className="text-[10px] font-bold tracking-[0.2em] text-white/40">
                    YOUR VOICE · LIVE TRANSCRIPT
                  </span>
                  <span className="text-[10px] text-blue-300">
                    {listening ? "LIVE" : "VOICE INPUT"}
                  </span>
                </div>

                <p className="min-h-6 text-sm leading-6 text-white/70">
                  {transcript || "Your spoken words will appear here..."}
                </p>
              </div>

              <div className="mt-5 rounded-2xl border border-violet-400/15 bg-violet-500/5 p-5">
                <p className="mb-3 text-[10px] font-bold tracking-[0.2em] text-violet-300">
                  KUBER AI SAYS
                </p>

                <p className="text-sm leading-7 text-white/85">
                  {reply}
                </p>

                <div className="mt-4 flex items-center gap-2 text-[10px] font-bold tracking-widest text-white/35">
                  <span className="h-2 w-2 rounded-full bg-green-400" />
                  {status}
                </div>
              </div>
            </div>
          </div>

          <aside className="h-fit rounded-[2rem] border border-white/10 bg-[#0c1021]/80 p-7 backdrop-blur-xl">
            <p className="text-[10px] font-bold tracking-[0.25em] text-blue-300">
              YOUR BUSINESS DOSSIER
            </p>

            <h2 className="mt-3 text-2xl font-bold">
              Your journey.
            </h2>

            <p className="mt-2 text-sm leading-6 text-white/40">
              KUBER uses your onboarding information
              to make its guidance relevant to your business.
            </p>

            <div className="mt-8 space-y-5">
              {details.map(([label, value]) => (
                <div
                  key={label}
                  className="border-b border-white/10 pb-4 last:border-0"
                >
                  <p className="text-[9px] font-bold tracking-[0.2em] text-white/35">
                    {label}
                  </p>
                  <p className="mt-2 text-sm font-medium text-white/85">
                    {value}
                  </p>
                </div>
              ))}
            </div>

            {journey && (
              <div className="mt-7 rounded-2xl border border-blue-300/20 bg-blue-500/10 p-5">
                <p className="text-[10px] font-bold tracking-[0.2em] text-blue-200">KUBER'S NEXT-STEP RECOMMENDATION</p>
                <h3 className="mt-3 text-lg font-semibold">
                  {journey.targetPathway === "EXPAND" ? "Your business is ready for its next chapter." : "It may be time to explore investment."}
                </h3>
                <p className="mt-2 text-sm leading-6 text-white/65">{journey.reason}</p>
                {journey.evidence.length > 0 && (
                  <ul className="mt-3 list-disc space-y-1 pl-5 text-xs text-white/55">
                    {journey.evidence.map((item, index) => <li key={index}>{item}</li>)}
                  </ul>
                )}
                {journey.missingInformation.length > 0 && (
                  <div className="mt-3 rounded-xl bg-black/20 p-3">
                    <p className="text-[10px] font-bold tracking-wider text-amber-200">STILL TO CONFIRM</p>
                    <ul className="mt-2 list-disc space-y-1 pl-5 text-xs text-white/55">
                      {journey.missingInformation.map((item, index) => <li key={index}>{item}</li>)}
                    </ul>
                  </div>
                )}
                <button onClick={acceptJourneyRecommendation} disabled={transitioning} className="mt-5 rounded-full bg-gradient-to-r from-blue-600 to-violet-600 px-5 py-3 text-sm font-semibold transition hover:opacity-90 disabled:opacity-60">
                  {transitioning ? "Preparing your workspace..." : `Continue to ${journey.targetPathway} →`}
                </button>
                <p className="mt-2 text-[10px] text-white/35">You stay in control. KUBER only changes your pathway after you confirm.</p>
              </div>
            )}

            <div className="mt-6 rounded-2xl bg-gradient-to-br from-blue-500/10 to-violet-500/10 p-5">
              <p className="text-sm font-semibold">
                Built around your ambition.
              </p>
              <p className="mt-2 text-xs leading-6 text-white/45">
                Your business information stays in this
                prototype&apos;s browser session. It is not
                yet stored in a permanent database.
              </p>
            </div>
          </aside>
        </section>

        <footer className="border-t border-white/10 py-8 text-center text-xs text-white/30">
          UDYAM · YOUR VOICE. YOUR BUSINESS. YOUR UDYAM.
        </footer>
      </div>
    </main>
  );
}
