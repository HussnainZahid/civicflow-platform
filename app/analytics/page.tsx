import type { Metadata } from "next";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { AnalyticsContent } from "./AnalyticsContent";

// 1. Define SEO Metadata (Search engines read this)
export const metadata: Metadata = {
  title: "City Analytics & Insights | CivicFlow",
  description: "Explore comprehensive data insights, department performance, and civic issue resolution rates for Bahawalpur city governance.",
  keywords: ["Bahawalpur analytics", "city governance data", "civic issue reports", "CivicFlow insights", "smart city statistics"],
  openGraph: {
    title: "City Analytics & Insights | CivicFlow",
    description: "Explore comprehensive data insights and civic issue resolution rates for Bahawalpur.",
    type: "website",
  },
};

export default function AnalyticsPage() {
  return (
    <div className="min-h-screen flex flex-col bg-gray-50 dark:bg-gray-950">
      <Navbar />
      <main className="flex-1 pt-16">
        {/* 2. Import the interactive Client Component */}
        <AnalyticsContent />
      </main>
      <Footer />
    </div>
  );
}