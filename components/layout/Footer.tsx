import Link from "next/link";
import { MapPin, Phone, Mail, Globe, MessageCircle } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-gray-900 dark:bg-gray-950 text-gray-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 bg-gradient-to-br from-primary-500 to-primary-700 rounded-xl flex items-center justify-center">
                <MapPin className="w-6 h-6 text-white" />
              </div>
              <div>
                <div className="font-bold text-white text-lg font-[family-name:var(--font-jakarta)]">CivicFlow</div>
                <div className="text-xs text-primary-400">Smart City Governance</div>
              </div>
            </div>
            <p className="text-sm text-gray-400 mb-4">
              Building smarter, more transparent cities through technology and citizen engagement.
            </p>
            <div className="flex gap-3">
              <a href="#" className="w-9 h-9 bg-gray-800 hover:bg-primary-600 rounded-lg flex items-center justify-center transition-colors">
                <Globe className="w-4 h-4" />
              </a>
              <a href="#" className="w-9 h-9 bg-gray-800 hover:bg-primary-600 rounded-lg flex items-center justify-center transition-colors">
                <MessageCircle className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold text-white mb-4 font-[family-name:var(--font-jakarta)]">Quick Links</h3>
            <ul className="space-y-2.5">
              {[
                { label: "Home", href: "/" },
                { label: "City Map", href: "/map" },
                { label: "Analytics", href: "/analytics" },
                { label: "Report Issue", href: "/dashboard/citizen" },
                { label: "About Us", href: "/about" },
              ].map((link) => (
                <li key={link.label}>
                  <Link href={link.href} className="text-sm text-gray-400 hover:text-primary-400 transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Dashboards */}
          <div>
            <h3 className="font-semibold text-white mb-4 font-[family-name:var(--font-jakarta)]">Dashboards</h3>
            <ul className="space-y-2.5">
              {[
                { label: "Citizen", href: "/dashboard/citizen" },
                { label: "Street Representative", href: "/dashboard/street-rep" },
                { label: "Union Council", href: "/dashboard/uc" },
                { label: "Contractor", href: "/dashboard/contractor" },
                { label: "Mayor", href: "/dashboard/mayor" },
                { label: "Admin", href: "/admin" },
              ].map((link) => (
                <li key={link.label}>
                  <Link href={link.href} className="text-sm text-gray-400 hover:text-primary-400 transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-semibold text-white mb-4 font-[family-name:var(--font-jakarta)]">Contact</h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-3">
                <MapPin className="w-4 h-4 mt-0.5 text-primary-400 shrink-0" />
                <span className="text-sm text-gray-400">City Municipal Corporation, Bahawalpur, Punjab, Pakistan</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-primary-400 shrink-0" />
                <span className="text-sm text-gray-400">+92 62 9255001</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-primary-400 shrink-0" />
                <span className="text-sm text-gray-400">info@civicflow.pk</span>
              </li>
              <li className="flex items-center gap-3">
                <Globe className="w-4 h-4 text-primary-400 shrink-0" />
                <span className="text-sm text-gray-400">www.civicflow.pk</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-12 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-gray-500">
            © {new Date().getFullYear()} CivicFlow. All rights reserved.
          </p>
          <div className="flex gap-6">
            <Link href="/privacy" className="text-sm text-gray-500 hover:text-gray-300 transition-colors">
              Privacy Policy
            </Link>
            <Link href="/terms" className="text-sm text-gray-500 hover:text-gray-300 transition-colors">
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}