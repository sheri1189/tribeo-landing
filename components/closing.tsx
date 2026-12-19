import { Faq } from "@/components/faq";
import { LogoMark } from "@/components/logo";
import { Reveal } from "@/components/reveal";
import { AndroidButton, Container, IosButton, SectionHeading } from "@/components/ui";
import { faqItems } from "@/lib/faq";
import { contactEmail } from "@/lib/site";

export function FaqSection() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqItems.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: { "@type": "Answer", text: item.answer },
    })),
  };

  return (
    <section id="faq" className="relative overflow-hidden bg-bg-soft py-20 lg:py-32">
      <div aria-hidden="true" className="animate-orb absolute -right-32 top-16 h-96 w-96 rounded-full bg-primary/10 blur-3xl" />
      <Container>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] xl:gap-20">
          <Reveal>
            <SectionHeading
              title="Questions, answered"
              intro="The short version of how Tribeo handles cost, age, location, Autopilot and your account. Anything else, email us and a person will reply."
            />
            <a
              href={`mailto:${contactEmail}`}
              className="mt-6 inline-flex min-h-11 items-center font-semibold text-primary underline-offset-4 hover:underline"
            >
              {contactEmail}
            </a>
          </Reveal>
          <Reveal delay={0.08}>
            <Faq />
          </Reveal>
        </div>
      </Container>
    </section>
  );
}

export function ClosingCta() {
  return (
    <section className="relative overflow-hidden py-20 lg:py-32">
      <Container>
        <Reveal>
          <div className="animated-gradient relative overflow-hidden rounded-[40px] px-6 py-16 text-center shadow-card sm:px-12 lg:py-28">
            <div
              aria-hidden="true"
              className="animate-orb absolute -right-20 -top-20 h-80 w-80 rounded-full bg-white/20 blur-3xl"
            />
            <div
              aria-hidden="true"
              className="animate-orb-delayed absolute -bottom-24 -left-16 h-80 w-80 rounded-full bg-white/15 blur-3xl"
            />
            <div aria-hidden="true" className="animate-spin-slow absolute left-[6%] top-10 hidden h-44 w-44 rounded-full border-2 border-dashed border-white/30 lg:block" />
            <div aria-hidden="true" className="animate-spin-slow absolute bottom-10 right-[6%] hidden h-56 w-56 rounded-full border border-white/25 lg:block" />
            <div className="relative mx-auto max-w-[52rem]">
              <div className="animate-chip-bob inline-block">
                <LogoMark className="mx-auto h-20 w-20" />
              </div>
              <h2 className="mt-8 text-4xl font-extrabold tracking-tight text-white sm:text-6xl xl:text-7xl">
                Your tribe is already nearby.
              </h2>
              <p className="mx-auto mt-6 max-w-[40rem] text-lg leading-relaxed text-white/90 sm:text-xl">
                Download Tribeo for Android, verify your profile, and make
                your first real plan this week. iOS is coming soon.
              </p>
              <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
                <AndroidButton variant="white" />
                <IosButton variant="onGradient" />
              </div>
              <p className="mt-7 text-white/85">
                Questions? Email{" "}
                <a
                  href={`mailto:${contactEmail}`}
                  className="font-semibold text-white underline underline-offset-4"
                >
                  {contactEmail}
                </a>
              </p>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
