export interface FaqItem {
  question: string;
  answer: string;
}

export const faqItems: FaqItem[] = [
  {
    question: "Is Tribeo free?",
    answer:
      "Downloading Tribeo for Android and creating an account is free, including Discover, Tribes, Events, Table Talk and chat. If paid features are introduced in the future, they will be clearly labeled in the app before you are ever charged.",
  },
  {
    question: "Who can join Tribeo?",
    answer:
      "Tribeo is for adults aged 18 and over. You will be asked to confirm your age when you create your account, and accounts that do not meet the age requirement are removed.",
  },
  {
    question: "How does location privacy work?",
    answer:
      "Other people only ever see approximate distance, such as \u201cabout 3 miles away\u201d — never your exact location or address. Table Talk shows the venue you choose and roughly how far away it is. You can also limit who can discover you in settings.",
  },
  {
    question: "Is AI Autopilot optional?",
    answer:
      "Yes. Autopilot is off by default and only replies in chats when you turn it on. Replies are labeled as automated, and you control the tone, active schedule, daily reply limit and fallback message. You can pause or turn it off at any time.",
  },
  {
    question: "How do I delete my account?",
    answer:
      "Open Settings in the app, choose Account, then Delete account. You can export your data first from the same screen. Deletion removes your profile and content as described in the privacy policy, and it cannot be undone.",
  },
  {
    question: "Is Tribeo available on iPhone?",
    answer:
      "Not yet. Tribeo is currently available for Android as a direct download from this site. The iOS version is coming soon — the buttons on this page will link to it as soon as it is ready.",
  },
  {
    question: "How is Table Talk different from Events?",
    answer:
      "Events are planned ahead with a host, a set time and limited seats. Table Talk is spontaneous: you broadcast where you will be for the next 30 minutes to 2 hours — for example, coffee at a café from 5:00 to 6:00 PM — and nearby people can join you while the countdown runs.",
  },
  {
    question: "How do I report someone?",
    answer:
      "Open the person's profile or the conversation, tap the menu, and choose Report. You can also block them at the same time so they cannot contact you again. Reports are reviewed by the moderation team and accounts that break the community rules can be removed.",
  },
];
