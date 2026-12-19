import {
  BadgeCheck,
  CalendarDays,
  Coffee,
  Compass,
  MessagesSquare,
  Sparkles,
  UserPlus,
  Users,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

const words: { icon: LucideIcon; label: string }[] = [
  { icon: Compass, label: "Discover" },
  { icon: Users, label: "Tribes" },
  { icon: Coffee, label: "Table Talk" },
  { icon: CalendarDays, label: "Events" },
  { icon: UserPlus, label: "Friends" },
  { icon: BadgeCheck, label: "Verified" },
  { icon: MessagesSquare, label: "Chat & calls" },
  { icon: Sparkles, label: "AI Autopilot" },
];

function MarqueeRow({ hidden = false }: { hidden?: boolean }) {
  return (
    <ul
      aria-hidden={hidden || undefined}
      className="flex shrink-0 items-center"
    >
      {words.map((word) => (
        <li
          key={word.label}
          className="flex items-center gap-3 whitespace-nowrap px-7 text-lg font-extrabold tracking-tight text-white sm:px-10 sm:text-2xl"
        >
          <word.icon className="h-6 w-6 text-white/85 sm:h-7 sm:w-7" aria-hidden="true" />
          {word.label}
          <span aria-hidden="true" className="ml-7 h-2 w-2 rounded-full bg-white/50 sm:ml-10" />
        </li>
      ))}
    </ul>
  );
}

export function Marquee() {
  return (
    <section aria-label="Tribeo features" className="overflow-hidden py-6 sm:py-8">
      <div className="marquee-band animated-gradient -mx-4 -rotate-1 overflow-hidden py-4 shadow-card sm:py-5">
        <div className="marquee-track">
          <MarqueeRow />
          <MarqueeRow hidden />
        </div>
      </div>
    </section>
  );
}
