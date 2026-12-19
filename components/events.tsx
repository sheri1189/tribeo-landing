import dynamic from "next/dynamic";
import { Reveal } from "@/components/reveal";
import { Container, SectionHeading } from "@/components/ui";

const SeatDemo = dynamic(
  () => import("@/components/demos/seat-demo").then((mod) => mod.SeatDemo),
  {
    loading: () => (
      <p className="rounded-[24px] border border-border bg-surface p-6 text-text-2">
        Loading the interactive preview…
      </p>
    ),
  },
);

const bringFriendSteps = [
  {
    title: "Invite from the event page",
    text: "Tap Invite a friend on any event and pick who to bring, or send them an invitation link.",
  },
  {
    title: "The host approves",
    text: "Your friend's seat is only confirmed once the host approves, so hosts stay in control of their guest list.",
  },
  {
    title: "Seats stay honest",
    text: "Approved guests count toward the seat limit. If the event is full, your friend joins the waiting list instead.",
  },
];

export function Events() {
  return (
    <section id="events" className="relative overflow-hidden py-20 lg:py-32">
      <div aria-hidden="true" className="animate-orb-delayed absolute -left-32 bottom-10 h-96 w-96 rounded-full bg-primary/10 blur-3xl" />
      <Container>
        <Reveal>
          <SectionHeading
            title="Events with seats, not guesswork"
            intro="Pickup games, sunrise hikes, board game nights. Hosts set a seat limit, guests confirm, and everyone knows who is actually coming."
          />
        </Reveal>
        <div className="mt-14 grid items-start gap-12 lg:grid-cols-2 xl:gap-20">
          <Reveal>
            <div>
              <div className="mb-5 flex items-center justify-between gap-3">
                <h3 className="text-2xl font-extrabold tracking-tight text-text">
                  Try joining an event
                </h3>
                <span className="rounded-full bg-primary-soft px-3.5 py-1.5 text-sm font-bold text-primary">
                  Interactive preview
                </span>
              </div>
              <SeatDemo />
            </div>
          </Reveal>
          <Reveal delay={0.08}>
            <div>
              <h3 className="text-2xl font-extrabold tracking-tight text-text">
                Bringing a friend, in three steps
              </h3>
              <ol className="mt-7 space-y-5">
                {bringFriendSteps.map((step, index) => (
                  <li key={step.title} className="card-lift flex gap-5 rounded-[24px] border border-border bg-surface p-6 shadow-card">
                    <span
                      aria-hidden="true"
                      className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-accent-soft text-base font-extrabold text-accent-text"
                    >
                      {index + 1}
                    </span>
                    <span>
                      <span className="block text-lg font-bold text-text">
                        {step.title}
                      </span>
                      <span className="mt-1 block leading-relaxed text-text-2">
                        {step.text}
                      </span>
                    </span>
                  </li>
                ))}
              </ol>
              <p className="mt-7 rounded-[24px] border border-border bg-bg-soft p-6 text-lg leading-relaxed text-text-2">
                Cancelled plans are handled too: when someone gives up a seat,
                the next person on the waiting list can take it, so popular
                events stay full and fair.
              </p>
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
