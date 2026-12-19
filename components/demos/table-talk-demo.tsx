"use client";

import { useEffect, useMemo, useState } from "react";
import { BookOpen, Coffee, MapPin, Sandwich } from "lucide-react";
import type { LucideIcon } from "lucide-react";

type Category = "Coffee" | "Lunch" | "Study";

const categories: { name: Category; icon: LucideIcon; note: string }[] = [
  { name: "Coffee", icon: Coffee, note: "Grabbing a coffee. Come say hi!" },
  { name: "Lunch", icon: Sandwich, note: "Lunch break. Join my table!" },
  { name: "Study", icon: BookOpen, note: "Quiet study session. Bring your laptop." },
];

const durations = [30, 45, 60, 90, 120];

function formatClock(date: Date): string {
  return date.toLocaleTimeString("en-US", {
    hour: "numeric",
    minute: "2-digit",
  });
}

function formatCountdown(totalSeconds: number): string {
  const hours = Math.floor(totalSeconds / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;
  if (hours > 0) {
    return `${hours} h ${minutes} min left`;
  }
  if (minutes > 0) {
    return `${minutes} min ${seconds.toString().padStart(2, "0")} sec left`;
  }
  return `${seconds} sec left`;
}

export function TableTalkDemo() {
  const [category, setCategory] = useState<Category>("Coffee");
  const [venue, setVenue] = useState("Blue Door Coffee");
  const [duration, setDuration] = useState(60);
  const [secondsLeft, setSecondsLeft] = useState(60 * 60);
  const [startedAt, setStartedAt] = useState<Date | null>(null);

  useEffect(() => {
    setStartedAt(new Date());
  }, []);

  useEffect(() => {
    setSecondsLeft(duration * 60);
  }, [duration]);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setSecondsLeft((value) => (value > 0 ? value - 1 : 0));
    }, 1000);
    return () => window.clearInterval(timer);
  }, []);

  const active = categories.find((item) => item.name === category) ?? categories[0];
  const venueName = venue.trim() || "Your venue";

  const timeRange = useMemo(() => {
    if (!startedAt) {
      return "";
    }
    const end = new Date(startedAt.getTime() + duration * 60 * 1000);
    return `${formatClock(startedAt)} – ${formatClock(end)}`;
  }, [startedAt, duration]);

  return (
    <div className="grid gap-8 lg:grid-cols-2">
      <div>
        <fieldset>
          <legend className="text-base font-bold text-text">
            What are you up for?
          </legend>
          <div className="mt-3 flex flex-wrap gap-2.5" role="radiogroup" aria-label="Category">
            {categories.map((item) => {
              const selected = item.name === category;
              return (
                <button
                  key={item.name}
                  type="button"
                  role="radio"
                  aria-checked={selected}
                  onClick={() => setCategory(item.name)}
                  className={`inline-flex min-h-12 items-center gap-2 rounded-full border px-6 text-base font-semibold transition-all duration-300 hover:-translate-y-0.5 hover:scale-[1.03] ${
                    selected
                      ? "border-primary bg-primary text-white shadow-card"
                      : "border-border bg-surface text-text hover:bg-raised"
                  }`}
                >
                  <item.icon className="h-5 w-5" aria-hidden="true" />
                  {item.name}
                </button>
              );
            })}
          </div>
        </fieldset>

        <div className="mt-7">
          <label htmlFor="demo-venue" className="text-base font-bold text-text">
            Venue name
          </label>
          <input
            id="demo-venue"
            type="text"
            value={venue}
            maxLength={48}
            onChange={(event) => setVenue(event.target.value)}
            placeholder="Blue Door Coffee"
            className="mt-2.5 min-h-[56px] w-full rounded-[14px] border border-border bg-surface px-4 text-base text-text transition placeholder:text-muted focus:border-primary"
          />
          <p className="mt-2 text-sm leading-relaxed text-text-2">
            In the app, people nearby see the venue and approximate distance —
            never your exact location.
          </p>
        </div>

        <div className="mt-7">
          <label htmlFor="demo-duration" className="text-base font-bold text-text">
            How long will you be there?
          </label>
          <select
            id="demo-duration"
            value={duration}
            onChange={(event) => setDuration(Number(event.target.value))}
            className="mt-2.5 min-h-[56px] w-full rounded-[14px] border border-border bg-surface px-4 text-base text-text transition focus:border-primary"
          >
            {durations.map((minutes) => (
              <option key={minutes} value={minutes}>
                {minutes >= 60
                  ? `${minutes / 60} hour${minutes > 60 ? "s" : ""}`
                  : `${minutes} minutes`}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <p className="text-base font-bold text-text">Live preview</p>
        <div key={`${category}-${duration}`} className="animate-pop card-lift mt-3 rounded-[28px] border border-primary/25 bg-surface p-7 shadow-card sm:p-8">
          <div className="flex items-center justify-between gap-3">
            <span className="inline-flex items-center gap-2 rounded-full bg-accent-soft px-3.5 py-1.5 text-sm font-bold text-accent-text">
              <span className="live-dot h-2.5 w-2.5 rounded-full bg-accent" aria-hidden="true" />
              Live
            </span>
            <span aria-hidden="true" className="text-sm font-bold text-primary">
              {formatCountdown(secondsLeft)}
            </span>
          </div>
          <h3 className="mt-4 text-2xl font-extrabold tracking-tight text-text">
            {category} at {venueName}
          </h3>
          <p className="mt-2.5 flex flex-wrap items-center gap-x-4 gap-y-1 text-[0.95rem] font-medium text-text-2">
            <span>{timeRange || "Starting now"}</span>
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="h-4 w-4" aria-hidden="true" />
              0.8 mi away (sample)
            </span>
          </p>
          <p className="mt-3 leading-relaxed text-text-2">{active.note}</p>
          <div className="mt-5 flex items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <span
                aria-hidden="true"
                className="flex h-11 w-11 items-center justify-center rounded-full bg-primary text-sm font-bold text-white"
              >
                You
              </span>
              <span className="text-sm font-medium text-text-2">
                1 of 4 joined (sample)
              </span>
            </div>
            <span className="inline-flex min-h-11 items-center rounded-[14px] bg-primary px-6 font-semibold text-white">
              Join
            </span>
          </div>
        </div>
        <p className="sr-only" aria-live="polite">
          Preview: {category} at {venueName}, {timeRange}, {duration} minutes.
        </p>
        <p className="mt-3 text-sm text-text-2">
          This preview runs entirely in your browser. Nothing is posted.
        </p>
      </div>
    </div>
  );
}
