import {
  BadgeCheck,
  Ban,
  EyeOff,
  FileDown,
  Flag,
  Lock,
  MapPin,
  ShieldCheck,
  Trash,
} from "lucide-react";
import { Reveal } from "@/components/reveal";
import { Container, SectionHeading } from "@/components/ui";

const items = [
  {
    icon: BadgeCheck,
    title: "Verified profiles",
    text: "A verified badge means the person confirmed their profile with a verification selfie, so you know a real person is behind the photos.",
  },
  {
    icon: MapPin,
    title: "Approximate distance only",
    text: "People see roughly how far away you are — for example, about 3 miles. Your exact location and address are never shown.",
  },
  {
    icon: EyeOff,
    title: "Private verification selfie",
    text: "Your verification selfie is used only to verify your profile. It is never shown publicly and never appears on your profile.",
  },
  {
    icon: Ban,
    title: "Block anyone, any time",
    text: "Blocking cuts off contact immediately. The other person is not told you blocked them.",
  },
  {
    icon: Flag,
    title: "Report and moderation",
    text: "Report profiles, messages, Tribes and events from inside the app. Reports are reviewed and accounts that break the rules can be removed.",
  },
  {
    icon: Lock,
    title: "You control your data",
    text: "Export your data or delete your account from settings. Deletion removes your profile and content as described in the privacy policy.",
  },
];

export function Safety() {
  return (
    <section id="safety" className="relative overflow-hidden py-20 lg:py-32">
      <div aria-hidden="true" className="animate-orb-delayed absolute -right-32 top-20 h-96 w-96 rounded-full bg-accent/12 blur-3xl" />
      <Container>
        <Reveal>
          <div className="flex items-start gap-5">
            <span className="hidden h-14 w-14 shrink-0 items-center justify-center rounded-[20px] bg-accent-soft text-accent-text sm:flex">
              <ShieldCheck className="h-7 w-7" aria-hidden="true" />
            </span>
            <SectionHeading
              title="Safety and privacy are the product, not an afterthought"
              intro="Meeting people in real life only works if you feel in control. Tribeo is for adults aged 18 and over, and every part of the app is built around that control."
            />
          </div>
        </Reveal>
        <div className="mt-14 grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((item, index) => (
            <Reveal key={item.title} delay={(index % 3) * 0.06}>
              <article className="card-lift h-full rounded-[28px] border border-border bg-surface p-9 shadow-card">
                <span className="icon-pop flex h-14 w-14 items-center justify-center rounded-2xl bg-accent-soft text-accent-text">
                  <item.icon className="h-7 w-7" aria-hidden="true" />
                </span>
                <h3 className="mt-6 text-xl font-bold text-text">{item.title}</h3>
                <p className="mt-2 leading-relaxed text-text-2">{item.text}</p>
              </article>
            </Reveal>
          ))}
        </div>
        <Reveal className="mt-8">
          <div className="card-lift flex flex-wrap items-center gap-x-10 gap-y-4 rounded-[28px] border border-border bg-bg-soft px-9 py-8 text-lg">
            <p className="inline-flex items-center gap-2.5 font-semibold text-text">
              <FileDown className="h-5 w-5 text-primary" aria-hidden="true" />
              Data export in settings
            </p>
            <p className="inline-flex items-center gap-2.5 font-semibold text-text">
              <Trash className="h-5 w-5 text-primary" aria-hidden="true" />
              Delete your account any time
            </p>
            <p className="leading-relaxed text-text-2">
              Verification confirms a real person matches the profile. Tribeo
              does not claim government ID verification.
            </p>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
