import type { ReactNode } from "react";
import { Apple, Download } from "lucide-react";
import { apkUrl, iosUrl } from "@/lib/site";

export function Container({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={`relative z-10 mx-auto w-[min(calc(100%-2rem),1840px)] sm:w-[min(calc(100%-3rem),1840px)] xl:w-[min(calc(100%-5rem),1840px)] ${className}`}>
      {children}
    </div>
  );
}

export function SectionHeading({
  title,
  intro,
  align = "left",
}: {
  title: string;
  intro?: string;
  align?: "left" | "center";
}) {
  const alignment = align === "center" ? "mx-auto text-center" : "";
  return (
    <div className={`max-w-[64rem] ${alignment}`}>
      <h2 className="text-4xl font-extrabold tracking-tight text-text sm:text-5xl xl:text-[3.6rem] xl:leading-[1.05]">
        {title}
      </h2>
      {intro ? (
        <p className="mt-5 max-w-[70ch] text-lg leading-relaxed text-text-2 sm:text-xl">{intro}</p>
      ) : null}
    </div>
  );
}

export function AndroidButton({
  label = "Download for Android",
  variant = "gradient",
  className = "",
}: {
  label?: string;
  variant?: "gradient" | "white";
  className?: string;
}) {
  const styles =
    variant === "white"
      ? "bg-white text-[#4A2FD4] hover:bg-white/90"
      : "brand-gradient text-white hover:brightness-110 active:brightness-95";
  return (
    <a
      href={apkUrl}
      download
      className={`btn-shine inline-flex min-h-[56px] items-center justify-center gap-2.5 rounded-[14px] px-7 py-3.5 text-base font-semibold shadow-card ${styles} ${className}`}
    >
      <Download className="h-5 w-5" aria-hidden="true" />
      {label}
    </a>
  );
}

export function IosButton({
  variant = "default",
  className = "",
}: {
  variant?: "default" | "onGradient";
  className?: string;
}) {
  if (iosUrl) {
    return (
      <a
        href={iosUrl}
        className={`btn-shine inline-flex min-h-[56px] items-center justify-center gap-2.5 rounded-[14px] border border-border bg-surface px-7 py-3.5 text-base font-semibold text-text hover:bg-raised ${className}`}
      >
        <Apple className="h-5 w-5" aria-hidden="true" />
        Download for iOS
      </a>
    );
  }
  const styles =
    variant === "onGradient"
      ? "border-white/50 bg-white/10 text-white"
      : "border-border bg-bg-soft text-muted";
  return (
    <span
      aria-disabled="true"
      title="Tribeo for iPhone is not available yet"
      className={`inline-flex min-h-[56px] cursor-not-allowed items-center justify-center gap-2.5 rounded-[14px] border px-7 py-3.5 text-base font-semibold ${styles} ${className}`}
    >
      <Apple className="h-5 w-5" aria-hidden="true" />
      iOS coming soon
    </span>
  );
}
