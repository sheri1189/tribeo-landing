export const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://tribeo.example.com"
).replace(/\/$/, "");

export const apkUrl = process.env.NEXT_PUBLIC_APK_URL ?? "/app_file/tribeo.apk";

export const iosUrl = process.env.NEXT_PUBLIC_IOS_URL ?? "";

export const contactEmail =
  process.env.NEXT_PUBLIC_CONTACT_EMAIL ?? "hello@example.com";

export const supabaseUrl = (process.env.NEXT_PUBLIC_SUPABASE_URL ?? "").replace(
  /\/$/,
  "",
);

export const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ?? "";

export const inviteRpc =
  process.env.NEXT_PUBLIC_INVITE_RPC ?? "get_invitation_public";

export const siteName = "Tribeo";

export const siteTagline = "Find your tribe. Meet in real life.";

export const siteDescription =
  "Tribeo helps you discover compatible people nearby, make friends, join Tribes, chat and call, join Events with limited seats, and broadcast spontaneous Table Talk meetups. Verified profiles, approximate distance only, and safety controls built in.";
