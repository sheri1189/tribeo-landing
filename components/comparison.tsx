import { Check, Minus } from "lucide-react";
import { Reveal } from "@/components/reveal";
import { Container, SectionHeading } from "@/components/ui";

type Cell = { value: boolean; note: string };

const rows: { label: string; tribeo: Cell; groupChats: Cell; feeds: Cell }[] = [
  {
    label: "Discover compatible people nearby",
    tribeo: { value: true, note: "Matched on interests and mutual friends" },
    groupChats: { value: false, note: "Only people already in the chat" },
    feeds: { value: false, note: "Built for following, not meeting" },
  },
  {
    label: "Spontaneous meetups happening now",
    tribeo: { value: true, note: "Live Table Talk broadcasts with a countdown" },
    groupChats: { value: false, note: "Plans get buried in messages" },
    feeds: { value: false, note: "Posts are not time or place based" },
  },
  {
    label: "Events with seats and waiting lists",
    tribeo: { value: true, note: "Seat limits, confirmed guests, host approval" },
    groupChats: { value: false, note: "Headcounts by emoji reaction" },
    feeds: { value: false, note: "No real RSVP or capacity" },
  },
  {
    label: "Verified profiles",
    tribeo: { value: true, note: "Private verification selfie, public badge" },
    groupChats: { value: false, note: "Anyone can join with a link" },
    feeds: { value: false, note: "Badges usually mean paid, not verified" },
  },
  {
    label: "Location privacy",
    tribeo: { value: true, note: "Approximate distance only, never exact" },
    groupChats: { value: false, note: "Live location often shared by default" },
    feeds: { value: false, note: "Check-ins reveal exact places" },
  },
  {
    label: "Chat, voice and video calls",
    tribeo: { value: true, note: "Built in, next to your plans" },
    groupChats: { value: true, note: "The one thing they do well" },
    feeds: { value: false, note: "Messaging is an afterthought" },
  },
];

function Mark({ cell }: { cell: Cell }) {
  return (
    <span className="flex items-start gap-2.5">
      {cell.value ? (
        <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-accent-soft text-accent-text">
          <Check className="h-4 w-4" aria-hidden="true" />
          <span className="sr-only">Yes.</span>
        </span>
      ) : (
        <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-raised text-muted">
          <Minus className="h-4 w-4" aria-hidden="true" />
          <span className="sr-only">No.</span>
        </span>
      )}
      <span className="leading-relaxed">{cell.note}</span>
    </span>
  );
}

export function Comparison() {
  return (
    <section className="relative overflow-hidden bg-bg-soft py-20 lg:py-32">
      <div aria-hidden="true" className="dot-grid absolute left-[2%] top-10 h-64 w-64 opacity-50" />
      <Container>
        <Reveal>
          <SectionHeading
            title="Why not just use a group chat or a social feed?"
            intro="They are fine for people you already know. Tribeo is for the step before that — finding the people, and turning intent into a plan."
          />
        </Reveal>
        <Reveal className="mt-12">
          <div className="card-lift overflow-x-auto rounded-[32px] border border-border bg-surface shadow-card">
            <table className="w-full min-w-[760px] border-collapse text-left text-[1.05rem]">
              <caption className="sr-only">
                Comparison of Tribeo with group chats and social feeds
              </caption>
              <thead>
                <tr className="border-b border-border">
                  <th scope="col" className="px-8 py-6 text-base font-bold text-text">
                    What you need
                  </th>
                  <th scope="col" className="bg-primary-soft/60 px-8 py-6 text-base font-extrabold text-primary dark:bg-primary-soft/40">
                    Tribeo
                  </th>
                  <th scope="col" className="px-8 py-6 text-base font-bold text-text">
                    Group chats
                  </th>
                  <th scope="col" className="px-8 py-6 text-base font-bold text-text">
                    Social feeds
                  </th>
                </tr>
              </thead>
              <tbody>
                {rows.map((row) => (
                  <tr key={row.label} className="border-b border-border transition-colors last:border-0 hover:bg-primary-soft/25">
                    <th scope="row" className="px-8 py-6 align-top font-semibold text-text">
                      {row.label}
                    </th>
                    <td className="bg-primary-soft/40 px-8 py-6 align-top text-text dark:bg-primary-soft/25">
                      <Mark cell={row.tribeo} />
                    </td>
                    <td className="px-8 py-6 align-top text-text-2">
                      <Mark cell={row.groupChats} />
                    </td>
                    <td className="px-8 py-6 align-top text-text-2">
                      <Mark cell={row.feeds} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
