import type { Metadata } from "next";
import { CitizenDashboardContent } from "./CitizenDashboardContent";

export const metadata: Metadata = {
  title: "Citizen Dashboard | CivicFlow",
  description: "Your personal dashboard for tracking civic issues, submitting reports, and staying connected with local government in Bahawalpur.",
  keywords: [
    "Citizen Dashboard", 
    "Civic Issues", 
    "Report Tracking", 
    "Bahawalpur Governance", 
    "CivicFlow", 
    "Smart City"
  ],
  openGraph: {
    title: "Citizen Dashboard | CivicFlow",
    description: "Your personal dashboard for tracking civic issues and submitting reports in Bahawalpur.",
    type: "website",
  },
};

// This is the default export that Next.js requires
export default function CitizenDashboardPage() {
  return <CitizenDashboardContent />;
}