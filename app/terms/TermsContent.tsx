"use client";

import { motion } from "framer-motion";
import { FileText, AlertTriangle, Scale, Ban, Mail } from "lucide-react";

export function TermsContent() {
  return (
    <div className="py-16 md:py-24 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <div className="flex items-center gap-4 mb-8">
          <div className="w-14 h-14 bg-secondary-100 dark:bg-secondary-900/30 rounded-2xl flex items-center justify-center shrink-0">
            <FileText className="w-7 h-7 text-secondary-600 dark:text-secondary-400" />
          </div>
          <div>
            <h1 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white font-[family-name:var(--font-jakarta)]">
              Terms of Service
            </h1>
            <p className="text-gray-500 dark:text-gray-400 mt-1">Effective as of January 2024</p>
          </div>
        </div>

        <p className="text-lg text-gray-600 dark:text-gray-400 mb-10 leading-relaxed border-l-4 border-secondary-500 pl-4">
          By accessing or using the CivicFlow platform, you agree to be bound by these Terms of Service. Please read them carefully.
        </p>

        <div className="space-y-10">
          <section>
            <h2 className="text-xl md:text-2xl font-semibold text-gray-900 dark:text-white flex items-center gap-3 mb-4 font-[family-name:var(--font-jakarta)]">
              <Scale className="w-6 h-6 text-secondary-600" />
              1. Acceptance of Terms
            </h2>
            <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
              By creating an account or using CivicFlow, you confirm that you are at least 18 years old and have the legal capacity to enter into this agreement. If you are using the platform on behalf of an organization (e.g., as a contractor or official), you represent that you have the authority to bind that organization to these terms.
            </p>
          </section>

          <section>
            <h2 className="text-xl md:text-2xl font-semibold text-gray-900 dark:text-white flex items-center gap-3 mb-4 font-[family-name:var(--font-jakarta)]">
              <AlertTriangle className="w-6 h-6 text-secondary-600" />
              2. User Conduct & Responsibilities
            </h2>
            <p className="text-gray-600 dark:text-gray-400 leading-relaxed mb-4">
              You agree to use CivicFlow responsibly and lawfully. Specifically, you agree NOT to:
            </p>
            <ul className="space-y-3 text-gray-600 dark:text-gray-400">
              {[
                "Submit false, misleading, or duplicate issue reports.",
                "Use the platform for commercial advertising or spam.",
                "Attempt to gain unauthorized access to other users' accounts or the platform's infrastructure.",
                "Harass, threaten, or abuse platform administrators, contractors, or other citizens."
              ].map((item, i) => (
                <li key={i} className="flex items-start gap-3">
                  <span className="w-1.5 h-1.5 rounded-full bg-secondary-500 mt-2 shrink-0" />
                  <span className="leading-relaxed">{item}</span>
                </li>
              ))}
            </ul>
          </section>

          <section>
            <h2 className="text-xl md:text-2xl font-semibold text-gray-900 dark:text-white flex items-center gap-3 mb-4 font-[family-name:var(--font-jakarta)]">
              <Ban className="w-6 h-6 text-secondary-600" />
              3. Account Termination
            </h2>
            <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
              We reserve the right to suspend or terminate your account at our sole discretion if we determine that you have violated these Terms of Service, engaged in fraudulent activity, or misused the reporting system.
            </p>
          </section>

          <section>
            <h2 className="text-xl md:text-2xl font-semibold text-gray-900 dark:text-white flex items-center gap-3 mb-4 font-[family-name:var(--font-jakarta)]">
              <Scale className="w-6 h-6 text-secondary-600" />
              4. Limitation of Liability
            </h2>
            <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
              CivicFlow is a facilitation platform. While we strive to ensure issues are resolved promptly, we do not guarantee specific resolution times or outcomes. CivicFlow and its affiliates shall not be liable for any indirect, incidental, or consequential damages arising from your use of the platform.
            </p>
          </section>

          <section className="p-6 md:p-8 bg-gray-50 dark:bg-gray-900 rounded-2xl border border-gray-200 dark:border-gray-800">
            <h2 className="text-xl font-semibold text-gray-900 dark:text-white flex items-center gap-3 mb-4 font-[family-name:var(--font-jakarta)]">
              <Mail className="w-6 h-6 text-secondary-600" />
              5. Contact Information
            </h2>
            <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
              For any questions regarding these Terms, please reach out to our legal team at{" "}
              <a href="mailto:legal@civicflow.pk" className="text-secondary-600 dark:text-secondary-400 font-medium hover:underline">
                legal@civicflow.pk
              </a>.
            </p>
          </section>
        </div>
      </motion.div>
    </div>
  );
}