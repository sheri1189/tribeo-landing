export interface LegalSection {
  id: string;
  title: string;
  paragraphs: string[];
  bullets?: string[];
}

export const legalLastUpdated = "December 20, 2026";

export const privacySections: LegalSection[] = [
  {
    id: "overview",
    title: "Overview",
    paragraphs: [
      "This privacy policy explains what information Tribeo collects, why we collect it, how we use and share it, and the choices you have. Tribeo is a social app that helps adults discover compatible people nearby, make friends, join Tribes (groups), chat and call, join Events with limited seats, broadcast spontaneous Table Talk meetups, and optionally let AI Autopilot reply to chats when they are busy.",
      "Tribeo is only for people aged 18 and over. If we learn that an account belongs to someone under 18, we will delete the account and its data.",
    ],
  },
  {
    id: "account-data",
    title: "Account and profile data",
    paragraphs: [
      "When you create an account we collect the information you provide, such as your name, email address or phone number, date of birth (to confirm you are 18 or over), city, interests, and the photos and text you add to your profile. Profile information you choose to make public is visible to other Tribeo users.",
      "We also collect technical data needed to run the service, such as device type, app version, crash reports and basic usage logs. We use this data to operate, secure and improve Tribeo, not to build advertising profiles.",
    ],
  },
  {
    id: "profile-photos",
    title: "Profile photos",
    paragraphs: [
      "Photos you upload to your profile are visible to other users according to your privacy settings. You can remove a profile photo at any time, and removed photos are deleted from our active systems within a reasonable period, subject to backup retention described below.",
    ],
  },
  {
    id: "verification-selfie",
    title: "Private verification selfie",
    paragraphs: [
      "To earn a verified badge, you may submit a verification selfie. This selfie is private: it is never shown publicly, never appears on your profile, and is not visible to other users. We use it only to confirm that a real person matches the profile photos.",
      "Verification confirms that a real person matches the profile. It is not government ID verification, and we do not ask for or store government identity documents for profile verification. Verification selfies are retained only as long as needed for verification, fraud prevention and safety review, and are deleted when you delete your account.",
    ],
  },
  {
    id: "location",
    title: "Location and approximate distance",
    paragraphs: [
      "Tribeo is designed so that other people never see your exact location or address. When location features are enabled, we use your device location to calculate approximate distance, which is shown to others in rounded form, such as \u201cabout 3 miles away\u201d.",
      "Table Talk broadcasts show the venue name you choose and approximate distance to it. Events show the venue chosen by the host. You control location permission in your device settings and can limit discoverability in Tribeo settings; some features, such as Nearby discovery, will not work without location access.",
    ],
  },
  {
    id: "contacts",
    title: "Contacts",
    paragraphs: [
      "Tribeo only accesses your contacts if you explicitly grant permission, for example to find friends already on Tribeo or to send invitations. We do not upload your address book without that permission, and you can revoke contact access at any time in your device settings.",
    ],
  },
  {
    id: "messages",
    title: "Messages, calls and content",
    paragraphs: [
      "Messages you send in one-to-one chats, Tribe chats and event chats are stored so they can be delivered and shown in your conversation history. Voice and video calls are connected in real time; we do not record call content. Content you post, such as event descriptions and Table Talk broadcasts, is visible to the audience you choose.",
      "If you report a user or content, we may review the reported messages and related context to investigate and enforce our community rules.",
    ],
  },
  {
    id: "autopilot",
    title: "AI Autopilot",
    paragraphs: [
      "AI Autopilot is optional and off by default. When you turn it on, recent chat context needed to draft a reply is processed by our AI providers so a response can be generated in the tone you selected. Autopilot replies are labeled as automated for the other person.",
      "You control Autopilot's status, tone, active schedule, daily reply limit and fallback message, and you can turn it off at any time. Autopilot only replies in chats; it does not join events, accept friend requests or make commitments on your behalf. Do not share sensitive personal information in chats you would not want processed to generate a reply.",
    ],
  },
  {
    id: "notifications",
    title: "Notifications",
    paragraphs: [
      "With your permission, we send push notifications about messages, friend requests, event changes, Table Talk activity and safety updates. You can change notification preferences in the app and in your device settings at any time. We may also send essential service emails, such as security alerts, to your account email address.",
    ],
  },
  {
    id: "processors",
    title: "Service providers and processors",
    paragraphs: [
      "We use trusted service providers to run Tribeo, and they process data only on our instructions and for the purposes described in this policy. These include:",
    ],
    bullets: [
      "Supabase — database, authentication and file storage for accounts, profiles, messages and media.",
      "Expo push notification services — delivery of push notifications to your device.",
      "AI providers — generating AI Autopilot replies when you enable that feature.",
      "Email provider — sending account, security and service emails.",
      "Hosting and analytics providers — operating this website and understanding aggregate usage.",
    ],
  },
  {
    id: "sharing",
    title: "How we share information",
    paragraphs: [
      "We do not sell your personal information. We share information only as described in this policy: with other users as part of the features you use, with the service providers listed above, when required by law or to protect safety, and in connection with a merger or acquisition subject to this policy. Invitation pages show only the sender's first name, city, profile photo and personal message to the person holding the invitation link.",
    ],
  },
  {
    id: "retention",
    title: "Data retention",
    paragraphs: [
      "We keep account and content data while your account is active. When you delete your account, we delete or anonymize your personal data within a reasonable period, except where we must retain limited records for legal, security or fraud-prevention reasons. Backups are overwritten on a rolling schedule.",
    ],
  },
  {
    id: "your-rights",
    title: "Your choices, data export and deletion",
    paragraphs: [
      "You can access and update most of your information in the app. From settings you can export a copy of your data and delete your account. Deleting your account removes your profile, photos, verification selfie and content as described above and cannot be undone.",
      "Depending on where you live, you may have additional rights, such as access, correction, deletion, portability and objection. Contact us using the details below to exercise these rights; we may need to verify your identity first.",
    ],
  },
  {
    id: "safety",
    title: "Safety, reporting and moderation",
    paragraphs: [
      "You can block any user, which immediately cuts off contact, and report profiles, messages, Tribes and events from inside the app. We review reports and may warn, restrict or remove accounts that violate our community rules. We may retain report records to keep the service safe.",
    ],
  },
  {
    id: "security",
    title: "Security",
    paragraphs: [
      "We use technical and organizational measures appropriate to the data we hold, including encryption in transit, access controls and row-level security on our database. No system is perfectly secure, so please use a strong, unique password and keep your device updated.",
    ],
  },
  {
    id: "changes",
    title: "Changes to this policy",
    paragraphs: [
      "We may update this policy as Tribeo evolves. When we make material changes, we will notify you in the app or by email and update the date at the top of this page. Continued use of Tribeo after changes take effect means you accept the updated policy.",
    ],
  },
  {
    id: "contact",
    title: "Contact",
    paragraphs: [
      "Questions about this policy or your data can be sent to the contact email address shown on this website. We aim to respond within a reasonable time.",
    ],
  },
];

