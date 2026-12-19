"use client";

import { useEffect, useState } from "react";
import { Monitor, Moon, Sun } from "lucide-react";

type ThemeChoice = "light" | "dark" | "system";

const labels: Record<ThemeChoice, string> = {
  light: "Theme: light. Switch to dark theme.",
  dark: "Theme: dark. Switch to system theme.",
  system: "Theme: system. Switch theme.",
};

function applyTheme(choice: ThemeChoice) {
  const resolved =
    choice === "system"
      ? window.matchMedia("(prefers-color-scheme: dark)").matches
        ? "dark"
        : "light"
      : choice;
  document.documentElement.dataset.theme = resolved;
  document.documentElement.style.colorScheme = resolved;
}

export function ThemeToggle() {
  const [choice, setChoice] = useState<ThemeChoice>("system");

  useEffect(() => {
    try {
      const stored = window.localStorage.getItem("tribeo-theme");
      if (stored === "light" || stored === "dark" || stored === "system") {
        setChoice(stored);
      }
    } catch {
      setChoice("system");
    }
  }, []);

  useEffect(() => {
    if (choice !== "system") {
      return;
    }
    const media = window.matchMedia("(prefers-color-scheme: dark)");
    const onChange = () => applyTheme("system");
    media.addEventListener("change", onChange);
    return () => media.removeEventListener("change", onChange);
  }, [choice]);

  function cycle() {
    const resolvedDark =
      document.documentElement.dataset.theme === "dark";
    const next: ThemeChoice =
      choice === "system"
        ? resolvedDark
          ? "light"
          : "dark"
        : choice === "light"
          ? "dark"
          : "system";
    setChoice(next);
    applyTheme(next);
    try {
      window.localStorage.setItem("tribeo-theme", next);
    } catch {
      return;
    }
  }

  const Icon = choice === "light" ? Sun : choice === "dark" ? Moon : Monitor;

  return (
    <button
      type="button"
      onClick={cycle}
      aria-label={labels[choice]}
      title={labels[choice]}
      className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-border bg-surface text-text-2 transition hover:bg-raised hover:text-text"
    >
      <Icon className="h-5 w-5" aria-hidden="true" />
    </button>
  );
}
