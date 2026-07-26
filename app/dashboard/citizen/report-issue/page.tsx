import type { Metadata } from "next";
import { ReportIssueContent } from "./ReportIssueContent";

export const metadata: Metadata = {
  title: "Report an Issue | CivicFlow",
  description: "Submit a new civic issue report in Bahawalpur with photos and location details.",
  keywords: ["report issue", "civic problem", "submit complaint", "CivicFlow"],
  openGraph: {
    title: "Report an Issue | CivicFlow",
    description: "Submit a new civic issue report with photos and location details.",
    type: "website",
  },
};

export default function ReportIssuePage() {
  return <ReportIssueContent />;
}