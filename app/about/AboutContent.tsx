"use client";

import { motion } from "framer-motion";
import { Target, Users, MapPin, Heart, Globe, Mail, Phone, Building2 } from "lucide-react";

export function AboutContent() {
  const stats = [
    { label: "Active Citizens", value: "1,200+", icon: Users },
    { label: "Issues Resolved", value: "890+", icon: Target },
    { label: "Partnered Contractors", value: "15+", icon: Building2 },
    { label: "Cities Planned", value: "5", icon: Globe },
  ];

  const values = [
    {
      icon: Target,
      title: "Transparency",
      description: "Every report is tracked publicly, ensuring accountability from submission to resolution."
    },
    {
      icon: Heart,
      title: "Citizen-Centric",
      description: "We empower residents to be the eyes and ears of their communities, driving real change."
    },
    {
      icon: Globe,
      title: "Scalability",
      description: "Starting in Bahawalpur, our architecture is built to scale across all major cities in Pakistan."
    }
  ];

  return (
    <>
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-primary-900 via-primary-800 to-secondary-900 text-white py-20 md:py-32 overflow-hidden">
        <div className="absolute inset-0 opacity-10" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.4'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`
        }} />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 font-[family-name:var(--font-jakarta)]">
              About CivicFlow
            </h1>
            <p className="text-lg md:text-xl text-primary-100 max-w-3xl mx-auto leading-relaxed">
              We are building the digital infrastructure for smarter, more responsive cities. 
              Starting in Bahawalpur, we are bridging the gap between citizens and local government.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-gray-50 dark:bg-gray-900/50 -mt-10 relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="text-center p-6 bg-white dark:bg-gray-900 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-800 hover:shadow-md transition-shadow"
              >
                <stat.icon className="w-8 h-8 text-primary-600 dark:text-primary-400 mx-auto mb-3" />
                <div className="text-3xl font-bold text-gray-900 dark:text-white mb-1 font-[family-name:var(--font-jakarta)]">
                  {stat.value}
                </div>
                <div className="text-sm font-medium text-gray-600 dark:text-gray-400">
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20 bg-white dark:bg-gray-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-6 font-[family-name:var(--font-jakarta)]">
                Our Mission
              </h2>
              <p className="text-lg text-gray-600 dark:text-gray-400 leading-relaxed mb-8">
                To create a transparent, efficient, and citizen-centric governance ecosystem. We believe that every citizen has the right to a clean, safe, and well-maintained city, and that technology is the key to making local governments truly accountable.
              </p>
              <div className="flex items-start gap-4 p-4 bg-accent-50 dark:bg-accent-900/10 rounded-xl border border-accent-100 dark:border-accent-900/30">
                <MapPin className="w-6 h-6 text-accent-600 dark:text-accent-400 shrink-0 mt-1" />
                <div>
                  <h3 className="font-semibold text-gray-900 dark:text-white mb-1">Why Bahawalpur?</h3>
                  <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed">
                    Bahawalpur serves as our pilot city. Its manageable size and proactive local administration make it the perfect testing ground to refine our platform before scaling to Lahore, Karachi, and beyond.
                  </p>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="grid gap-5"
            >
              {values.map((value, index) => (
                <div key={value.title} className="flex gap-4 p-5 rounded-xl bg-gray-50 dark:bg-gray-900 border border-gray-100 dark:border-gray-800 hover:border-primary-200 dark:hover:border-primary-800 transition-colors">
                  <div className="w-12 h-12 bg-primary-100 dark:bg-primary-900/30 rounded-lg flex items-center justify-center shrink-0">
                    <value.icon className="w-6 h-6 text-primary-600 dark:text-primary-400" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 dark:text-white mb-1 font-[family-name:var(--font-jakarta)]">{value.title}</h3>
                    <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">{value.description}</p>
                  </div>
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-20 bg-gray-50 dark:bg-gray-900/50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4 font-[family-name:var(--font-jakarta)]">
              Get in Touch
            </h2>
            <p className="text-gray-600 dark:text-gray-400 mb-10 max-w-2xl mx-auto">
              Have questions, partnership inquiries, or feedback? We'd love to hear from you.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6">
              <a href="mailto:info@civicflow.pk" className="w-full sm:w-auto flex items-center justify-center gap-3 px-6 py-4 bg-white dark:bg-gray-900 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 hover:border-primary-300 dark:hover:border-primary-700 hover:shadow-md transition-all">
                <Mail className="w-5 h-5 text-primary-600" />
                <span className="font-medium text-gray-900 dark:text-white">info@civicflow.pk</span>
              </a>
              <a href="tel:+92629255001" className="w-full sm:w-auto flex items-center justify-center gap-3 px-6 py-4 bg-white dark:bg-gray-900 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 hover:border-primary-300 dark:hover:border-primary-700 hover:shadow-md transition-all">
                <Phone className="w-5 h-5 text-primary-600" />
                <span className="font-medium text-gray-900 dark:text-white">+92 62 9255001</span>
              </a>
            </div>
          </motion.div>
        </div>
      </section>
    </>
  );
}