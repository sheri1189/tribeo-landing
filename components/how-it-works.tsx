import { Reveal } from "@/components/reveal";
import { Container, SectionHeading } from "@/components/ui";

const steps = [
  {
    title: "Create your profile and verify",
    text: "Add your photos and interests, then verify with a private selfie. The selfie is never shown publicly — other people only see your verified badge.",
  },
  {
    title: "Discover people nearby",
    text: "Browse verified profiles around you, matched on shared interests and mutual friends. You see approximate distance, never anyone's exact location.",
  },
  {
    title: "Connect or join a Tribe",
    text: "Send a friend request with a personal note, follow someone, or join a Tribe built around something you love.",
  },
  {
    title: "Meet in real life",
    text: "Join an event with a saved seat, or broadcast a Table Talk and let people join you where you already are.",
  },
];

export function HowItWorks() {
  return (
    <section id="how-it-works" className="relative overflow-hidden py-20 lg:py-32">
      <div aria-hidden="true" className="animate-spin-slow absolute -right-24 top-10 h-72 w-72 rounded-full border-2 border-dashed border-accent/25" />
      <Container>
        <Reveal>
          <SectionHeading
            title="How Tribeo works"
            intro="Four steps from downloading the app to sitting across a table from new friends."
          />
        </Reveal>
        <ol className="mt-16 grid gap-7 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((step, index) => (
            <Reveal key={step.title} delay={index * 0.07}>
              <li className="card-lift relative h-full rounded-[28px] border border-border bg-surface p-8 shadow-card">
                <span
                  aria-hidden="true"
                  className="brand-gradient icon-pop flex h-14 w-14 items-center justify-center rounded-2xl text-xl font-extrabold text-white shadow-card"
                >
                  {index + 1}
                </span>
                {index < steps.length - 1 ? (
                  <span
                    aria-hidden="true"
                    className="absolute left-[4.5rem] top-8 hidden h-0.5 w-[calc(100%-5.5rem)] bg-gradient-to-r from-primary/50 to-accent/50 lg:block"
                  />
                ) : null}
                <h3 className="mt-6 text-xl font-bold text-text">{step.title}</h3>
                <p className="mt-3 leading-relaxed text-text-2">{step.text}</p>
              </li>
            </Reveal>
          ))}
        </ol>
      </Container>
    </section>
  );
}
