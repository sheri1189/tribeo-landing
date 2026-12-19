import { existsSync } from "fs";
import path from "path";

export type ScreenKey =
  | "discover"
  | "friends"
  | "tableTalk"
  | "event"
  | "chat"
  | "tribe"
  | "autopilot";

export interface ScreenInfo {
  src: string;
  alt: string;
  label: string;
  exists: boolean;
}

const screenFiles: Record<ScreenKey, { file: string; alt: string; label: string }> = {
  discover: {
    file: "tribeo-1-discover.png",
    label: "Discover",
    alt: "Tribeo Discover screen showing a verified profile card for Emily, 27, in Austin, about 3 miles away, with shared interests in hiking, coffee and board games, 4 mutual friends, and Add friend, pass and like buttons.",
  },
  friends: {
    file: "tribeo-2-friends.png",
    label: "Friends",
    alt: "Tribeo Friends screen showing two incoming friend requests with personal messages and Accept and Decline buttons, plus a list of current friends with their activity status.",
  },
  tableTalk: {
    file: "tribeo-3-table-talk.png",
    label: "Table Talk",
    alt: "Tribeo Table Talk screen listing live meetup broadcasts such as coffee at Blue Door Coffee with 42 minutes left, the time, distance, host and a Join button, plus a Broadcast button.",
  },
  event: {
    file: "tribeo-4-event.png",
    label: "Events",
    alt: "Tribeo event page for Saturday Pickup Basketball showing the host, date and time, location about 3.2 miles away, 6 of 10 seats left, who is going, and Join event and Invite a friend buttons.",
  },
  chat: {
    file: "tribeo-5-chat.png",
    label: "Chat",
    alt: "Tribeo chat screen with Sofia Ramirez, who is online, showing a conversation about a Saturday hike, voice and video call buttons, and one reply labeled as an automated reply.",
  },
  tribe: {
    file: "tribeo-6-tribe.png",
    label: "Tribes",
    alt: "Tribeo Tribe page for Austin Weekend Hikers, a public Tribe with 128 members, showing Chat, Events and Members tabs, an upcoming sunrise hike with seats left, and member messages.",
  },
  autopilot: {
    file: "tribeo-7-autopilot.png",
    label: "AI Autopilot",
    alt: "Tribeo AI Autopilot settings screen showing the feature turned on, a notice that automated replies are labeled, status and tone choices, a fallback message, one-to-one and group chat toggles, an active schedule and a daily reply limit.",
  },
};

export function getScreen(key: ScreenKey): ScreenInfo {
  const entry = screenFiles[key];
  const exists = existsSync(
    path.join(process.cwd(), "public", "screens", entry.file),
  );
  return {
    src: `/screens/${entry.file}`,
    alt: entry.alt,
    label: entry.label,
    exists,
  };
}
