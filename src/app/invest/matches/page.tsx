import Link from "next/link";

export default function InvestorMatchesPage() {
  return (
    <main className="min-h-screen bg-[#070916] px-6 py-20 text-white">
      <div className="mx-auto max-w-3xl text-center">
        <h1 className="text-4xl font-bold">INVESTOR MATCHES</h1>
        <p className="mt-5 text-white/60">
          Your investor matching workspace is being prepared.
        </p>
        <Link
          href="/invest"
          className="mt-8 inline-block rounded-full bg-blue-600 px-6 py-3 font-semibold"
        >
          Back to INVEST
        </Link>
      </div>
    </main>
  );
}
