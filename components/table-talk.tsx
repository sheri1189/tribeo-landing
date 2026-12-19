import type { CSSProperties } from "react";
import dynamic from "next/dynamic";
import { Clock, Coffee, MapPin } from "lucide-react";
import { PhoneFrame } from "@/components/phone-frame";
import { Reveal } from "@/components/reveal";
import { Container, SectionHeading } from "@/components/ui";
import { getScreen } from "@/lib/screens";

const TableTalkDemo = dynamic(
  () =>
    import("@/components/demos/table-talk-demo").then(
      (mod) => mod.TableTalkDemo,
    ),
  {
    loading: () => (
      <p className="rounded-[24px] border border-border bg-surface p-6 text-text-2">
        Loading the interactive preview…
      </p>
    ),
  },
);

const points = [
  {
    icon: Coffee,
    title: "Spontaneous, not scheduled",
    text: "Already at a café, library or lunch spot? Broadcast for the next 30 minutes to 2 hours and let people nearby join you.",
  },
  {
    icon: Clock,
    title: "Live countdown, then it ends",
    text: "Every broadcast shows how much time is left and closes automatically when your window ends. No stale plans.",
  },
  {
    icon: MapPin,
    title: "Venue and distance, not your address",
    text: "People see the place and roughly how far away it is. Your exact location is never shown.",
  },
];

export function TableTalk() {
  const tableTalk = getScreen("tableTalk");

  return (
    <section id="table-talk" className="relative overflow-hidden bg-bg-soft py-20 lg:py-32">
      <div aria-hidden="true" className="animate-orb absolute -right-32 top-24 h-96 w-96 rounded-full bg-accent/12 blur-3xl" />
      <div aria-hidden="true" className="dot-grid absolute bottom-16 left-[2%] h-64 w-64 opacity-50" />
      <Container>
        <div className="grid items-start gap-14 lg:grid-cols-[1.05fr_0.95fr] xl:gap-20">
          <div className="lg:sticky lg:top-24">
            <Reveal>
              <SectionHeading
                title="Table Talk: plans that start in the next hour"
                intro="The best meetups are often unplanned. Table Talk lets you broadcast where you will be — \u201cCoffee at Blue Door Coffee, 5:00 to 6:00 PM, come join\u201d — and nearby people can tap Join and show up."
              />
              <ul className="mt-9 space-y-6">
                {points.map((point) => (
                  <li key={point.title} className="group flex gap-5">
                    <span className="icon-pop flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-accent-soft text-accent-text">
                      <point.icon className="h-7 w-7" aria-hidden="true" />
                    </span>
                    <span>
                      <span className="block text-lg font-bold text-text">
                        {point.title}
                      </span>
                      <span className="mt-1 block leading-relaxed text-text-2">
                        {point.text}
                      </span>
                    </span>
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
          <Reveal delay={0.08}>
            <div className="phone-tilt relative mx-auto max-w-[380px]">
              <div aria-hidden="true" className="animate-orb absolute left-1/2 top-1/2 h-[80%] w-[90%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/15 blur-3xl" />
              <div className="animate-floaty relative" style={{ "--float-rotate": "0deg" } as CSSProperties}>
                <PhoneFrame screen={tableTalk} />
              </div>
            </div>
          </Reveal>
        </div>

        <Reveal className="mt-16">
          <div className="card-lift rounded-[32px] border border-border bg-bg p-7 shadow-card sm:p-11">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h3 className="text-2xl font-extrabold tracking-tight text-text sm:text-3xl">
                Try building a Table Talk broadcast
              </h3>
              <span className="rounded-full bg-primary-soft px-3.5 py-1.5 text-sm font-bold text-primary">
                Interactive preview
              </span>
            </div>
            <p className="mt-3 max-w-[42rem] leading-relaxed text-text-2">
              Pick a category, name the venue and set how long you will be
              there. The card updates live, just like it would for people
              nearby.
            </p>
            <div className="mt-8">
              <TableTalkDemo />
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
