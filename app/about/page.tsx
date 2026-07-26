import type { Metadata } from "next";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { AboutContent } from "./AboutContent";

// SEO Metadata Configuration
export const metadata: Metadata = {
  title: "About CivicFlow - Smart City Governance Platform",
  description: "Learn more about CivicFlow, the digital governance platform connecting citizens with local government for transparent, accountable, and efficient civic services in Bahawalpur.",
  keywords: [
    "CivicFlow", 
    "Smart City", 
    "Digital Governance", 
    "Bahawalpur", 
    "Civic Issues", 
    "Citizen Engagement", 
    "Local Government"
  ],
  authors: [{ name: "CivicFlow Team" }],
  openGraph: {
    title: "About CivicFlow - Smart City Governance Platform",
    description: "Learn more about CivicFlow, the digital governance platform connecting citizens with local government for transparent, accountable, and efficient civic services.",
    type: "website",
    locale: "en_US",
    siteName: "CivicFlow",
  },
  twitter: {
    card: "summary_large_image",
    title: "About CivicFlow - Smart City Governance Platform",
    description: "Learn more about CivicFlow, the digital governance platform connecting citizens with local government.",
  },
};

export default function AboutPage() {
  return (
    <div className="min-h-screen flex flex-col bg-white dark:bg-gray-950">
      <Navbar />
      <main className="flex-1">
        <AboutContent />
      </main>
      <Footer />
    </div>
  );
}