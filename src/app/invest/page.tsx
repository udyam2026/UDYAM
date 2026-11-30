
"use client";

import Link from "next/link";

const founderTools = [
  {
    number: "01",
    title: "FUNDING READINESS",
    subtitle: "Know where your business stands.",
    description:
      "Assess your business model, revenue, traction, financial records and funding requirements.",
    status: "AVAILABLE",
    href: "/invest/readiness",
  },
  {
    number: "02",
    title: "INVESTOR DISCOVERY",
    subtitle: "Find investors who understand your vision.",
    description:
      "Explore investor categories, investment preferences and potential funding pathways.",
    status: "COMING SOON",
    href: null,
  },
  {
    number: "03",
    title: "PITCH BUILDER",
    subtitle: "Turn your vision into a compelling pitch.",
    description:
      "Prepare your business story, market opportunity, financial projections and funding ask.",
    status: "COMING SOON",
    href: null,
  },
  {
    number: "04",
    title: "INVESTMENT STRATEGY",
    subtitle: "Make informed capital decisions.",
    description:
      "Understand funding options, dilution, investor expectations and strategic trade-offs.",
    status: "COMING SOON",
    href: null,
  },
];

const investmentSystems = [
  {
    number: "01",
    name: "SETU AI",
    role: "INVESTMENT GUIDANCE",
    description:
      "Your investment intelligence assistant. Understand funding, prepare your business and explore founder-investor connections.",
    status: "AVAILABLE",
    href: "/invest/setu",
  },
  {
    number: "02",
    name: "TEN SHARKS",
    role: "INVESTOR EVALUATION",
    description:
      "Ten specialised investor perspectives evaluate your business, identify risks and reveal investment opportunities.",
    status: "AVAILABLE",
    href: "/invest/ten-sharks",
  },
  {
    number: "03",
    name: "MASTER AI",
    role: "FINAL SYNTHESIS",
    description:
      "Brings investment intelligence and evaluation perspectives together to support final strategic decisions.",
    status: "PLANNED",
    href: null,
  },
];

const fundingStages = [
  {
    name: "IDEA STAGE",
    detail: "You are validating your business idea.",
  },
  {
    name: "EARLY STAGE",
    detail: "You have a product or initial customers.",
  },
  {
    name: "GROWTH STAGE",
    detail: "Your business has traction and wants to scale.",
  },
  {
    name: "ESTABLISHED",
    detail: "Your business is operating at a larger scale.",
  },
];

