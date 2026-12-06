
"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";

type SpeechResult = { transcript: string };

type RecognitionEvent = {
  results: ArrayLike<ArrayLike<SpeechResult>>;
};

type Recognition = {
  lang: string;
  continuous: boolean;
  interimResults: boolean;
  onresult: ((event: RecognitionEvent) => void) | null;
  onerror: (() => void) | null;
  onend: (() => void) | null;
  start: () => void;
  stop: () => void;
};

declare global {
  interface Window {
    SpeechRecognition?: new () => Recognition;
    webkitSpeechRecognition?: new () => Recognition;
  }
}

type Profile = {
  businessName?: string;
  businessIdea?: string;
  industry?: string;
  location?: string;
  stage?: string;
  goal?: string;
  targetCustomers?: string;
  budget?: string;
  preferredLanguage?: string;
};

type Message = {
  role: "user" | "assistant";
  content: string;
};

export default function AssistantPage() {
  const router = useRouter();

  const [listening, setListening] = useState(false);
  const [transcript, setTranscript] = useState("");
  const [reply, setReply] = useState(
    "Namaste! Tell me, are you starting a new business, growing an existing one, or exploring investments?"
  );
  const [status, setStatus] = useState("Ready to listen");
  const [messages, setMessages] = useState<Message[]>([]);
  const [profile, setProfile] = useState<Profile>({});
  const [busy, setBusy] = useState(false);

  const recognitionRef = useRef<Recognition | null>(null);
  const messagesRef = useRef<Message[]>([]);
  const finishedRef = useRef(false);

  function getSpeechLocale(language?: string) {
    const locales: Record<string, string> = {
      English: "en-IN", Hindi: "hi-IN", Odia: "or-IN", Bengali: "bn-IN",
      Tamil: "ta-IN", Telugu: "te-IN", Marathi: "mr-IN", Gujarati: "gu-IN",
      Kannada: "kn-IN", Malayalam: "ml-IN", Punjabi: "pa-IN", Assamese: "as-IN",
      Urdu: "ur-IN", Sanskrit: "sa-IN", Kashmiri: "ks-IN", Konkani: "kok-IN",
      Manipuri: "mni-IN", Nepali: "ne-IN", Bodo: "brx-IN", Dogri: "doi-IN",
      Maithili: "mai-IN", Santali: "sat-IN",
    };
    const selected = Object.keys(locales).find((key) => key.toLowerCase() === (language || "English").trim().toLowerCase());
    return locales[selected || "English"] || "en-IN";
  }

  function speak(text: string) {
    window.speechSynthesis.cancel();

    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = getSpeechLocale(profile.preferredLanguage);
    utterance.rate = 0.95;

    window.speechSynthesis.speak(utterance);
  }

  async function processVoice(text: string) {
    if (busy || finishedRef.current) return;

    setBusy(true);
    setStatus("UDYAM AI is understanding your business...");

    const updatedMessages: Message[] = [
      ...messagesRef.current,
      { role: "user", content: text },
    ];

    try {
      const response = await fetch("/api/udyam-ai", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: updatedMessages, profile }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "AI request failed");
      }

      const nextMessages: Message[] = [
        ...updatedMessages,
        { role: "assistant", content: data.reply },
      ];

      messagesRef.current = nextMessages;
      setMessages(nextMessages);
      setReply(data.reply);
      setProfile(data.profile || {});
      setStatus("Tap the microphone to continue");
      speak(data.reply);

      if (data.complete && ["BUILD", "EXPAND", "INVEST"].includes(data.pathway)) {
        finishedRef.current = true;

        const handoff = {
          pathway: data.pathway,
          profile: data.profile,
          messages: nextMessages,
          createdAt: new Date().toISOString(),
        };

        sessionStorage.setItem("udyam_business_profile", JSON.stringify(handoff));

        try {
          const saveResponse = await fetch("/api/business-profile", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(handoff),
          });
          if (!saveResponse.ok) {
            const saveError = await saveResponse.json().catch(() => ({}));
            console.warn("Business profile was not saved to Supabase:", saveError.error);
          }
        } catch (saveError) {
          console.warn("Business profile persistence is unavailable:", saveError);
        }

        setStatus("Your business profile is ready. Preparing your workspace...");

        window.setTimeout(() => {
          router.push(
            data.pathway === "EXPAND"
              ? "/expand"
              : data.pathway === "INVEST"
                ? "/invest"
                : "/build"
          );
        }, 2500);
      }
    } catch (error) {
      console.error(error);
      setStatus("Connection problem. Please try speaking again.");
    } finally {
      setBusy(false);
    }
  }

  function startListening() {
    const Speech =
      window.SpeechRecognition || window.webkitSpeechRecognition;

    if (!Speech) {
      setStatus("Speech recognition is not supported. Please use Chrome.");
      return;
    }

    if (busy || finishedRef.current) return;

    window.speechSynthesis.cancel();

    const recognition = new Speech();
    recognition.lang = getSpeechLocale(profile.preferredLanguage);
    recognition.continuous = false;
    recognition.interimResults = true;

    recognition.onresult = (event) => {
      let finalText = "";

      for (let i = 0; i < event.results.length; i++) {
        finalText += event.results[i][0].transcript;
      }

      setTranscript(finalText);
    };

    recognition.onerror = () => {
      setListening(false);
      setStatus("Microphone issue. Please try again.");
    };

    recognition.onend = () => {
      setListening(false);

      setTranscript((current) => {
        if (current.trim()) {
          void processVoice(current.trim());
        }
        return current;
      });
    };

    recognitionRef.current = recognition;
    setTranscript("");
    setListening(true);
    setStatus("Listening to your voice...");
    recognition.start();
  }

  useEffect(() => {
    let active = true;

    async function restoreProfile() {
      try {
        const response = await fetch("/api/business-profile", { cache: "no-store" });
        if (response.ok) {
          const data = await response.json();
          const saved = data.profile;
          if (saved?.profile && active) {
            setProfile(saved.profile);
            sessionStorage.setItem("udyam_business_profile", JSON.stringify({
              pathway: saved.pathway || "BUILD",
              profile: saved.profile,
              messages: saved.onboarding_messages || [],
            }));
            const priorMessages = Array.isArray(saved.onboarding_messages) ? saved.onboarding_messages : [];
            messagesRef.current = priorMessages;
            setMessages(priorMessages);
            setReply("Welcome back. I've brought your business details forward, so you won't need to repeat what you've already told me. Let's continue.");
            speak("Welcome back to UDYAM. I've brought your business details forward. Let's continue from where you left off.");
            return;
          }
        }
      } catch (error) {
        console.warn("Could not restore saved UDYAM profile:", error);
      }

      if (active) {
        speak("Namaste! Welcome to UDYAM. I will first understand your business journey. Are you starting a business, growing an existing one, or exploring investments?");
      }
    }

    void restoreProfile();

    return () => {
      active = false;
      window.speechSynthesis.cancel();
      recognitionRef.current?.stop();
    };
  }, []);

  return (
    <main className="relative flex min-h-screen flex-col items-center overflow-hidden bg-[#070916] px-5 text-white">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_40%_35%,rgba(109,40,217,0.22),transparent_55%)]" />

      <nav className="relative z-10 flex w-full max-w-6xl items-center justify-between border-b border-white/10 py-6">
        <a href="/" className="text-2xl font-black tracking-[0.2em]">
          UDYAM<span className="text-violet-400">.</span>
        </a>
        <span className="text-xs tracking-widest text-violet-300">
          INITIAL ONBOARDING
        </span>
      </nav>

      <section className="relative z-10 flex w-full max-w-3xl flex-1 flex-col items-center justify-center py-12 text-center">
        <div className="mb-8 rounded-full border border-green-400/20 bg-green-400/10 px-4 py-2 text-xs text-green-300">
          ● UDYAM ONBOARDING
        </div>

        <div
          className={`mb-9 flex h-36 w-36 items-center justify-center rounded-full border border-violet-300/30 bg-gradient-to-br from-violet-500/30 to-blue-500/20 shadow-[0_0_90px_rgba(139,92,246,0.3)] ${
            listening ? "animate-pulse" : ""
          }`}
        >
          <div className="flex h-20 w-20 items-center justify-center rounded-full bg-gradient-to-br from-violet-300 via-blue-400 to-indigo-600 shadow-[0_0_50px_rgba(129,140,248,0.7)]">
            <span className="text-3xl">✳</span>
          </div>
        </div>

        <h1 className="text-4xl font-bold md:text-6xl">
          Let's understand
          <span className="block bg-gradient-to-r from-violet-300 to-blue-400 bg-clip-text text-transparent">
            your business.
          </span>
        </h1>

        <p className="mt-5 max-w-lg text-sm leading-7 text-gray-400">
          Speak naturally. I'll collect the details needed to prepare
          your business profile and connect you to the right pathway.
        </p>

        <div className="mt-10 w-full rounded-3xl border border-white/10 bg-white/[0.04] p-7 text-left backdrop-blur-xl">
          <p className="mb-3 text-xs font-semibold tracking-widest text-violet-300">
            UDYAM AI
          </p>
          <p className="text-base leading-8 text-gray-200">{reply}</p>
        </div>

        {transcript && (
          <div className="mt-5 w-full rounded-2xl border border-blue-400/20 bg-blue-500/10 p-5 text-left">
            <p className="mb-2 text-xs tracking-widest text-blue-300">
              YOUR VOICE · LIVE TRANSCRIPT
            </p>
            <p className="text-sm leading-7 text-gray-200">{transcript}</p>
          </div>
        )}

        <button
          onClick={
            listening
              ? () => recognitionRef.current?.stop()
              : startListening
          }
          disabled={busy || finishedRef.current}
          className={`mt-10 flex h-24 w-24 items-center justify-center rounded-full border transition hover:scale-105 disabled:cursor-not-allowed disabled:opacity-50 ${
            listening
              ? "border-red-400 bg-red-500/20 shadow-[0_0_50px_rgba(239,68,68,0.3)]"
              : "border-violet-300/40 bg-gradient-to-br from-violet-600 to-blue-600 shadow-[0_0_50px_rgba(124,58,237,0.4)]"
          }`}
          aria-label={listening ? "Stop listening" : "Start speaking"}
        >
          <span className="text-3xl">{listening ? "■" : "🎙"}</span>
        </button>

        <p className="mt-5 text-sm font-medium text-violet-200">
          {status}
        </p>

        <p className="mt-3 text-xs text-gray-600">
          Your business information is collected through voice.
        </p>
      </section>

      <footer className="relative z-10 w-full border-t border-white/10 py-5 text-center text-xs text-gray-600">
        YOUR VOICE. YOUR BUSINESS. YOUR UDYAM.
      </footer>
    </main>
  );
}
