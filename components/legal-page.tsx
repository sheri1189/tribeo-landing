import Link from "next/link";
import { Container } from "@/components/ui";
import { legalLastUpdated } from "@/lib/legal";
import type { LegalSection } from "@/lib/legal";
import { contactEmail } from "@/lib/site";

interface LegalPageProps {
  title: string;
  intro: string;
  sections: LegalSection[];
}

export function LegalPage({ title, intro, sections }: LegalPageProps) {
  return (
    <section className="hero-glow relative overflow-hidden py-16 lg:py-24">
      <Container>
        <div className="grid gap-12 lg:grid-cols-[340px_1fr] xl:gap-24">
          <aside className="lg:sticky lg:top-24 lg:self-start">
            <h1 className="text-5xl font-extrabold tracking-tight text-text xl:text-6xl">
              {title}
            </h1>
            <p className="mt-3 font-medium text-text-2">
              Last updated: {legalLastUpdated}
            </p>
            <nav aria-label="Table of contents" className="mt-8">
              <h2 className="text-base font-bold text-text">Contents</h2>
              <ol className="mt-3 space-y-0.5">
                {sections.map((section, index) => (
                  <li key={section.id}>
                    <Link
                      href={`#${section.id}`}
                      className="flex min-h-11 items-center gap-2.5 rounded-lg px-2 text-[0.95rem] font-medium text-text-2 transition hover:bg-raised hover:text-text"
                    >
                      <span className="w-6 shrink-0 text-sm font-bold text-muted">
                        {index + 1}.
                      </span>
                      {section.title}
                    </Link>
                  </li>
                ))}
              </ol>
            </nav>
          </aside>
          <div className="card-lift min-w-0 rounded-[32px] border border-border bg-surface p-7 shadow-card sm:p-11 xl:p-14">
            <p className="max-w-[78ch] text-lg leading-relaxed text-text-2">
              {intro}
            </p>
            {sections.map((section, index) => (
              <section
                key={section.id}
                id={section.id}
                aria-labelledby={`${section.id}-heading`}
                className="mt-12 scroll-mt-24"
              >
                <h2
                  id={`${section.id}-heading`}
                  className="text-2xl font-extrabold tracking-tight text-text"
                >
                  {index + 1}. {section.title}
                </h2>
                {section.paragraphs.map((paragraph) => (
                  <p
                    key={paragraph.slice(0, 48)}
                    className="mt-4 max-w-[78ch] leading-relaxed text-text-2"
                  >
                    {paragraph}
                  </p>
                ))}
                {section.bullets ? (
                  <ul className="mt-4 max-w-[78ch] list-disc space-y-2 pl-6 leading-relaxed text-text-2">
                    {section.bullets.map((bullet) => (
                      <li key={bullet.slice(0, 48)}>{bullet}</li>
                    ))}
                  </ul>
                ) : null}
              </section>
            ))}
            <div className="mt-14 rounded-[24px] border border-border bg-bg-soft p-7">
              <h2 className="text-xl font-bold text-text">Still have questions?</h2>
              <p className="mt-2 leading-relaxed text-text-2">
                Email us at{" "}
                <a
                  href={`mailto:${contactEmail}`}
                  className="font-semibold text-primary underline-offset-4 hover:underline"
                >
                  {contactEmail}
                </a>{" "}
                and we will get back to you.
              </p>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
