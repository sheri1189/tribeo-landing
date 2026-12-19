import { Check, X } from "lucide-react";
import { Reveal } from "@/components/reveal";
import { Container, SectionHeading } from "@/components/ui";

const today = [
  "Endless feeds of people you will never actually meet",
  "Group chats that talk about plans but never make them",
  "Profiles with no way to tell who is real",
  "Your exact location shared more widely than you meant",
  "Events with no seat limit, so nobody knows who is coming",
];

const withTribeo = [
  "People nearby, matched on shared interests and mutual friends",
  "Table Talk broadcasts that turn \u201csomeday\u201d into this afternoon",
  "Verified profiles, with a private verification selfie",
  "Only approximate distance is shown, never your exact location",
  "Events with seat limits, waiting lists and confirmed guests",
];

export function Problem() {
  return (
    <section className="relative overflow-hidden py-20 lg:py-32">
      <div aria-hidden="true" className="dot-grid absolute right-[3%] top-8 h-64 w-64 opacity-50" />
      <Container>
        <Reveal>
          <SectionHeading
            title="Online is full of people. Meeting them is the hard part."
            intro="Most social apps keep you scrolling. Tribeo is built around the moment you actually show up — a coffee, a trail, a pickup game — with people who wanted the same thing."
          />
        </Reveal>
        <div className="mt-14 grid gap-7 lg:grid-cols-2">
          <Reveal>
            <div className="card-lift h-full rounded-[32px] border border-border bg-bg-soft p-8 sm:p-11">
              <h3 className="text-2xl font-bold text-text">
                Meeting people online today
              </h3>
              <ul className="mt-7 space-y-5 text-lg">
                {today.map((item) => (
                  <li key={item} className="flex gap-3 leading-relaxed text-text-2">
                    <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-raised text-muted">
                      <X className="h-4 w-4" aria-hidden="true" />
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
          <Reveal delay={0.08}>
            <div className="card-lift h-full rounded-[32px] border border-primary/30 bg-primary-soft/60 p-8 sm:p-11 dark:bg-primary-soft/40">
              <h3 className="text-2xl font-bold text-text">With Tribeo</h3>
              <ul className="mt-7 space-y-5 text-lg">
                {withTribeo.map((item) => (
                  <li key={item} className="flex gap-3 leading-relaxed text-text">
                    <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary text-white">
                      <Check className="h-4 w-4" aria-hidden="true" />
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
