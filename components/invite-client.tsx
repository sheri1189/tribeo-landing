"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Info, MapPin, Smartphone } from "lucide-react";
import { LogoMark } from "@/components/logo";
import { AndroidButton, IosButton } from "@/components/ui";
import { inviteRpc, supabaseAnonKey, supabaseUrl } from "@/lib/site";

type InviteStatus =
  | "loading"
  | "valid"
  | "expired"
  | "used"
  | "revoked"
  | "not_found"
  | "error"
  | "not_configured";

interface InviteData {
  status: InviteStatus;
  senderFirstName?: string;
  senderCity?: string;
  senderPhotoUrl?: string;
  message?: string;
}

const statusCopy: Record<
  Exclude<InviteStatus, "loading" | "valid">,
  { title: string; text: string }
> = {
  expired: {
    title: "This invitation has expired",
    text: "Ask your friend to send you a fresh invitation from the Tribeo app, or download Tribeo and create your account to get started.",
  },
  used: {
    title: "This invitation was already used",
    text: "Invitation links can only be used once. If that was you, open Tribeo and sign in. Otherwise, ask your friend for a new link.",
  },
  revoked: {
    title: "This invitation is no longer valid",
    text: "The sender cancelled this invitation. You can still download Tribeo and create your own account.",
  },
  not_found: {
    title: "We could not find this invitation",
    text: "Check that the link is complete and has not been cut off by your messaging app, or ask your friend to send it again.",
  },
  error: {
    title: "Something went wrong",
    text: "We could not check this invitation right now. Check your connection and try opening the link again in a moment.",
  },
  not_configured: {
    title: "Invitations are not configured",
    text: "This website has not been connected to Tribeo invitations yet, so we cannot show who invited you. You can still download the app below.",
  },
};

function normalizeStatus(value: unknown): InviteStatus {
  if (
    value === "valid" ||
    value === "expired" ||
    value === "used" ||
    value === "revoked" ||
    value === "not_found"
  ) {
    return value;
  }
  return "not_found";
}

