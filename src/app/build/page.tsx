
const tools = [
  {
    number: "01",
    title: "Business Blueprint",
    description:
      "Build a clear roadmap for launching your business, from your first steps to your first customer.",
    icon: "✳",
    tag: "YOUR FOUNDATION",
  },
  {
    number: "02",
    title: "Market Research",
    description:
      "Explore your target customers, understand competitors and identify market opportunities.",
    icon: "◉",
    tag: "UNDERSTAND YOUR MARKET",
  },
  {
    number: "03",
    title: "Investment Planner",
    description:
      "Estimate your startup costs, understand capital requirements and plan your finances.",
    icon: "↗",
    tag: "PLAN YOUR CAPITAL",
  },
];

export default function BuildPage() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#070916] text-white">
      {/* NAVIGATION */}
      <nav className="flex items-center justify-between border-b border-white/10 px-6 py-5 lg:px-14">
        <a href="/" className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-blue-300/30 bg-blue-500/20 text-2xl font-black text-blue-200">
            U
          </div>

          <div>
            <p className="text-xl font-black tracking-[0.18em]">
              UDYAM
            </p>
            <p className="text-[9px] tracking-[0.25em] text-blue-200/60">
              YOUR NEXT BIG MOVE
            </p>
          </div>
        </a>

        <a
          href="/"
          className="rounded-full border border-blue-300/30 bg-blue-500/10 px-5 py-3 text-sm text-white/80 transition hover:bg-blue-500/20"
        >
          ← Home
        </a>
      </nav>

      {/* BUILD WORKSPACE */}
      <section className="relative px-6 pb-24 pt-16 lg:px-14">
        <div className="pointer-events-none absolute -right-20 top-10 h-96 w-96 rounded-full bg-blue-600/10 blur-[120px]" />

        <div className="relative mx-auto max-w-7xl">
          {/* PAGE HEADING */}
          <div>
            <p className="text-xs font-bold tracking-[0.24em] text-blue-300">
              YOUR ENTREPRENEURIAL JOURNEY · 01
            </p>

            <div className="mt-4 flex flex-col justify-between gap-5 md:flex-row md:items-end">
              <div>
                <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl">
                  BUILD<span className="text-blue-300">.</span>
                </h1>

                <p className="mt-4 max-w-xl text-sm leading-7 text-white/50 sm:text-base">
                  Turn your idea into a business. Get the guidance,
                  direction and tools you need to take your first steps.
                </p>
              </div>

              <div className="inline-flex items-center gap-2 self-start rounded-full border border-blue-300/20 bg-blue-500/10 px-4 py-2 text-xs text-blue-200 md:self-auto">
                <span className="h-2 w-2 rounded-full bg-blue-400" />
                BUSINESS CREATION
              </div>
            </div>
          </div>

          {/* KUBER AI - PRIMARY MENTOR */}
          <section className="relative mt-14 overflow-hidden rounded-[2rem] border border-violet-300/20 bg-gradient-to-br from-[#171735] via-[#11162e] to-[#0b1025] p-7 shadow-[0_25px_100px_rgba(0,0,0,0.3)] sm:p-10">
            <div className="pointer-events-none absolute -right-16 -top-20 h-72 w-72 rounded-full bg-violet-600/20 blur-[90px]" />

            <div className="relative">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div className="flex items-center gap-4">
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-violet-300/30 bg-violet-500/15 text-3xl text-violet-200">
                    ✳
                  </div>

                  <div>
                    <p className="text-[10px] font-bold tracking-[0.25em] text-violet-300/70">
                      YOUR BUSINESS MENTOR
                    </p>
                    <h2 className="mt-1 text-2xl font-semibold sm:text-3xl">
                      KUBER AI
                    </h2>
                  </div>
                </div>

                <span className="rounded-full border border-violet-300/20 bg-violet-500/10 px-4 py-2 text-[10px] font-bold tracking-widest text-violet-200">
                  PRIMARY MENTOR
                </span>
              </div>

              <div className="mt-9 grid gap-8 md:grid-cols-2 md:items-end">
                <div>
                  <h3 className="max-w-lg text-3xl font-semibold leading-tight sm:text-4xl">
                    Every big business
                    <br />
                    needs a{" "}
                    <span className="font-serif italic text-blue-300">
                      smart mentor.
                    </span>
                  </h3>

                  <p className="mt-5 max-w-lg text-sm leading-8 text-white/55">
                    KUBER AI is your dedicated business mentor. It will
                    use your business information to help you make
                    informed decisions, plan your next steps and
                    navigate the challenges of building a business.
                  </p>
                </div>

                <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-6 backdrop-blur-md">
                  <p className="text-xs font-bold tracking-[0.2em] text-blue-300">
                    YOUR MENTOR WILL HELP YOU
                  </p>

                  <div className="mt-5 space-y-4">
                    {[
                      "Understand your business idea",
                      "Plan your business strategy",
                      "Identify challenges and opportunities",
                      "Make better business decisions",
                    ].map((item, index) => (
                      <div key={index} className="flex items-start gap-3">
                        <span className="mt-0.5 text-violet-300">✦</span>
                        <p className="text-sm text-white/70">{item}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="mt-9 border-t border-white/10 pt-5">
                <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                  <p className="text-xs leading-6 text-white/40">
                    Your onboarding business profile will be passed to
                    KUBER AI when the mentor connection is implemented.
                  </p>

                  <span className="self-start rounded-full border border-white/10 bg-white/5 px-3 py-2 text-[10px] font-bold tracking-widest text-white/50">
                    <a
  href="/kuber"
  className="mt-6 inline-flex rounded-full bg-gradient-to-r from-blue-600 to-violet-600 px-7 py-3 text-sm font-semibold shadow-[0_0_30px_rgba(79,70,229,0.25)] transition hover:-translate-y-1"
>
  Meet your KUBER AI mentor →
</a>
                  </span>
                </div>
              </div>
            </div>
          </section>

          {/* SUPPORTING TOOLS */}
          <section className="mt-24">
            <p className="text-xs font-bold tracking-[0.24em] text-blue-300">
              YOUR BUSINESS TOOLKIT
            </p>

            <div className="mt-4 flex flex-col justify-between gap-5 md:flex-row md:items-end">
              <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">
                The tools to build
                <br />
                your next big thing.
              </h2>

              <p className="max-w-sm text-sm leading-7 text-white/45">
                Supporting resources designed to help you turn
                your business idea into a practical plan.
              </p>
            </div>

            <div className="mt-12 grid gap-5 md:grid-cols-3">
              {tools.map((tool) => (
                <article
                  key={tool.number}
                  className="group rounded-[1.7rem] border border-white/10 bg-gradient-to-b from-[#151b35] to-[#0c1022] p-7 transition duration-300 hover:-translate-y-2 hover:border-blue-300/40 hover:shadow-[0_20px_60px_rgba(37,99,235,0.12)] sm:p-8"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs tracking-widest text-white/35">
                      {tool.number} / 03
                    </span>

                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-violet-300/20 bg-violet-500/10 text-2xl text-violet-200 transition group-hover:bg-violet-500/20">
                      {tool.icon}
                    </div>
                  </div>

                  <p className="mt-10 text-[10px] font-bold tracking-[0.22em] text-blue-300">
                    {tool.tag}
                  </p>

                  <h3 className="mt-4 text-xl font-semibold">
                    {tool.title}
                  </h3>

                  <p className="mt-4 min-h-20 text-sm leading-7 text-white/45">
                    {tool.description}
                  </p>

                  <p className="mt-7 border-t border-white/10 pt-5 text-[10px] font-bold tracking-[0.18em] text-violet-300/70">
                    COMING SOON ↗
                  </p>
                </article>
              ))}
            </div>
          </section>

          {/* FOOTER */}
          <footer className="mt-24 flex flex-col justify-between gap-5 border-t border-white/10 pt-8 sm:flex-row sm:items-center">
            <div>
              <p className="text-sm font-bold tracking-[0.2em]">
                BUILD WITH UDYAM
              </p>
              <p className="mt-2 text-xs text-white/35">
                Your voice. Your business. Your UDYAM.
              </p>
            </div>

            <a
              href="/"
              className="text-xs text-white/40 transition hover:text-blue-300"
            >
              Return to homepage →
            </a>
          </footer>
        </div>
      </section>
    </main>
  );
}
