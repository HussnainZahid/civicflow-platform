import type { Metadata } from "next";
import { ReportsContent } from "./ReportsContent";

export const metadata: Metadata = {
  title: "My Reports | CivicFlow",
  description: "View and track all your submitted civic issue reports in Bahawalpur.",
  keywords: ["citizen reports", "issue tracking", "civic issues", "CivicFlow"],
  openGraph: {
    title: "My Reports | CivicFlow",
    description: "View and track all your submitted civic issue reports.",
    type: "website",
  },
};

export default function ReportsPage() {
  return <ReportsContent />;
}