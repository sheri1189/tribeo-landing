import Link from "next/link";
import {
  ArrowRight,
  CalendarDays,
  Coffee,
  Compass,
  Heart,
  MessagesSquare,
  ShieldCheck,
  SlidersHorizontal,
  Sparkles,
  TicketCheck,
  UserPlus,
  Users,
  Video,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { PhoneFrame } from "@/components/phone-frame";
import { Reveal } from "@/components/reveal";
import { Container, SectionHeading } from "@/components/ui";
import { getScreen } from "@/lib/screens";
import type { ScreenInfo } from "@/lib/screens";

interface Bullet {
  icon: LucideIcon;
  text: string;
}

function BulletList({ bullets }: { bullets: Bullet[] }) {
  return (
    <ul className="mt-6 space-y-3.5">
      {bullets.map((bullet) => (
        <li key={bullet.text} className="flex items-start gap-3 leading-relaxed text-text-2">
          <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-accent-soft text-accent-text">
            <bullet.icon className="h-4 w-4" aria-hidden="true" />
          </span>
          {bullet.text}
        </li>
      ))}
    </ul>
  );
}

function CroppedPhone({ screen }: { screen: ScreenInfo }) {
  return (
    <div className="relative mt-10 h-[460px] overflow-hidden" aria-hidden="false">
      <div className="phone-tilt mx-auto w-[300px]">
        <PhoneFrame screen={screen} sizes="300px" />
      </div>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-surface to-transparent"
      />
    </div>
  );
}

export function Features() {
  const discover = getScreen("discover");
  const friends = getScreen("friends");
  const tribe = getScreen("tribe");
  const event = getScreen("event");
  const chat = getScreen("chat");
  const tableTalk = getScreen("tableTalk");
  const autopilot = getScreen("autopilot");

  return (
    <section id="features" className="relative overflow-hidden bg-bg-soft py-20 lg:py-32">
      <div aria-hidden="true" className="animate-orb absolute -left-40 top-40 h-[26rem] w-[26rem] rounded-full bg-primary/10 blur-3xl" />
      <div aria-hidden="true" className="animate-orb-delayed absolute -right-40 bottom-40 h-[26rem] w-[26rem] rounded-full bg-accent/10 blur-3xl" />
      <Container>
        <Reveal>
          <SectionHeading
            title="Everything you need to go from hello to hanging out"
            intro="Discover people, build your circle, and make real plans — in one app designed for meeting in person, not for scrolling."
          />
        </Reveal>

        <Reveal className="mt-16">
          <div className="grid items-center gap-10 overflow-hidden card-lift rounded-[32px] border border-border bg-surface p-7 shadow-card sm:p-10 lg:grid-cols-2 lg:p-16 xl:p-20">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full bg-primary-soft px-3.5 py-1.5 text-sm font-bold text-primary">
                <Compass className="h-4 w-4" aria-hidden="true" />
                Discover
              </span>
              <h3 className="mt-5 text-3xl font-extrabold tracking-tight text-text sm:text-4xl">
                People nearby who actually share your interests
              </h3>
              <p className="mt-4 text-lg leading-relaxed text-text-2">
                Swipe through verified profiles near you, filtered the way you
                like. Every card shows shared interests and mutual friends, so
                a first hello never has to start from zero.
              </p>
              <BulletList
                bullets={[
                  { icon: SlidersHorizontal, text: "Filters for distance, interests and more, plus Recommended, Nearby and Similar interests views." },
                  { icon: Heart, text: "Like, pass, or send a friend request straight from the card." },
                  { icon: Users, text: "Mutual friends and shared interests shown up front, with approximate distance only." },
                ]}
              />
            </div>
            <div className="relative">
              <div
                aria-hidden="true"
                className="absolute left-1/2 top-1/2 h-[80%] w-[80%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary-soft blur-2xl"
              />
              <div className="phone-tilt relative">
                <PhoneFrame screen={discover} />
              </div>
            </div>
          </div>
        </Reveal>

        <div className="mt-7 grid gap-7 lg:grid-cols-2">
          <Reveal>
            <article className="h-full overflow-hidden card-lift rounded-[32px] border border-border bg-surface px-7 pt-9 shadow-card sm:px-9">
              <span className="inline-flex items-center gap-2 rounded-full bg-accent-soft px-3.5 py-1.5 text-sm font-bold text-accent-text">
                <UserPlus className="h-4 w-4" aria-hidden="true" />
                Friends and follows
              </span>
              <h3 className="mt-5 text-2xl font-extrabold tracking-tight text-text">
                Friend requests with a real introduction
              </h3>
              <p className="mt-3 leading-relaxed text-text-2">
                Requests can carry a short personal message and show your
                mutual friends, so you know why someone is saying hello before
                you accept. Follow people to keep up without a formal request.
              </p>
              <CroppedPhone screen={friends} />
            </article>
          </Reveal>
          <Reveal delay={0.08}>
            <article className="h-full overflow-hidden card-lift rounded-[32px] border border-border bg-surface px-7 pt-9 shadow-card sm:px-9">
              <span className="inline-flex items-center gap-2 rounded-full bg-primary-soft px-3.5 py-1.5 text-sm font-bold text-primary">
                <Users className="h-4 w-4" aria-hidden="true" />
                Tribes
              </span>
              <h3 className="mt-5 text-2xl font-extrabold tracking-tight text-text">
                Groups that meet, not just chat
              </h3>
              <p className="mt-3 leading-relaxed text-text-2">
                Join a Tribe around hiking, board games, studying or anything
                else. Each Tribe has its own chat, events and member list, so
                the next plan is always one tap away.
              </p>
              <CroppedPhone screen={tribe} />
            </article>
          </Reveal>
        </div>

        <Reveal className="mt-7">
          <div className="grid items-center gap-10 overflow-hidden card-lift rounded-[32px] border border-border bg-surface p-7 shadow-card sm:p-10 lg:grid-cols-2 lg:p-16 xl:p-20">
            <div className="relative order-2 lg:order-1">
              <div
                aria-hidden="true"
                className="absolute left-1/2 top-1/2 h-[80%] w-[80%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent-soft blur-2xl"
              />
              <div className="phone-tilt relative">
                <PhoneFrame screen={event} />
              </div>
            </div>
            <div className="order-1 lg:order-2">
              <span className="inline-flex items-center gap-2 rounded-full bg-accent-soft px-3.5 py-1.5 text-sm font-bold text-accent-text">
                <CalendarDays className="h-4 w-4" aria-hidden="true" />
                Events
              </span>
              <h3 className="mt-5 text-3xl font-extrabold tracking-tight text-text sm:text-4xl">
                Real plans, with a seat saved for you
              </h3>
              <p className="mt-4 text-lg leading-relaxed text-text-2">
                Every event shows the host, time, place, distance and exactly
                how many seats are left. When it fills up, join the waiting
                list instead of guessing.
              </p>
              <BulletList
                bullets={[
                  { icon: TicketCheck, text: "Seat limits and a waiting list, so hosts know who is really coming." },
                  { icon: UserPlus, text: "Bring a friend: invite them and the host approves before their seat is confirmed." },
                  { icon: Users, text: "See which of your friends are already going before you join." },
                ]}
              />
              <Link
                href="#events"
                className="mt-7 inline-flex min-h-11 items-center gap-2 link-arrow font-semibold text-primary underline-offset-4 hover:underline"
              >
                Try the seat counter demo
                <ArrowRight className="h-5 w-5" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </Reveal>

        <div className="mt-7 grid gap-7 lg:grid-cols-5">
          <Reveal className="lg:col-span-3">
            <article className="grid h-full items-center gap-8 overflow-hidden card-lift rounded-[32px] border border-border bg-surface p-7 shadow-card sm:grid-cols-2 sm:p-9">
              <div>
                <span className="inline-flex items-center gap-2 rounded-full bg-primary-soft px-3.5 py-1.5 text-sm font-bold text-primary">
                  <MessagesSquare className="h-4 w-4" aria-hidden="true" />
                  Messaging and calls
                </span>
                <h3 className="mt-5 text-2xl font-extrabold tracking-tight text-text">
                  Chat, voice and video in one place
                </h3>
                <p className="mt-3 leading-relaxed text-text-2">
                  Message friends and Tribes, see who is online, and jump into
                  a voice or video call when typing is too slow for making
                  plans.
                </p>
                <BulletList
                  bullets={[
                    { icon: Video, text: "Voice and video calls from any one-to-one chat." },
                    { icon: Sparkles, text: "Optional AI Autopilot replies, always labeled as automated." },
                  ]}
                />
              </div>
              <div className="relative h-[500px] overflow-hidden sm:h-[560px]">
                <div className="phone-tilt mx-auto w-[280px]">
                  <PhoneFrame screen={chat} sizes="280px" />
                </div>
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-surface to-transparent"
                />
              </div>
            </article>
          </Reveal>
          <div className="grid gap-7 lg:col-span-2">
            <Reveal delay={0.05}>
              <article className="overflow-hidden card-lift rounded-[32px] border border-border bg-surface p-7 shadow-card">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <span className="inline-flex items-center gap-2 rounded-full bg-accent-soft px-3.5 py-1.5 text-sm font-bold text-accent-text">
                      <Coffee className="h-4 w-4" aria-hidden="true" />
                      Table Talk
                    </span>
                    <h3 className="mt-4 text-xl font-extrabold tracking-tight text-text">
                      Spontaneous meetups, broadcast live
                    </h3>
                    <p className="mt-2 leading-relaxed text-text-2">
                      At a café for the next hour? Broadcast it and let nearby
                      people join your table.
                    </p>
                    <Link
                      href="#table-talk"
                      className="mt-3 inline-flex min-h-11 items-center gap-2 link-arrow font-semibold text-primary underline-offset-4 hover:underline"
                    >
                      See Table Talk
                      <ArrowRight className="h-5 w-5" aria-hidden="true" />
                    </Link>
                  </div>
                  <div className="relative hidden h-[230px] w-[128px] shrink-0 overflow-hidden rounded-[1.4rem] sm:block">
                    <PhoneFrame screen={tableTalk} sizes="128px" compact className="max-w-[128px]" />
                  </div>
                </div>
              </article>
            </Reveal>
            <Reveal delay={0.1}>
              <article className="overflow-hidden card-lift rounded-[32px] border border-border bg-surface p-7 shadow-card">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <span className="inline-flex items-center gap-2 rounded-full bg-primary-soft px-3.5 py-1.5 text-sm font-bold text-primary">
                      <Sparkles className="h-4 w-4" aria-hidden="true" />
                      AI Autopilot
                    </span>
                    <h3 className="mt-4 text-xl font-extrabold tracking-tight text-text">
                      Replies while you are busy
                    </h3>
                    <p className="mt-2 leading-relaxed text-text-2">
                      Optional, labeled as automated, and limited by you —
                      tone, schedule and a daily cap.
                    </p>
                    <Link
                      href="#autopilot"
                      className="mt-3 inline-flex min-h-11 items-center gap-2 link-arrow font-semibold text-primary underline-offset-4 hover:underline"
                    >
                      How Autopilot works
                      <ArrowRight className="h-5 w-5" aria-hidden="true" />
                    </Link>
                  </div>
                  <div className="relative hidden h-[230px] w-[128px] shrink-0 overflow-hidden rounded-[1.4rem] sm:block">
                    <PhoneFrame screen={autopilot} sizes="128px" compact className="max-w-[128px]" />
                  </div>
                </div>
              </article>
            </Reveal>
            <Reveal delay={0.15}>
              <article className="card-lift rounded-[32px] border border-border bg-surface p-7 shadow-card">
                <span className="inline-flex items-center gap-2 rounded-full bg-accent-soft px-3.5 py-1.5 text-sm font-bold text-accent-text">
                  <ShieldCheck className="h-4 w-4" aria-hidden="true" />
                  Safety and privacy
                </span>
                <h3 className="mt-4 text-xl font-extrabold tracking-tight text-text">
                  Verified people, private by default
                </h3>
                <p className="mt-2 leading-relaxed text-text-2">
                  Verified badges, approximate distance only, a private
                  verification selfie that is never shown publicly, and block
                  and report on every profile.
                </p>
                <Link
                  href="#safety"
                  className="mt-3 inline-flex min-h-11 items-center gap-2 link-arrow font-semibold text-primary underline-offset-4 hover:underline"
                >
                  Read about safety
                  <ArrowRight className="h-5 w-5" aria-hidden="true" />
                </Link>
              </article>
            </Reveal>
          </div>
        </div>
      </Container>
    </section>
  );
}
