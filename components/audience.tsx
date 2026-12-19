import { Reveal } from "@/components/reveal";
import { Container, SectionHeading } from "@/components/ui";

const people = [
  {
    initials: "EM",
    color: "bg-primary",
    name: "Emily in Austin",
    role: "New to the city",
    scenario:
      "Emily moved to Austin for work and knows two people. She joins the Austin Weekend Hikers Tribe, sees a sunrise hike with 7 seats left, and joins before her first weekend in town.",
    uses: "Discover · Tribes · Events",
  },
  {
    initials: "MR",
    color: "bg-secondary",
    name: "Marcus in Seattle",
    role: "The friend who organizes",
    scenario:
      "Marcus hosts a Saturday pickup basketball game. He sets 10 seats, approves a friend-of-a-friend request, and the waiting list fills the spot when someone cancels on Friday.",
    uses: "Events · Bring a friend · Waiting list",
  },
  {
    initials: "PN",
    color: "bg-accent",
    name: "Priya in Chicago",
    role: "Busy schedule, small windows",
    scenario:
      "Priya has an hour between classes near a café she likes. She broadcasts a Table Talk, two nearby people join her table, and Autopilot covers her chats while she is in lectures.",
    uses: "Table Talk · AI Autopilot · Chat",
  },
];

export function Audience() {
  return (
    <section className="relative overflow-hidden py-20 lg:py-32">
      <div aria-hidden="true" className="animate-orb absolute -left-32 bottom-0 h-96 w-96 rounded-full bg-secondary/12 blur-3xl" />
      <Container>
        <Reveal>
          <SectionHeading
            title="Made for the way people actually meet"
            intro="A few everyday ways Tribeo fits into a week. Names and details are illustrative examples."
          />
        </Reveal>
        <div className="mt-14 grid gap-7 lg:grid-cols-3">
          {people.map((person, index) => (
            <Reveal key={person.name} delay={index * 0.07}>
              <article className="card-lift flex h-full flex-col rounded-[32px] border border-border bg-surface p-10 shadow-card">
                <div className="flex items-center gap-4">
                  <span
                    aria-hidden="true"
                    className={`icon-pop flex h-16 w-16 items-center justify-center rounded-full text-lg font-extrabold text-white ${person.color}`}
                  >
                    {person.initials}
                  </span>
                  <span>
                    <span className="block text-lg font-bold text-text">
                      {person.name}
                    </span>
                    <span className="block text-sm font-medium text-text-2">
                      {person.role}
                    </span>
                  </span>
                </div>
                <p className="mt-6 flex-1 text-lg leading-relaxed text-text-2">
                  {person.scenario}
                </p>
                <p className="mt-6 border-t border-border pt-4 text-sm font-bold text-primary">
                  {person.uses}
                </p>
              </article>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
