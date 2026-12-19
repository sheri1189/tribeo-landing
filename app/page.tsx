import { Audience } from "@/components/audience";
import { Autopilot } from "@/components/autopilot";
import { ClosingCta, FaqSection } from "@/components/closing";
import { Comparison } from "@/components/comparison";
import { Events } from "@/components/events";
import { Features } from "@/components/features";
import { Hero } from "@/components/hero";
import { HowItWorks } from "@/components/how-it-works";
import { Marquee } from "@/components/marquee";
import { Problem } from "@/components/problem";
import { QuickFacts } from "@/components/quick-facts";
import { Safety } from "@/components/safety";
import { TableTalk } from "@/components/table-talk";

export default function HomePage() {
  return (
    <>
      <Hero />
      <Marquee />
      <QuickFacts />
      <Problem />
      <Features />
      <HowItWorks />
      <TableTalk />
      <Events />
      <Autopilot />
      <Safety />
      <Comparison />
      <Audience />
      <FaqSection />
      <ClosingCta />
    </>
  );
}
