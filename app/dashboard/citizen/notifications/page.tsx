import type { Metadata } from "next";
import { NotificationsContent } from "./NotificationsContent";

export const metadata: Metadata = {
  title: "Notifications | CivicFlow",
  description: "View your notifications and updates about civic issues in Bahawalpur.",
  keywords: ["notifications", "updates", "alerts", "CivicFlow"],
  openGraph: {
    title: "Notifications | CivicFlow",
    description: "View your notifications and updates about civic issues.",
    type: "website",
  },
};

export default function NotificationsPage() {
  return <NotificationsContent />;
}