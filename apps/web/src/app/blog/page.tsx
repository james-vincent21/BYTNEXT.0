import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Blog | BytNext",
  description: "Updates and practical insights from the BytNext team.",
};

export default function BlogPage() {
  return (
    <main className="min-h-screen bg-black px-6 text-white sm:px-10 lg:px-16">
      <header className="mx-auto flex h-20 max-w-7xl items-center justify-between border-b border-white/15 sm:h-24">
        <Link className="text-3xl font-semibold tracking-[-.06em] sm:text-4xl" href="/">BytNext</Link>
        <Link className="text-sm text-white/65 transition hover:text-white" href="/">Back to home</Link>
      </header>

      <section className="mx-auto max-w-7xl py-24 sm:py-36">
        <p className="text-xs font-medium uppercase tracking-[.18em] text-white/50">BYTNEXT JOURNAL</p>
        <h1 className="mt-7 text-6xl font-medium tracking-[-.065em] sm:text-8xl">Ideas in motion.</h1>
        <p className="mt-6 max-w-2xl text-lg leading-8 text-white/60 sm:text-xl">
          Notes on infrastructure, software, proxies, and applied AI from the BytNext team.
        </p>

        <div className="mt-20 border-t border-white/15 py-10 sm:mt-28">
          <p className="text-sm text-white/45">01 <span className="mx-4">/</span> FIRST EDITION</p>
          <div className="mt-8 flex flex-col justify-between gap-8 sm:flex-row sm:items-end">
            <div>
              <h2 className="text-2xl font-medium sm:text-3xl">Fresh perspectives are on the way.</h2>
              <p className="mt-3 text-white/55">We’re preparing practical guides and updates. Check back soon.</p>
            </div>
            <a className="w-fit border-b border-white/50 pb-2 text-sm transition hover:border-white" href="mailto:hello@bytnext.com">Talk to our team</a>
          </div>
        </div>
      </section>
    </main>
  );
}
