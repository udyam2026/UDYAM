
"use client";

import Link from "next/link";

const growthTools = [
  {
    number: "01",
    title: "SALES & REVENUE",
    subtitle: "Understand your business performance.",
    description:
      "Explore pricing, revenue opportunities, customer retention and ways to improve sales.",
    icon: "↗",
  },
  {
    number: "02",
    title: "MARKETING",
    subtitle: "Reach more of the right customers.",
    description:
      "Develop marketing strategies, strengthen your brand and discover new customer channels.",
    icon: "◎",
  },
  {
    number: "03",
    title: "OPERATIONS",
    subtitle: "Build a more efficient business.",
    description:
      "Improve daily operations, manage inventory and identify areas where costs can be reduced.",
    icon: "⌘",
  },
  {
    number: "04",
    title: "EXPANSION PLANNER",
    subtitle: "Plan your next stage of growth.",
    description:
      "Explore new locations, products, partnerships and opportunities to scale.",
    icon: "✳",
  },
];

export default function ExpandPage() {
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

          <Link href="/" className="text-sm text-white/50 transition hover:text-white">
            ← Home
          </Link>
        </nav>

        <section className="py-20">
          <div className="inline-flex items-center gap-2 rounded-full border border-blue-400/20 bg-blue-500/10 px-4 py-2 text-[10px] font-bold tracking-[0.2em] text-blue-300">
            <span className="h-2 w-2 rounded-full bg-blue-400" />
            BUSINESS GROWTH WORKSPACE
          </div>

          <h1 className="mt-7 text-5xl font-bold tracking-tight sm:text-7xl">
            GROW
            <span className="bg-gradient-to-r from-blue-400 to-violet-400 bg-clip-text text-transparent">
              {" "}BEYOND.
            </span>
          </h1>

          <p className="mt-6 max-w-2xl text-base leading-8 text-white/50">
            You have built something. Now make it bigger.
            Discover smarter ways to increase revenue, reach
            customers, strengthen operations and expand your business.
          </p>
        </section>

        {/* KUBER AI MENTOR */}
        <section className="mb-8 rounded-[2rem] border border-white/10 bg-gradient-to-br from-[#111a35] via-[#10132c] to-[#1c1234] p-8 sm:p-12">
          <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-center">
            <div className="max-w-xl">
              <p className="text-xs font-bold tracking-[0.25em] text-violet-300">
                YOUR BUSINESS MENTOR
              </p>

              <h2 className="mt-4 text-3xl font-bold sm:text-4xl">
                KUBER AI is ready to help you grow.
              </h2>

              <p className="mt-4 leading-7 text-white/50">
                Get practical guidance for your existing business.
                Discuss sales, marketing, customers, operations and
                your next big opportunity — all through your voice.
              </p>

              <Link
                href="/kuber"
                className="mt-8 inline-flex rounded-full bg-gradient-to-r from-blue-600 to-violet-600 px-7 py-3 text-sm font-semibold transition hover:-translate-y-1"
              >
                Meet your KUBER AI mentor →
              </Link>
            </div>

            <div className="flex h-40 w-40 shrink-0 items-center justify-center self-center rounded-full border border-violet-400/20 bg-gradient-to-br from-blue-500/20 to-violet-500/20 text-6xl">
              ✦
            </div>
          </div>
        </section>

        {/* KUBER DAILY PULSE */}
        <section className="mb-16 rounded-[2rem] border border-blue-400/20 bg-gradient-to-br from-[#101c35] via-[#10152c] to-[#17102e] p-8 sm:p-12">
          <div className="inline-flex rounded-full border border-emerald-400/20 bg-emerald-400/10 px-4 py-2 text-[10px] font-bold tracking-[0.2em] text-emerald-300">
            KUBER DAILY PULSE
          </div>

          <h2 className="mt-6 text-3xl font-bold sm:text-5xl">
            Every day counts.
            <span className="block bg-gradient-to-r from-blue-400 to-violet-400 bg-clip-text text-transparent">
              Every decision matters.
            </span>
          </h2>

          <p className="mt-5 max-w-2xl leading-7 text-white/50">
            Share your daily business performance through your voice.
            KUBER analyses your numbers, calculates your Business Scale,
            identifies mistakes and recommends strategic comebacks.
          </p>

          <div className="mt-7 grid gap-3 sm:grid-cols-2">
            {[
              "Daily Business Scale",
              "Sales & Expense Analysis",
              "Mistake Detection",
              "Strategic Comebacks",
              "Daily Performance History",
            ].map((item) => (
              <div key={item} className="flex items-center gap-2 text-sm text-white/65">
                <span className="text-emerald-400">✓</span>
                {item}
              </div>
            ))}
          </div>

          <Link
            href="/expand/pulse"
            className="mt-9 inline-flex rounded-full bg-gradient-to-r from-blue-600 to-violet-600 px-8 py-4 text-sm font-bold transition hover:-translate-y-1"
          >
            Open KUBER DAILY PULSE →
          </Link>
        </section>

        {/* GROWTH TOOLKIT */}
        <section className="pb-20">
          <div className="mb-9">
            <p className="text-xs font-bold tracking-[0.25em] text-blue-300">
              YOUR GROWTH TOOLKIT
            </p>
            <h2 className="mt-3 text-3xl font-bold">
              Everything starts with a better strategy.
            </h2>
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            {growthTools.map((tool) => (
              <div
                key={tool.number}
                className="group rounded-3xl border border-white/10 bg-gradient-to-br from-[#10152a] to-[#090d1d] p-7 transition duration-300 hover:-translate-y-1 hover:border-blue-400/30"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold tracking-widest text-white/30">
                    {tool.number}
                  </span>
                  <span className="text-2xl text-blue-300">
                    {tool.icon}
                  </span>
                </div>

                <h3 className="mt-9 text-lg font-bold tracking-wide">
                  {tool.title}
                </h3>

                <p className="mt-2 text-sm font-medium text-blue-300">
                  {tool.subtitle}
                </p>

                <p className="mt-4 text-sm leading-7 text-white/45">
                  {tool.description}
                </p>

                <div className="mt-7 border-t border-white/10 pt-4">
                  <span className="text-[10px] font-bold tracking-[0.2em] text-white/30">
                    PLANNED FEATURE · PROTOTYPE
                  </span>
                </div>
              </div>
            ))}
          </div>
        </section>

        <footer className="border-t border-white/10 py-8 text-center text-xs text-white/30">
          UDYAM · YOUR VOICE. YOUR BUSINESS. YOUR UDYAM.
        </footer>
      </div>
    </main>
  );
}