export function InviteClient({ token }: { token: string }) {
  const [invite, setInvite] = useState<InviteData>({ status: "loading" });

  useEffect(() => {
    let cancelled = false;

    async function load() {
      if (!supabaseUrl || !supabaseAnonKey) {
        if (!cancelled) {
          setInvite({ status: "not_configured" });
        }
        return;
      }
      try {
        const response = await fetch(
          `${supabaseUrl}/rest/v1/rpc/${inviteRpc}`,
          {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
              apikey: supabaseAnonKey,
              Authorization: `Bearer ${supabaseAnonKey}`,
            },
            body: JSON.stringify({ p_token: token }),
          },
        );
        if (!response.ok) {
          throw new Error(`Invitation lookup failed: ${response.status}`);
        }
        const payload: unknown = await response.json();
        const record = Array.isArray(payload) ? payload[0] : payload;
        if (!record || typeof record !== "object") {
          if (!cancelled) {
            setInvite({ status: "not_found" });
          }
          return;
        }
        const data = record as Record<string, unknown>;
        if (!cancelled) {
          setInvite({
            status: normalizeStatus(data.status),
            senderFirstName:
              typeof data.sender_first_name === "string"
                ? data.sender_first_name
                : undefined,
            senderCity:
              typeof data.sender_city === "string" ? data.sender_city : undefined,
            senderPhotoUrl:
              typeof data.sender_photo_url === "string"
                ? data.sender_photo_url
                : undefined,
            message: typeof data.message === "string" ? data.message : undefined,
          });
        }
      } catch {
        if (!cancelled) {
          setInvite({ status: "error" });
        }
      }
    }

    load();
    return () => {
      cancelled = true;
    };
  }, [token]);

  const deepLink = `tribeo://invite/${encodeURIComponent(token)}`;

  return (
    <section className="hero-glow relative overflow-hidden py-16 lg:py-28">
      <div aria-hidden="true" className="animate-orb absolute -left-24 top-16 h-80 w-80 rounded-full bg-primary/15 blur-3xl" />
      <div aria-hidden="true" className="animate-orb-delayed absolute -right-24 bottom-10 h-80 w-80 rounded-full bg-accent/15 blur-3xl" />
      <div aria-hidden="true" className="dot-grid absolute right-[8%] top-10 h-56 w-56 opacity-60" />
      <div className="relative z-10 mx-auto w-[min(calc(100%-2rem),780px)]">
        <div className="card-lift rounded-[36px] border border-border bg-surface p-8 text-center shadow-card sm:p-14">
          <div className="animate-chip-bob inline-block">
            <LogoMark className="mx-auto h-20 w-20" />
          </div>
          {invite.status === "loading" ? (
            <div aria-live="polite">
              <h1 className="mt-7 text-3xl font-extrabold tracking-tight text-text">
                Checking your invitation…
              </h1>
              <p className="mx-auto mt-4 max-w-[42ch] leading-relaxed text-text-2">
                One moment while we look up who invited you to Tribeo.
              </p>
              <div
                aria-hidden="true"
                className="mx-auto mt-8 h-2 w-48 overflow-hidden rounded-full bg-raised"
              >
                <div className="brand-gradient h-full w-1/2 animate-pulse rounded-full" />
              </div>
            </div>
          ) : invite.status === "valid" ? (
            <div>
              {invite.senderPhotoUrl ? (
                <Image
                  src={invite.senderPhotoUrl}
                  alt={
                    invite.senderFirstName
                      ? `Profile photo of ${invite.senderFirstName}`
                      : "Profile photo of the person who invited you"
                  }
                  width={96}
                  height={96}
                  unoptimized
                  className="mx-auto mt-7 h-24 w-24 rounded-full object-cover"
                />
              ) : null}
              <h1 className="mt-7 text-3xl font-extrabold tracking-tight text-text sm:text-4xl">
                {invite.senderFirstName
                  ? `${invite.senderFirstName} invited you to Tribeo`
                  : "You are invited to Tribeo"}
              </h1>
              {invite.senderCity ? (
                <p className="mt-3 inline-flex items-center gap-1.5 font-medium text-text-2">
                  <MapPin className="h-5 w-5 text-accent-text" aria-hidden="true" />
                  {invite.senderCity}
                </p>
              ) : null}
              {invite.message ? (
                <blockquote className="mx-auto mt-6 max-w-[46ch] rounded-[20px] bg-bg-soft px-6 py-5 text-left leading-relaxed text-text">
                  “{invite.message}”
                </blockquote>
              ) : null}
              <p className="mx-auto mt-6 max-w-[46ch] leading-relaxed text-text-2">
                Tribeo helps you find your tribe and meet in real life:
                discover people nearby, join Tribes and Events, and broadcast
                spontaneous Table Talk meetups.
              </p>
            </div>
          ) : (
            <div>
              <span className="mx-auto mt-7 flex h-14 w-14 items-center justify-center rounded-full bg-primary-soft text-primary">
                <Info className="h-7 w-7" aria-hidden="true" />
              </span>
              <h1 className="mt-6 text-3xl font-extrabold tracking-tight text-text">
                {statusCopy[invite.status].title}
              </h1>
              <p className="mx-auto mt-4 max-w-[46ch] leading-relaxed text-text-2">
                {statusCopy[invite.status].text}
              </p>
            </div>
          )}

          <div className="mt-9 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:flex-wrap">
            <AndroidButton />
            <IosButton />
          </div>
          <a
            href={deepLink}
            className="mt-4 inline-flex min-h-[52px] w-full items-center justify-center gap-2.5 rounded-[14px] border border-border bg-surface px-6 py-3 text-base font-semibold text-text transition hover:bg-raised sm:w-auto"
          >
            <Smartphone className="h-5 w-5" aria-hidden="true" />
            Open in Tribeo
          </a>
          <p className="mt-6 text-sm leading-relaxed text-text-2">
            Already have the app? Tap Open in Tribeo. New here?{" "}
            <Link
              href="/"
              className="font-semibold text-primary underline-offset-4 hover:underline"
            >
              See how Tribeo works
            </Link>
            . Tribeo is for people aged 18 and over.
          </p>
        </div>
      </div>
    </section>
  );
}
