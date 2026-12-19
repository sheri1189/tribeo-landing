import Link from "next/link";
import { LogoMark } from "@/components/logo";
import { AndroidButton } from "@/components/ui";

export default function NotFound() {
  return (
    <section className="hero-glow py-20 lg:py-28">
      <div className="mx-auto w-full max-w-[640px] px-4 text-center sm:px-6">
        <LogoMark className="mx-auto h-16 w-16" />
        <p className="mt-8 text-sm font-bold uppercase tracking-widest text-primary">
          Page not found
        </p>
        <h1 className="mt-3 text-4xl font-extrabold tracking-tight text-text sm:text-5xl">
          This page wandered off.
        </h1>
        <p className="mx-auto mt-5 max-w-[46ch] text-lg leading-relaxed text-text-2">
          The link may be old or mistyped. Head back home to find your tribe,
          or download Tribeo for Android and meet in real life.
        </p>
        <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
          <Link
            href="/"
            className="inline-flex min-h-[52px] items-center justify-center rounded-[14px] border border-border bg-surface px-6 py-3 text-base font-semibold text-text transition hover:bg-raised"
          >
            Back to home
          </Link>
          <AndroidButton />
        </div>
      </div>
    </section>
  );
}
