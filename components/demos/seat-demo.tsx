"use client";

import { useState } from "react";
import { CalendarDays, MapPin } from "lucide-react";

const totalSeats = 10;
const sampleConfirmed = 4;

export function SeatDemo() {
  const [joined, setJoined] = useState(false);
  const confirmed = sampleConfirmed + (joined ? 1 : 0);
  const seatsLeft = totalSeats - confirmed;
  const percent = Math.round((confirmed / totalSeats) * 100);

  return (
    <div className="card-lift rounded-[28px] border border-border bg-surface p-7 shadow-card sm:p-9">
      <span className="inline-flex rounded-full bg-primary-soft px-3.5 py-1.5 text-sm font-bold text-primary">
        Sports
      </span>
      <h3 className="mt-4 text-2xl font-extrabold tracking-tight text-text">
        Saturday Pickup Basketball
      </h3>
      <p className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-1.5 font-medium text-text-2">
        <span className="inline-flex items-center gap-2">
          <CalendarDays className="h-5 w-5 text-primary" aria-hidden="true" />
          Sat, Jan 17 · 4:00 – 6:00 PM
        </span>
        <span className="inline-flex items-center gap-2">
          <MapPin className="h-5 w-5 text-accent-text" aria-hidden="true" />
          Riverside Park Courts · 3.2 mi away
        </span>
      </p>

      <div className="mt-6 rounded-[20px] border border-border bg-bg-soft p-5">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <p key={seatsLeft} className="animate-pop text-xl font-extrabold text-text" aria-live="polite">
            {seatsLeft} of {totalSeats} seats left
          </p>
          <p className="text-sm font-medium text-text-2">
            {confirmed} confirmed (sample)
          </p>
        </div>
        <div
          role="progressbar"
          aria-label="Seats confirmed"
          aria-valuemin={0}
          aria-valuemax={totalSeats}
          aria-valuenow={confirmed}
          aria-valuetext={`${confirmed} of ${totalSeats} seats confirmed`}
          className="mt-3.5 h-3.5 overflow-hidden rounded-full bg-raised"
        >
          <div
            className="brand-gradient h-full rounded-full transition-all duration-700 ease-out"
            style={{ width: `${percent}%` }}
          />
        </div>
        <p className="mt-3 text-sm leading-relaxed text-text-2">
          {joined
            ? "You are in. Your seat is saved — cancel any time and it opens up for the waiting list."
            : "Join to save your seat. If the event fills up, you can join the waiting list instead."}
        </p>
      </div>

      <div className="mt-6 flex flex-wrap gap-3">
        {joined ? (
          <button
            type="button"
            onClick={() => setJoined(false)}
            className="btn-shine inline-flex min-h-[56px] items-center justify-center rounded-[14px] border border-border bg-surface px-8 text-base font-semibold text-text hover:bg-raised"
          >
            Cancel my seat
          </button>
        ) : (
          <button
            type="button"
            onClick={() => setJoined(true)}
            className="btn-shine brand-gradient inline-flex min-h-[56px] items-center justify-center rounded-[14px] px-8 text-base font-semibold text-white hover:brightness-110"
          >
            Join event
          </button>
        )}
      </div>
      <p className="mt-4 text-sm text-text-2">
        Sample event for illustration. This demo runs entirely in your browser.
      </p>
    </div>
  );
}
