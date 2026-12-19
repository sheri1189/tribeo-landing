import Link from "next/link";
import { Logo } from "@/components/logo";
import { apkUrl, contactEmail } from "@/lib/site";

const columns = [
  {
    title: "Product",
    links: [
      { href: "/#features", label: "Features" },
      { href: "/#how-it-works", label: "How it works" },
      { href: "/#table-talk", label: "Table Talk" },
      { href: "/#events", label: "Events" },
      { href: "/#faq", label: "FAQ" },
    ],
  },
  {
    title: "Safety",
    links: [
      { href: "/#safety", label: "Safety and privacy" },
      { href: "/#autopilot", label: "AI Autopilot" },
      { href: "/privacy", label: "Privacy policy" },
    ],
  },
  {
    title: "Legal",
    links: [
      { href: "/terms", label: "Terms of service" },
      { href: "/privacy", label: "Privacy policy" },
      { href: `mailto:${contactEmail}`, label: "Contact us" },
    ],
  },
];

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="border-t border-border bg-bg-soft">
      <div className="mx-auto grid gap-12 py-16 lg:py-20 md:grid-cols-[1.6fr_1fr_1fr_1fr] mx-auto w-[min(calc(100%-2rem),1840px)] sm:w-[min(calc(100%-3rem),1840px)] xl:w-[min(calc(100%-5rem),1840px)]">
        <div>
          <Logo />
          <p className="mt-5 max-w-[42ch] text-lg leading-relaxed text-text-2">
            Find your tribe. Meet in real life. Discover people nearby, join
            Tribes and Events, and turn online hellos into real plans.
          </p>
          <a
            href={apkUrl}
            download
            className="mt-5 inline-flex min-h-11 items-center font-semibold text-primary underline-offset-4 hover:underline"
          >
            Download Tribeo for Android
          </a>
          <p className="mt-1 text-sm text-text-2">iOS coming soon.</p>
        </div>
        {columns.map((column) => (
          <nav key={column.title} aria-label={column.title}>
            <h2 className="text-base font-bold text-text">{column.title}</h2>
            <ul className="mt-4 space-y-1">
              {column.links.map((link) => (
                <li key={`${column.title}-${link.label}`}>
                  <Link
                    href={link.href}
                    className="inline-flex min-h-11 items-center text-text-2 transition hover:text-text"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        ))}
      </div>
      <div className="border-t border-border">
        <div className="mx-auto flex flex-wrap items-center justify-between gap-3 py-6 text-sm text-text-2 mx-auto w-[min(calc(100%-2rem),1840px)] sm:w-[min(calc(100%-3rem),1840px)] xl:w-[min(calc(100%-5rem),1840px)]">
          <p>© {year} Tribeo. All rights reserved.</p>
          <p>Tribeo is for people aged 18 and over.</p>
        </div>
      </div>
    </footer>
  );
}
