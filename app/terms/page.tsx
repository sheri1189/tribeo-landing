import type { Metadata } from "next";
import { LegalPage } from "@/components/legal-page";
import { termsSections } from "@/lib/legal";

export const metadata: Metadata = {
  title: "Terms of service",
  description:
    "The terms for using Tribeo: 18+ eligibility, community rules, events and Table Talk, AI Autopilot, reporting and enforcement, termination, disclaimers and contact.",
  alternates: { canonical: "/terms" },
};

export default function TermsPage() {
  return (
    <LegalPage
      title="Terms of service"
      intro="These terms explain what you can expect from Tribeo and what we expect from everyone who uses it. The short version: be 18 or over, be real, be respectful, and look out for each other when you meet in person."
      sections={termsSections}
    />
  );
}
