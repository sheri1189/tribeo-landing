import Image from "next/image";
import { LogoMark } from "@/components/logo";
import type { ScreenInfo } from "@/lib/screens";

interface PhoneFrameProps {
  screen: ScreenInfo;
  priority?: boolean;
  className?: string;
  sizes?: string;
  compact?: boolean;
}

export function PhoneFrame({
  screen,
  priority = false,
  className = "",
  sizes = "(max-width: 640px) 70vw, 380px",
  compact = false,
}: PhoneFrameProps) {
  return (
    <div className={`relative mx-auto w-full max-w-[380px] ${className}`}>
      <div
        aria-hidden="true"
        className="absolute -right-[3px] top-28 h-16 w-[3px] rounded-full bg-neutral-400/70 dark:bg-neutral-600"
      />
      <div
        aria-hidden="true"
        className="absolute -left-[3px] top-24 h-10 w-[3px] rounded-full bg-neutral-400/70 dark:bg-neutral-600"
      />
      <div
        aria-hidden="true"
        className="absolute -left-[3px] top-36 h-14 w-[3px] rounded-full bg-neutral-400/70 dark:bg-neutral-600"
      />
      <div
        className={`relative overflow-hidden border border-black/20 bg-neutral-900 shadow-phone dark:border-white/15 ${
          compact ? "rounded-[1.5rem] p-[5px]" : "rounded-[2.6rem] p-[10px]"
        }`}
      >
        <div
          className={`relative overflow-hidden bg-bg-soft ${
            compact ? "rounded-[1.25rem]" : "rounded-[2.1rem]"
          }`}
        >
          <div
            aria-hidden="true"
            className={`absolute left-1/2 z-10 -translate-x-1/2 rounded-full bg-neutral-900 ${
              compact ? "top-1 h-[10px] w-[40px]" : "top-2 h-[22px] w-[86px]"
            }`}
          />
          {screen.exists ? (
            <Image
              src={screen.src}
              alt={screen.alt}
              width={780}
              height={1688}
              priority={priority}
              sizes={sizes}
              className="block h-auto w-full"
            />
          ) : (
            <div
              role="img"
              aria-label={screen.alt}
              className="flex aspect-[780/1688] w-full flex-col items-center justify-center gap-4 bg-primary-soft px-6 text-center"
            >
              <LogoMark className="h-14 w-14" />
              <p className="text-lg font-bold text-text">{screen.label}</p>
              <p className="text-sm leading-relaxed text-text-2">
                App screenshot coming soon.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
