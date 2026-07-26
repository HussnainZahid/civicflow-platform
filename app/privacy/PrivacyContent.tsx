"use client";

import { motion } from "framer-motion";
import { Shield, Lock, Eye, Database, UserCheck, Mail } from "lucide-react";

export function PrivacyContent() {
  return (
    <div className="py-16 md:py-24 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <div className="flex items-center gap-4 mb-8">
          <div className="w-14 h-14 bg-primary-100 dark:bg-primary-900/30 rounded-2xl flex items-center justify-center shrink-0">
            <Shield className="w-7 h-7 text-primary-600 dark:text-primary-400" />
          </div>
          <div>
            <h1 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white font-[family-name:var(--font-jakarta)]">
              Privacy Policy
            </h1>
            <p className="text-gray-500 dark:text-gray-400 mt-1">Last updated: January 2024</p>
          </div>
        </div>

        <p className="text-lg text-gray-600 dark:text-gray-400 mb-10 leading-relaxed border-l-4 border-primary-500 pl-4">
          This policy outlines how CivicFlow collects, uses, and protects your personal information to ensure a safe and transparent governance experience.
        </p>

        <div className="space-y-10">
          <section>
            <h2 className="text-xl md:text-2xl font-semibold text-gray-900 dark:text-white flex items-center gap-3 mb-4 font-[family-name:var(--font-jakarta)]">
              <Database className="w-6 h-6 text-primary-600" />
              1. Information We Collect
            </h2>
            <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
              When you use CivicFlow, we may collect personal information such as your name, email address, phone number, and CNIC (for verification purposes). We also collect location data and photos when you report a civic issue, which are essential for routing your report to the correct authorities.
            </p>
          </section>

          <section>
            <h2 className="text-xl md:text-2xl font-semibold text-gray-900 dark:text-white flex items-center gap-3 mb-4 font-[family-name:var(--font-jakarta)]">
              <Eye className="w-6 h-6 text-primary-600" />
              2. How We Use Your Information
            </h2>
            <ul className="space-y-3 text-gray-600 dark:text-gray-400">
              {[
                "To process and route your civic issue reports to the relevant Union Council or contractor.",
                "To send you real-time status updates and notifications about your reports.",
                "To improve our platform's analytics and city-wide governance insights.",
                "To verify user identities and prevent fraudulent or spam reports."
              ].map((item, i) => (
                <li key={i} className="flex items-start gap-3">
                  <span className="w-1.5 h-1.5 rounded-full bg-primary-500 mt-2 shrink-0" />
                  <span className="leading-relaxed">{item}</span>
                </li>
              ))}
            </ul>
          </section>

          <section>
            <h2 className="text-xl md:text-2xl font-semibold text-gray-900 dark:text-white flex items-center gap-3 mb-4 font-[family-name:var(--font-jakarta)]">
              <Lock className="w-6 h-6 text-primary-600" />
              3. Data Security
            </h2>
            <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
              We implement industry-standard security measures to protect your data from unauthorized access, alteration, or disclosure. Your GPS coordinates and personal details are encrypted and only shared with authorized government personnel and assigned contractors.
            </p>
          </section>

          <section>
            <h2 className="text-xl md:text-2xl font-semibold text-gray-900 dark:text-white flex items-center gap-3 mb-4 font-[family-name:var(--font-jakarta)]">
              <UserCheck className="w-6 h-6 text-primary-600" />
              4. Your Rights
            </h2>
            <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
              You have the right to access, update, or delete your personal information at any time through your profile settings. You may also request the removal of specific issue reports, subject to administrative review.
            </p>
          </section>

          <section className="p-6 md:p-8 bg-gray-50 dark:bg-gray-900 rounded-2xl border border-gray-200 dark:border-gray-800">
            <h2 className="text-xl font-semibold text-gray-900 dark:text-white flex items-center gap-3 mb-4 font-[family-name:var(--font-jakarta)]">
              <Mail className="w-6 h-6 text-primary-600" />
              5. Contact Us
            </h2>
            <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
              If you have any questions about this Privacy Policy, please contact our Data Protection Officer at{" "}
              <a href="mailto:privacy@civicflow.pk" className="text-primary-600 dark:text-primary-400 font-medium hover:underline">
                privacy@civicflow.pk
              </a>.
            </p>
          </section>
        </div>
      </motion.div>
    </div>
  );
}