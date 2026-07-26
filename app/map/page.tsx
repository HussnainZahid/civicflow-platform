import type { Metadata } from "next";
import { MapContent } from "./MapContent";

export const metadata: Metadata = {
  title: "City Map - CivicFlow | Bahawalpur Digital Governance",
  description: "Explore the interactive map of Bahawalpur to view reported civic issues, track their status, and discover what's happening in your neighborhood.",
  keywords: ["Bahawalpur map", "civic issues map", "smart city", "CivicFlow", "issue tracking", "city governance"],
  openGraph: {
    title: "City Map - CivicFlow",
    description: "Interactive map showing all reported civic issues across Bahawalpur city.",
    type: "website",
  },
};

export default function MapPage() {
  return <MapContent />;
}