export default function InvestPage() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#070916] text-white">
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute -top-40 left-1/3 h-[450px] w-[450px] rounded-full bg-blue-600/10 blur-[140px]" />
        <div className="absolute right-[-150px] top-[35%] h-[400px] w-[400px] rounded-full bg-violet-600/10 blur-[140px]" />
      </div>

      <div className="relative z-10">
        <nav className="flex h-20 items-center justify-between border-b border-white/[0.07] px-6 md:px-12">
          <Link href="/" className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500 to-violet-600 text-xl font-black">
              U
            </div>
            <span className="text-xl font-black tracking-[0.18em]">
              UDYAM
            </span>
          </Link>

          <div className="hidden items-center gap-8 text-sm text-slate-400 md:flex">
            <Link href="/build" className="transition hover:text-white">
              BUILD
            </Link>
            <Link href="/expand" className="transition hover:text-white">
              EXPAND
            </Link>
            <span className="font-bold text-blue-400">INVEST</span>
          </div>

          <Link
            href="/"
            className="rounded-full border border-white/10 px-5 py-2 text-sm text-slate-300 transition hover:border-blue-400/50 hover:text-white"
          >
            Home
          </Link>
        </nav>

        <section className="mx-auto max-w-7xl px-6 pb-16 pt-20 md:px-12 md:pt-28">
          <div className="max-w-4xl">
            <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-blue-400/20 bg-blue-400/[0.07] px-4 py-2 text-[10px] font-bold tracking-[0.25em] text-blue-300">
              <span className="h-2 w-2 animate-pulse rounded-full bg-blue-400" />
              THE CAPITAL & INVESTMENT ECOSYSTEM
            </div>

            <h1 className="text-5xl font-black leading-[1.05] tracking-tight md:text-7xl">
              WHERE CAPITAL
              <br />
              <span className="bg-gradient-to-r from-blue-400 via-violet-400 to-purple-400 bg-clip-text text-transparent">
                MEETS VISION.
              </span>
            </h1>

            <p className="mt-7 max-w-2xl text-base leading-8 text-slate-400 md:text-lg">
              An investment ecosystem connecting ambitious businesses
              with the capital, intelligence and partnerships they need
              to move forward.
            </p>
          </div>
        </section>

        {/* TWO SIDES OF INVEST */}

        <section className="mx-auto grid max-w-7xl gap-5 px-6 pb-24 md:grid-cols-2 md:px-12">
          <div className="group rounded-3xl border border-blue-400/25 bg-gradient-to-br from-blue-950/60 to-[#11152b] p-8 transition hover:border-blue-400/50 md:p-10">
            <p className="text-xs font-bold tracking-[0.3em] text-blue-300">
              SIDE A / FOUNDER
            </p>

            <h2 className="mt-6 text-3xl font-black md:text-4xl">
              SEEKING
              <br />
              INVESTMENT?
            </h2>

            <p className="mt-5 text-sm leading-7 text-slate-300">
              Prepare your business, understand your funding needs,
              strengthen your investment readiness and discover
              potential investor connections.
            </p>

            <div className="mt-8 space-y-3">
              <Link
                href="/invest/readiness"
                className="block rounded-xl bg-gradient-to-r from-blue-600 to-violet-600 px-6 py-4 text-center text-sm font-black transition hover:scale-[1.02]"
              >
                START FUNDING READINESS →
              </Link>

              <Link
                href="/invest/setu"
                className="block rounded-xl border border-white/15 bg-white/[0.04] px-6 py-4 text-center text-sm font-bold text-white transition hover:bg-white/[0.09]"
              >
                MEET SETU AI →
              </Link>

              <Link
                href="/invest/ten-sharks"
                className="block rounded-xl border border-blue-400/30 bg-blue-500/10 px-6 py-4 text-center text-sm font-bold text-blue-300 transition hover:bg-blue-500/20"
              >
                EVALUATE WITH TEN SHARKS →
              </Link>
            </div>

            <p className="mt-6 text-xs text-slate-500">
              BUILT FOR FOUNDERS AND BUSINESSES RAISING CAPITAL
            </p>
          </div>

          <div className="rounded-3xl border border-violet-400/20 bg-gradient-to-br from-violet-950/50 to-[#11152b] p-8 md:p-10">
            <p className="text-xs font-bold tracking-[0.3em] text-violet-300">
              SIDE B / INVESTOR
            </p>

            <h2 className="mt-6 text-3xl font-black md:text-4xl">
              LOOKING
              <br />
              TO INVEST?
            </h2>

            <p className="mt-5 text-sm leading-7 text-slate-300">
              Discover emerging businesses, explore investment
              opportunities and evaluate founders using structured
              business intelligence.
            </p>

            <div className="mt-8 rounded-xl border border-violet-300/20 bg-violet-400/[0.06] px-6 py-5">
              <p className="text-xs font-bold tracking-widest text-violet-300">
                INVESTOR PORTAL
              </p>
              <p className="mt-3 text-sm leading-6 text-slate-400">
                A dedicated investor workspace is planned. Investor
                discovery, opportunity review and evaluation tools
                will be developed here.
              </p>
              <span className="mt-5 inline-flex rounded-full border border-violet-300/20 px-3 py-1.5 text-[9px] font-bold tracking-widest text-violet-300">
                COMING SOON
              </span>
            </div>

            <p className="mt-6 text-xs text-slate-500">
              BUILT FOR ANGELS, INVESTORS AND FUNDING PARTNERS
            </p>
          </div>
        </section>

        {/* FOUNDER TOOLKIT */}

        <section className="mx-auto max-w-7xl px-6 pb-24 md:px-12">
          <div className="mb-10">
            <p className="text-xs font-bold tracking-[0.3em] text-blue-400">
              FOUNDER INVESTMENT TOOLKIT
            </p>

            <h2 className="mt-4 text-3xl font-black md:text-4xl">
              PREPARE FOR YOUR NEXT CHAPTER.
            </h2>

            <p className="mt-4 max-w-2xl text-sm leading-7 text-slate-400">
              The tools founders need to understand, prepare for
              and pursue investment.
            </p>
          </div>

          <div className="grid gap-5 md:grid-cols-2">
            {founderTools.map((tool) => (
              <div
                key={tool.number}
                className="group rounded-3xl border border-white/[0.08] bg-gradient-to-br from-white/[0.045] to-white/[0.01] p-8 transition duration-300 hover:-translate-y-1 hover:border-blue-400/30"
              >
                <div className="flex items-start justify-between">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-blue-400/20 bg-blue-500/10 text-blue-300">
                    {tool.number}
                  </div>

                  <span className="rounded-full border border-white/10 px-3 py-1.5 text-[9px] font-bold tracking-widest text-slate-400">
                    {tool.status}
                  </span>
                </div>

                <h3 className="mt-7 text-xl font-black tracking-wide">
                  {tool.title}
                </h3>

                <p className="mt-3 text-sm font-semibold text-slate-300">
                  {tool.subtitle}
                </p>

                <p className="mt-3 text-sm leading-7 text-slate-500">
                  {tool.description}
                </p>

                {tool.href && (
                  <Link
                    href={tool.href}
                    className="mt-6 inline-block text-xs font-black tracking-wider text-blue-400 transition hover:text-blue-300"
                  >
                    EXPLORE TOOL →
                  </Link>
                )}
              </div>
            ))}
          </div>
        </section>

        {/* INVEST AI ARCHITECTURE */}

        <section className="mx-auto max-w-7xl px-6 pb-24 md:px-12">
          <div className="mb-10">
            <p className="text-xs font-bold tracking-[0.3em] text-violet-400">
              THE INTELLIGENCE BEHIND INVEST
            </p>

            <h2 className="mt-4 text-3xl font-black md:text-4xl">
              THREE SYSTEMS. ONE INVESTMENT ECOSYSTEM.
            </h2>

            <p className="mt-4 max-w-2xl text-sm leading-7 text-slate-400">
              INVEST brings together specialised intelligence
              systems to support founders and investment decisions.
            </p>
          </div>

          <div className="grid gap-5 md:grid-cols-3">
            {investmentSystems.map((system) => (
              <div
                key={system.number}
                className="rounded-3xl border border-white/[0.08] bg-white/[0.025] p-7 transition hover:border-violet-400/30"
              >
                <p className="text-xs font-bold tracking-widest text-violet-400">
                  SYSTEM {system.number}
                </p>

                <h3 className="mt-5 text-2xl font-black">
                  {system.name}
                </h3>

                <p className="mt-2 text-[10px] font-bold tracking-[0.2em] text-blue-300">
                  {system.role}
                </p>

                <p className="mt-5 min-h-24 text-sm leading-7 text-slate-400">
                  {system.description}
                </p>

                <div className="mt-6 flex items-center justify-between">
                  <span className="text-[9px] font-bold tracking-widest text-slate-500">
                    {system.status}
                  </span>

                  {system.href && (
                    <Link
                      href={system.href}
                      className="text-xs font-black text-blue-400 hover:text-blue-300"
                    >
                      OPEN {system.name} →
                    </Link>
                  )}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* FUNDING STAGES */}

        <section className="mx-auto max-w-7xl px-6 pb-24 md:px-12">
          <div className="mb-10">
            <p className="text-xs font-bold tracking-[0.3em] text-violet-400">
              KNOW YOUR JOURNEY
            </p>

            <h2 className="mt-4 text-3xl font-black md:text-4xl">
              WHERE IS YOUR BUSINESS TODAY?
            </h2>

            <p className="mt-4 text-sm leading-7 text-slate-400">
              Different stages call for different kinds of capital
              and preparation.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {fundingStages.map((stage, index) => (
              <div
                key={stage.name}
                className="rounded-2xl border border-white/[0.08] bg-white/[0.025] p-6"
              >
                <span className="text-2xl font-black text-violet-400">
                  0{index + 1}
                </span>

                <h3 className="mt-5 text-sm font-black tracking-wider">
                  {stage.name}
                </h3>

                <p className="mt-3 text-xs leading-6 text-slate-500">
                  {stage.detail}
                </p>
              </div>
            ))}
          </div>
        </section>

        <footer className="border-t border-white/[0.07] px-6 py-9 text-center">
          <p className="text-sm font-black tracking-[0.25em] text-slate-300">
            UDYAM
          </p>

          <p className="mt-3 text-xs text-slate-600">
            YOUR VOICE. YOUR BUSINESS. YOUR UDYAM.
          </p>

          <p className="mt-2 text-[10px] text-slate-700">
            Investment information is educational. Funding is not guaranteed.
          </p>
        </footer>
      </div>
    </main>
  );
}
