import type { CSSProperties } from "react";
import { Bell, Clock, Eye, MessageSquareText, Zap } from "lucide-react";
import { PhoneFrame } from "@/components/phone-frame";
import { Reveal } from "@/components/reveal";
import { Container, SectionHeading } from "@/components/ui";
import { getScreen } from "@/lib/screens";

const controls = [
  {
    icon: Zap,
    title: "Off unless you turn it on",
    text: "Autopilot is optional and starts disabled. Turn it on only when you want it, and pause it any time.",
  },
  {
    icon: Eye,
    title: "Always labeled as automated",
    text: "Every Autopilot reply is clearly marked, so nobody is misled about who — or what — answered.",
  },
  {
    icon: MessageSquareText,
    title: "Chats only, in your tone",
    text: "It replies in one-to-one chats (group chats only if you allow them), in a friendly, formal, casual or short tone you choose.",
  },
  {
    icon: Clock,
    title: "Schedule, limits and a fallback",
    text: "Set active hours, a daily reply limit, and a fallback message like \u201cI am busy right now. I will reply as soon as I am free.\u201d",
  },
];

export function Autopilot() {
  const autopilot = getScreen("autopilot");
  const chat = getScreen("chat");

  return (
    <section id="autopilot" className="relative overflow-hidden bg-bg-soft py-20 lg:py-32">
      <div aria-hidden="true" className="animate-orb absolute -left-32 top-32 h-96 w-96 rounded-full bg-primary/12 blur-3xl" />
      <div aria-hidden="true" className="dot-grid absolute bottom-10 right-[3%] h-64 w-64 opacity-50" />
      <Container>
        <div className="grid items-center gap-14 lg:grid-cols-2 xl:gap-20">
          <Reveal>
            <SectionHeading
              title="AI Autopilot for when you are busy"
              intro="In a meeting, driving, or just offline? Autopilot can keep a conversation warm with a short reply until you are back. You stay in control of when it runs and what it can say."
            />
            <ul className="mt-9 space-y-6">
              {controls.map((control) => (
                <li key={control.title} className="group flex gap-5">
                  <span className="icon-pop flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-primary-soft text-primary">
                    <control.icon className="h-7 w-7" aria-hidden="true" />
                  </span>
                  <span>
                    <span className="block text-lg font-bold text-text">
                      {control.title}
                    </span>
                    <span className="mt-1 block leading-relaxed text-text-2">
                      {control.text}
                    </span>
                  </span>
                </li>
              ))}
            </ul>
            <p className="mt-8 flex items-start gap-3 rounded-[20px] border border-border bg-surface p-5 leading-relaxed text-text-2">
              <Bell className="mt-0.5 h-5 w-5 shrink-0 text-primary" aria-hidden="true" />
              Autopilot only handles chat replies. It never joins events,
              accepts friend requests or makes plans on your behalf.
            </p>
          </Reveal>
          <Reveal delay={0.08}>
            <div className="relative flex items-start justify-center">
              <div className="relative z-10 w-[54%] max-w-[360px]">
                <div className="animate-floaty" style={{ "--float-rotate": "-2deg" } as CSSProperties}>
                  <PhoneFrame screen={autopilot} sizes="(max-width: 640px) 54vw, 360px" />
                </div>
              </div>
              <div className="relative -ml-[9%] mt-16 w-[50%] max-w-[335px]">
                <div className="animate-floaty-alt" style={{ "--float-rotate": "3deg" } as CSSProperties}>
                  <PhoneFrame screen={chat} sizes="(max-width: 640px) 50vw, 335px" />
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