export const termsSections: LegalSection[] = [
  {
    id: "agreement",
    title: "Agreement to these terms",
    paragraphs: [
      "These terms of service govern your use of the Tribeo app and this website. By creating an account or using Tribeo, you agree to these terms and to our privacy policy. If you do not agree, do not use Tribeo.",
    ],
  },
  {
    id: "eligibility",
    title: "Eligibility: 18 and over",
    paragraphs: [
      "Tribeo is only for people aged 18 and over. By using Tribeo you confirm that you are at least 18 years old and legally able to enter into these terms. We may suspend or delete accounts that do not meet this requirement.",
    ],
  },
  {
    id: "account",
    title: "Your account",
    paragraphs: [
      "You are responsible for the accuracy of your profile information, for keeping your login credentials secure, and for activity under your account. Use your real identity: do not impersonate another person or create an account for someone else. Notify us promptly if you suspect unauthorized access.",
    ],
  },
  {
    id: "service",
    title: "The Tribeo service",
    paragraphs: [
      "Tribeo helps you discover people nearby, connect as friends or followers, join Tribes, chat and call, join Events with limited seats, broadcast Table Talk meetups, and optionally use AI Autopilot for chat replies. Features may change over time; we may add, modify or remove features and will give reasonable notice of material changes where practical.",
      "Tribeo is currently available for Android as a direct download from this website. An iOS version is not yet available. Downloading software from the internet carries inherent risk; only download Tribeo from this official website.",
    ],
  },
  {
    id: "community-rules",
    title: "Community rules",
    paragraphs: [
      "Tribeo only works if people treat each other with respect, online and in person. You agree not to:",
    ],
    bullets: [
      "Harass, threaten, stalk, intimidate or discriminate against anyone.",
      "Post content that is illegal, hateful, sexually explicit involving minors, or that promotes violence or self-harm.",
      "Impersonate others, use fake photos, or misrepresent your age, identity or intentions.",
      "Spam, scam, solicit money, or use Tribeo for unauthorized commercial activity.",
      "Share another person's private information, exact location or images without their consent.",
      "Circumvent blocks, bans, seat limits or other safety and fairness controls.",
      "Scrape, reverse engineer or interfere with the service or its security measures.",
    ],
  },
  {
    id: "content",
    title: "Your content",
    paragraphs: [
      "You keep ownership of the content you post, such as photos, messages, event descriptions and Table Talk broadcasts. You grant Tribeo a non-exclusive, worldwide, royalty-free license to host, display and distribute your content as needed to operate the service, for example showing your profile to other users.",
      "You are responsible for your content and confirm you have the rights to post it. We may remove content that violates these terms or our community rules.",
    ],
  },
  {
    id: "events",
    title: "Events, Table Talk and meeting in person",
    paragraphs: [
      "Events and Table Talk meetups are organized by users, not by Tribeo. Hosts set seat limits and approve guests, including friends brought by attendees. We do not verify venues and are not responsible for what happens at in-person meetings.",
      "Use common sense when meeting people: meet in public places, tell a friend where you are going, arrange your own transport, and leave if you feel uncomfortable. You attend events and meetups at your own risk.",
    ],
  },
  {
    id: "autopilot",
    title: "AI Autopilot",
    paragraphs: [
      "AI Autopilot is an optional feature that can send automated chat replies on your behalf when you enable it. Replies are labeled as automated. You are responsible for the settings you choose — status, tone, schedule, daily limit and fallback message — and for reviewing conversations Autopilot took part in.",
      "Autopilot replies are generated automatically and may occasionally be inaccurate or inappropriate despite our safeguards. Autopilot does not join events, accept requests or make commitments for you, and you should not rely on it for important or sensitive conversations.",
    ],
  },
  {
    id: "safety-reporting",
    title: "Safety, reporting and enforcement",
    paragraphs: [
      "You can block any user and report profiles, messages, Tribes and events in the app. We may investigate reports and warn, restrict, suspend or terminate accounts that violate these terms or put others at risk. Enforcement decisions are made to protect the community and may be applied without prior notice where safety requires it.",
    ],
  },
  {
    id: "privacy",
    title: "Privacy",
    paragraphs: [
      "Our privacy policy explains how we handle your data, including your private verification selfie, approximate location handling, contacts permission, messages, AI Autopilot processing, notifications, and your export and deletion rights. By using Tribeo you agree to that policy.",
    ],
  },
  {
    id: "termination",
    title: "Termination and account deletion",
    paragraphs: [
      "You may delete your account at any time from settings. We may suspend or terminate your account if you violate these terms, if required by law, or if continuing to provide the service to you creates a safety or legal risk. Sections that by their nature should survive termination will continue to apply.",
    ],
  },
  {
    id: "disclaimers",
    title: "Disclaimers",
    paragraphs: [
      "Tribeo is provided \u201cas is\u201d and \u201cas available\u201d without warranties of any kind, whether express or implied, including fitness for a particular purpose and non-infringement. We do not guarantee that you will meet compatible people, that events will take place as described, or that the service will be uninterrupted or error-free. Verification confirms a real person matches a profile; it is not a guarantee of identity, character or safety, and it is not government ID verification.",
    ],
  },
  {
    id: "liability",
    title: "Limitation of liability",
    paragraphs: [
      "To the maximum extent permitted by law, Tribeo and its operators are not liable for indirect, incidental, consequential or punitive damages, or for losses arising from interactions with other users, in-person meetings, or content posted by users. Nothing in these terms limits liability that cannot be limited by law.",
    ],
  },
  {
    id: "changes",
    title: "Changes to these terms",
    paragraphs: [
      "We may update these terms from time to time. Material changes will be announced in the app or by email and the date at the top of this page will be updated. Continuing to use Tribeo after changes take effect means you accept the updated terms.",
    ],
  },
  {
    id: "contact",
    title: "Contact",
    paragraphs: [
      "Questions about these terms can be sent to the contact email address shown on this website.",
    ],
  },
];
