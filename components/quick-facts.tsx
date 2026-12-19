import { CalendarDays, Coffee, UserPlus, Users } from "lucide-react";
import { Container } from "@/components/ui";

const facts = [
  {
    icon: UserPlus,
    title: "Friends and follows",
    text: "Send a request with a personal note, or follow people you want to keep up with.",
  },
  {
    icon: Users,
    title: "Tribes",
    text: "Groups built around shared interests, with their own chat, events and members.",
  },
  {
    icon: CalendarDays,
    title: "Events with seat limits",
    text: "Real plans with a set number of seats, a waiting list and host-approved guests.",
  },
  {
    icon: Coffee,
    title: "Live Table Talk",
    text: "Broadcast where you will be for the next hour and let nearby people join you.",
  },
];

export function QuickFacts() {
  return (
    <section aria-label="What Tribeo includes" className="border-y border-border bg-bg-soft">
      <Container>
        <ul className="grid gap-x-10 gap-y-10 py-12 lg:py-14 sm:grid-cols-2 lg:grid-cols-4">
          {facts.map((fact) => (
            <li key={fact.title} className="group flex gap-5">
              <span className="icon-pop flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-primary-soft text-primary">
                <fact.icon className="h-7 w-7" aria-hidden="true" />
              </span>
              <span>
                <span className="block text-lg font-bold text-text">{fact.title}</span>
                <span className="mt-1.5 block leading-relaxed text-text-2">
                  {fact.text}
                </span>
              </span>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
