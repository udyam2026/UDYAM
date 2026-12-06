
const pathways = [
  {
    number: "01",
    title: "BUILD",
    subtitle: "Turn your idea into a business.",
    description:
      "From your first idea to your first customer, get guidance at every step.",
    icon: "✳",
  },
  {
    number: "02",
    title: "EXPAND",
    subtitle: "Take your business further.",
    description:
      "Understand your operations, improve sales and discover new opportunities.",
    icon: "↗",
  },
  {
    number: "03",
    title: "INVEST",
    subtitle: "Discover the next opportunity.",
    description:
      "Connect with founders, explore ventures and find promising opportunities.",
    icon: "◇",
  },
];

export default function Home() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#070916] text-white">
      {/* NAVIGATION */}
      <nav className="absolute left-0 top-0 z-30 flex w-full items-center justify-between border-b border-white/10 px-6 py-5 backdrop-blur-md lg:px-14">
        <a href="/" className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-blue-300/30 bg-blue-500/20 text-2xl font-black text-blue-200">
            U
          </div>
          <div>
            <p className="text-xl font-black tracking-[0.18em]">UDYAM</p>
            <p className="text-[9px] tracking-[0.25em] text-blue-200/60">
              YOUR NEXT BIG MOVE
            </p>
          </div>
        </a>

        <div className="hidden items-center gap-9 text-sm text-white/65 md:flex">
          <a href="#pathways" className="transition hover:text-blue-300">
            Explore
          </a>
          <a href="#how-it-works" className="transition hover:text-blue-300">
            How it works
          </a>
          <a href="#about" className="transition hover:text-blue-300">
            About UDYAM
          </a>
        </div>

        <div className="flex items-center gap-3">
          <a href="/login" className="hidden rounded-full px-4 py-3 text-sm text-white/65 transition hover:text-white sm:inline-flex">Sign in</a>
          <a
            href="/login"
            className="rounded-full border border-blue-300/40 bg-blue-500/15 px-6 py-3 text-sm font-semibold text-white transition hover:bg-blue-500/30"
          >
            Get started ↗
          </a>
        </div>
      </nav>

      {/* HERO */}
      <section
        className="relative flex min-h-[760px] items-center bg-cover bg-center px-6 pb-20 pt-36 lg:min-h-[850px] lg:px-14"
        style={{ backgroundImage: "url('/udyam-hero.png')" }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-[#070916] via-[#070916]/85 to-[#070916]/25" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#070916] via-transparent to-[#070916]/40" />

        <div className="relative z-10 mx-auto grid w-full max-w-7xl gap-14 lg:grid-cols-2 lg:items-center">
          <div>
            <div className="mb-8 inline-flex items-center gap-3 rounded-full border border-blue-300/20 bg-blue-950/40 px-4 py-2 text-xs tracking-[0.16em] text-blue-200 backdrop-blur-md">
              <span className="h-2 w-2 rounded-full bg-blue-400 shadow-[0_0_12px_#60a5fa]" />
              INTELLIGENCE FOR AMBITION
            </div>

            <h1 className="max-w-3xl text-5xl font-semibold leading-[1.08] tracking-[-0.05em] sm:text-6xl lg:text-7xl">
              Your voice.
              <br />
              Your business.
              <br />
              <span className="bg-gradient-to-r from-blue-300 via-violet-300 to-purple-400 bg-clip-text font-serif italic text-transparent">
                Your UDYAM.
              </span>
            </h1>

            <p className="mt-8 max-w-lg text-base leading-8 text-blue-50/65 sm:text-lg">
              An intelligent business ecosystem that helps you build an idea,
              expand your venture and discover opportunities — through the
              power of AI and your voice.
            </p>

            <div className="mt-10 flex flex-wrap items-center gap-4">
              <a
                href="/assistant"
                className="rounded-full bg-gradient-to-r from-blue-600 to-violet-600 px-8 py-4 text-sm font-semibold shadow-[0_0_35px_rgba(79,70,229,0.35)] transition hover:-translate-y-1 hover:shadow-[0_0_45px_rgba(96,165,250,0.4)]"
              >
                Start with UDYAM AI <span className="ml-3">→</span>
              </a>
              <a
                href="#how-it-works"
                className="rounded-full border border-white/20 bg-white/5 px-8 py-4 text-sm text-white/80 backdrop-blur-md transition hover:bg-white/10"
              >
                Explore UDYAM
              </a>
            </div>

            <div className="mt-14 flex items-center gap-4 border-t border-white/10 pt-7">
              <div className="flex -space-x-2">
                <div className="flex h-9 w-9 items-center justify-center rounded-full border-2 border-[#11152b] bg-blue-500/30">
                  ✳
                </div>
                <div className="flex h-9 w-9 items-center justify-center rounded-full border-2 border-[#11152b] bg-violet-500/30">
                  ◇
                </div>
                <div className="flex h-9 w-9 items-center justify-center rounded-full border-2 border-[#11152b] bg-indigo-500/30">
                  ↗
                </div>
              </div>
              <p className="text-xs leading-5 text-white/50">
                One platform.
                <br />
                Three possibilities. Endless ambition.
              </p>
            </div>
          </div>

          {/* CLICKABLE UDYAM AI CARD */}
          <a
            href="/assistant"
            aria-label="Start your journey with UDYAM AI"
            className="group relative mx-auto block w-full max-w-md cursor-pointer"
          >
            <div className="absolute -inset-8 rounded-full bg-violet-600/20 blur-[90px]" />

            <div className="relative rounded-[2rem] border border-blue-200/20 bg-[#0b1025]/75 p-7 shadow-[0_25px_100px_rgba(0,0,0,0.5)] backdrop-blur-2xl transition duration-300 group-hover:-translate-y-2 group-hover:border-violet-300/50 group-hover:shadow-[0_25px_100px_rgba(79,70,229,0.2)] sm:p-9">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-[10px] font-bold tracking-[0.25em] text-blue-300/60">
                    YOUR INTELLIGENT COMPANION
                  </p>
                  <h2 className="mt-2 text-2xl font-semibold">UDYAM AI</h2>
                </div>
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-violet-300/30 bg-violet-500/15 text-2xl text-violet-200">
                  ✳
                </div>
              </div>

              <div className="my-9 rounded-2xl border border-white/10 bg-white/[0.04] p-5">
                <div className="flex items-center gap-2 text-[10px] font-bold tracking-[0.18em] text-blue-300">
                  <span className="h-2 w-2 animate-pulse rounded-full bg-blue-400" />
                  VOICE-FIRST INTELLIGENCE
                </div>
                <p className="mt-5 text-lg leading-8 text-white/85">
                  "I have an idea for a small business, but I don't know where
                  to start."
                </p>

                <div className="mt-7 flex h-12 items-center justify-center gap-1">
                  {[12, 22, 34, 17, 27, 40, 20, 32, 14, 26, 38, 18, 29, 12, 24, 35, 16, 28, 11, 21, 34, 15, 25].map((height, i) => (
                    <div
                      key={i}
                      className="w-1 rounded-full bg-gradient-to-t from-blue-600 to-violet-300"
                      style={{ height: `${height}px` }}
                    />
                  ))}
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-blue-500 to-violet-600 text-xl shadow-lg shadow-blue-500/20">
                  ♬
                </div>
                <div>
                  <p className="text-sm font-semibold">Speak naturally.</p>
                  <p className="mt-1 text-xs text-white/40">
                    Hindi, English or your language.
                  </p>
                </div>
              </div>

              <div className="mt-7 border-t border-white/10 pt-5">
                <p className="text-xs leading-6 text-white/45">
                  Your business journey begins with a conversation. Discover
                  the right next step with intelligent guidance.
                </p>
                <p className="mt-4 text-[10px] font-bold tracking-[0.16em] text-violet-300 transition group-hover:text-blue-300">
                  START YOUR CONVERSATION <span className="ml-2">↗</span>
                </p>
              </div>
            </div>
          </a>
        </div>
      </section>

      {/* PATHWAYS */}
      <section id="pathways" className="relative bg-[#090d1d] px-6 py-24 lg:px-14">
        <div className="pointer-events-none absolute left-1/2 top-0 h-72 w-96 -translate-x-1/2 rounded-full bg-blue-600/10 blur-[100px]" />

        <div className="relative mx-auto max-w-7xl">
          <p className="text-xs font-bold tracking-[0.24em] text-blue-300">
            THREE PATHS. ONE ECOSYSTEM.
          </p>

          <div className="mt-4 flex flex-col justify-between gap-5 md:flex-row md:items-end">
            <h2 className="text-4xl font-semibold tracking-tight sm:text-5xl">
              Where will your
              <br />
              ambition take you?
            </h2>
            <p className="max-w-sm text-sm leading-7 text-white/45">
              Different ambitions. Different journeys. One intelligent
              ecosystem designed to help you move forward.
            </p>
          </div>

          <div className="mt-14 grid gap-5 md:grid-cols-3">
            {pathways.map((pathway) => (
              <article
                key={pathway.number}
                className="group rounded-[1.7rem] border border-white/10 bg-gradient-to-b from-[#151b35] to-[#0c1022] p-8 transition duration-300 hover:-translate-y-2 hover:border-blue-300/40 hover:shadow-[0_20px_60px_rgba(37,99,235,0.12)] sm:p-9"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs tracking-widest text-white/35">
                    {pathway.number} / 03
                  </span>
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-violet-300/20 bg-violet-500/10 text-2xl text-violet-200 transition group-hover:bg-violet-500/20">
                    {pathway.icon}
                  </div>
                </div>

                <h3 className="mt-12 text-3xl font-black tracking-[0.12em]">
                  {pathway.title}
                </h3>
                <p className="mt-4 font-semibold text-blue-200">
                  {pathway.subtitle}
                </p>
                <p className="mt-3 min-h-16 text-sm leading-7 text-white/45">
                  {pathway.description}
                </p>

                <a
                  href="/assistant"
                  className="mt-8 inline-flex items-center gap-3 text-sm font-bold text-violet-300 transition hover:gap-5"
                >
                  Start with UDYAM AI <span>→</span>
                </a>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section
        id="how-it-works"
        className="relative overflow-hidden bg-[#070916] px-6 py-24 lg:px-14"
      >
        <div className="absolute -right-32 top-10 h-80 w-80 rounded-full bg-violet-600/10 blur-[100px]" />

        <div className="relative mx-auto grid max-w-7xl gap-14 md:grid-cols-2 md:items-center">
          <div>
            <p className="text-xs font-bold tracking-[0.24em] text-violet-300">
              MORE THAN AN ASSISTANT
            </p>
            <h2 className="mt-5 text-4xl font-semibold leading-tight tracking-tight sm:text-5xl">
              Business guidance,
              <br />
              <span className="font-serif italic text-blue-300">
                reimagined.
              </span>
            </h2>
            <p className="mt-7 max-w-lg text-sm leading-8 text-white/45">
              UDYAM brings specialised AI systems together to understand your
              needs, guide your decisions and help you build with confidence.
            </p>
            <a
              href="/assistant"
              className="mt-8 inline-flex rounded-full bg-gradient-to-r from-blue-600 to-violet-600 px-7 py-3 text-sm font-semibold transition hover:-translate-y-1"
            >
              Begin with UDYAM AI →
            </a>
          </div>

          <div className="space-y-4">
            {[
              ["01", "Tell us your story", "Start with a natural conversation."],
              ["02", "Get intelligent guidance", "Receive support shaped around your business."],
              ["03", "Take your next step", "Turn ideas and decisions into action."],
            ].map(([number, title, description]) => (
              <div
                key={number}
                className="flex gap-5 rounded-2xl border border-white/10 bg-[#11162b] p-6 transition hover:border-blue-300/30"
              >
                <span className="text-sm font-bold text-blue-300">
                  {number}
                </span>
                <div>
                  <h3 className="font-semibold">{title}</h3>
                  <p className="mt-2 text-sm text-white/40">
                    {description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer
        id="about"
        className="border-t border-white/10 bg-[#050713] px-6 py-12 lg:px-14"
      >
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-8 sm:flex-row sm:items-end">
          <div>
            <p className="text-2xl font-black tracking-[0.18em]">UDYAM</p>
            <p className="mt-3 text-sm text-blue-100/45">
              Your voice. Your business. Your UDYAM.
            </p>
          </div>
          <p className="text-xs text-white/30">
            Building possibilities, one conversation at a time.
          </p>
        </div>
      </footer>
    </main>
  );
}