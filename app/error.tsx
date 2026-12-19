"use client";

import Link from "next/link";
import { LogoMark } from "@/components/logo";

export default function ErrorPage({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <section className="hero-glow py-20 lg:py-28">
      <div className="mx-auto w-full max-w-[640px] px-4 text-center sm:px-6">
        <LogoMark className="mx-auto h-16 w-16" />
        <h1 className="mt-8 text-4xl font-extrabold tracking-tight text-text sm:text-5xl">
          Something went wrong.
        </h1>
        <p className="mx-auto mt-5 max-w-[46ch] text-lg leading-relaxed text-text-2">
          Sorry about that. Try again, or head back home — your tribe is still
          nearby.
        </p>
        <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
          <button
            type="button"
            onClick={reset}
            className="brand-gradient inline-flex min-h-[52px] items-center justify-center rounded-[14px] px-6 py-3 text-base font-semibold text-white transition hover:brightness-110"
          >
            Try again
          </button>
          <Link
            href="/"
            className="inline-flex min-h-[52px] items-center justify-center rounded-[14px] border border-border bg-surface px-6 py-3 text-base font-semibold text-text transition hover:bg-raised"
          >
            Back to home
          </Link>
        </div>
      </div>
    </section>
  );
}
