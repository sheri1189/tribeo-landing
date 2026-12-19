import Link from "next/link";
import { ArrowRight, BadgeCheck, Coffee } from "lucide-react";
import { HeroVisual } from "@/components/hero-visual";
import { PhoneFrame } from "@/components/phone-frame";
import { Reveal } from "@/components/reveal";
import { AndroidButton, Container, IosButton } from "@/components/ui";
import { getScreen } from "@/lib/screens";

export function Hero() {
  const discover = getScreen("discover");
  const tableTalk = getScreen("tableTalk");

  return (
    <section className="hero-glow relative overflow-hidden">
      <div aria-hidden="true" className="dot-grid absolute left-[4%] top-10 h-72 w-72 opacity-60" />
      <div aria-hidden="true" className="animate-orb absolute -left-32 top-1/3 h-96 w-96 rounded-full bg-accent/15 blur-3xl" />
      <div aria-hidden="true" className="animate-orb-delayed absolute -right-24 top-6 h-[28rem] w-[28rem] rounded-full bg-primary/20 blur-3xl" />
      <Container className="grid items-center gap-16 pb-20 pt-14 sm:pt-20 lg:grid-cols-[1.02fr_0.98fr] lg:pb-28 lg:pt-24 xl:gap-20">
        <div>
          <Reveal>
          <p className="inline-flex items-center gap-2.5 rounded-full border border-border bg-surface px-5 py-2.5 text-sm font-semibold text-text-2 shadow-card">
            <span className="live-dot h-2.5 w-2.5 rounded-full bg-accent" aria-hidden="true" />
            Now on Android · iOS coming soon
          </p>
          </Reveal>
          <Reveal delay={0.08}>
          <h1 className="mt-7 text-[2.9rem] font-extrabold leading-[1.02] tracking-tight text-text sm:text-7xl xl:text-[5.6rem]">
            Find your tribe.
            <span className="text-shimmer block">Meet in real life.</span>
          </h1>
          </Reveal>
          <Reveal delay={0.16}>
          <p className="mt-7 max-w-[38rem] text-lg leading-relaxed text-text-2 sm:text-[1.35rem] sm:leading-relaxed">
            Tribeo helps you discover compatible people nearby, make friends,
            join Tribes and Events, and turn a quick hello into coffee, a hike
            or a game night — with verified profiles and your exact location
            never shown.
          </p>
          </Reveal>
          <Reveal delay={0.24}>
          <div className="mt-10 flex flex-wrap items-center gap-3.5">
            <AndroidButton />
            <Link
              href="#how-it-works"
              className="btn-shine link-arrow inline-flex min-h-[56px] items-center justify-center gap-2 rounded-[14px] border border-border bg-surface px-7 py-3.5 text-base font-semibold text-text hover:bg-raised"
            >
              See how it works
              <ArrowRight className="h-5 w-5" aria-hidden="true" />
            </Link>
            <IosButton />
          </div>
          </Reveal>
          <Reveal delay={0.32}>
          <ul className="mt-10 flex flex-wrap gap-x-7 gap-y-3 text-base font-medium text-text-2">
            <li className="inline-flex items-center gap-2">
              <BadgeCheck className="h-5 w-5 text-accent-text" aria-hidden="true" />
              Verified profiles
            </li>
            <li className="inline-flex items-center gap-2">
              <BadgeCheck className="h-5 w-5 text-accent-text" aria-hidden="true" />
              Approximate distance only
            </li>
            <li className="inline-flex items-center gap-2">
              <BadgeCheck className="h-5 w-5 text-accent-text" aria-hidden="true" />
              Block and report built in
            </li>
          </ul>
          </Reveal>
        </div>
        <Reveal delay={0.15}>
          <HeroVisual
            front={
              <PhoneFrame
                screen={discover}
                priority
                sizes="(max-width: 640px) 56vw, 380px"
              />
            }
            back={
              <PhoneFrame
                screen={tableTalk}
                sizes="(max-width: 640px) 52vw, 350px"
              />
            }
            chip={
              <div className="flex max-w-[280px] items-center gap-3 rounded-[20px] border border-border bg-surface p-4 shadow-card">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-accent-soft text-accent-text">
                  <Coffee className="h-6 w-6" aria-hidden="true" />
                </span>
                <span>
                  <span className="block text-[0.95rem] font-bold leading-snug text-text">
                    Coffee at Blue Door Coffee
                  </span>
                  <span className="mt-0.5 flex items-center gap-1.5 text-sm font-semibold text-accent-text">
                    <span className="live-dot h-2 w-2 rounded-full bg-accent" aria-hidden="true" />
                    Live now · 42 min left
                  </span>
                </span>
              </div>
            }
            badge={
              <div className="flex items-center gap-2 rounded-full border border-border bg-surface px-5 py-3 text-sm font-bold text-text shadow-card">
                <BadgeCheck className="h-5 w-5 text-accent-text" aria-hidden="true" />
                Verified
              </div>
            }
          />
        </Reveal>
      </Container>
    </section>
  );
}
