import type { Metadata } from "next";
import { LegalPage } from "@/components/legal-page";
import { privacySections } from "@/lib/legal";

export const metadata: Metadata = {
  title: "Privacy policy",
  description:
    "How Tribeo handles account data, profile photos, your private verification selfie, approximate location, contacts, messages, AI Autopilot, notifications, data export and account deletion.",
  alternates: { canonical: "/privacy" },
};

export default function PrivacyPage() {
  return (
    <LegalPage
      title="Privacy policy"
      intro="Tribeo is built for meeting people in real life, so privacy is part of the product: verified profiles, approximate distance only, and a verification selfie that is never shown publicly. This policy explains the details in plain language."
      sections={privacySections}
    />
  );
}
