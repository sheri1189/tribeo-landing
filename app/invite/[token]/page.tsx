import type { Metadata } from "next";
import { InviteClient } from "@/components/invite-client";

export const metadata: Metadata = {
  title: "You are invited to Tribeo",
  description:
    "A friend invited you to Tribeo. Download the Android app, or open the invitation in Tribeo if you already have it.",
  robots: { index: false, follow: false },
};

export default async function InvitePage({
  params,
}: {
  params: Promise<{ token: string }>;
}) {
  const { token } = await params;
  return <InviteClient token={token} />;
}
