"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { Logo } from "@/components/logo";
import { ThemeToggle } from "@/components/theme-toggle";
import { apkUrl } from "@/lib/site";

const links = [
  { href: "/#features", label: "Features" },
  { href: "/#how-it-works", label: "How it works" },
  { href: "/#table-talk", label: "Table Talk" },
  { href: "/#safety", label: "Safety" },
  { href: "/#faq", label: "FAQ" },
];

export function Nav() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    function onScroll() {
      setScrolled(window.scrollY > 12);
    }
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) {
      return;
    }
    const menu = menuRef.current;
    const focusable = menu
      ? Array.from(
          menu.querySelectorAll<HTMLElement>(
            'a[href], button:not([disabled])',
          ),
        )
      : [];
    focusable[0]?.focus();

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpen(false);
        buttonRef.current?.focus();
        return;
      }
      if (event.key !== "Tab" || focusable.length === 0) {
        return;
      }
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }

    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [open]);

  return (
    <header
      className={`sticky top-0 z-50 border-b transition-all duration-500 ${
        scrolled
          ? "border-border bg-bg/92 shadow-[0_12px_40px_-16px_rgb(91_61_245/0.35)] backdrop-blur-xl"
          : "border-border/60 bg-bg/80 backdrop-blur-lg"
      }`}
    >
      <div className="mx-auto flex h-[76px] items-center justify-between gap-3 mx-auto w-[min(calc(100%-2rem),1840px)] sm:w-[min(calc(100%-3rem),1840px)] xl:w-[min(calc(100%-5rem),1840px)]">
        <Link href="/" aria-label="Tribeo home" className="shrink-0 rounded-[14px]">
          <Logo />
        </Link>
        <nav aria-label="Main" className="hidden items-center gap-1 lg:flex">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="inline-flex min-h-11 items-center rounded-full px-5 text-base font-medium text-text-2 transition hover:-translate-y-0.5 hover:bg-raised hover:text-text"
            >
              {link.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-2.5">
          <ThemeToggle />
          <a
            href={apkUrl}
            download
            className="btn-shine brand-gradient hidden min-h-12 items-center rounded-[14px] px-6 text-base font-semibold text-white hover:brightness-110 sm:inline-flex"
          >
            Get the app
          </a>
          <button
            ref={buttonRef}
            type="button"
            onClick={() => setOpen((value) => !value)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-border bg-surface text-text transition hover:bg-raised lg:hidden"
          >
            {open ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>
      {open ? (
        <div
          ref={menuRef}
          id="mobile-menu"
          className="border-t border-border bg-bg px-4 pb-6 pt-3 sm:px-6 lg:hidden"
        >
          <nav aria-label="Mobile" className="flex flex-col">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="inline-flex min-h-[52px] items-center rounded-[14px] px-3 text-lg font-medium text-text transition hover:bg-raised"
              >
                {link.label}
              </Link>
            ))}
            <a
              href={apkUrl}
              download
              onClick={() => setOpen(false)}
              className="brand-gradient mt-3 inline-flex min-h-[52px] items-center justify-center rounded-[14px] px-5 text-base font-semibold text-white"
            >
              Get the app for Android
            </a>
          </nav>
        </div>
      ) : null}
    </header>
  );
}
