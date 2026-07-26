"use client";

import { motion } from "framer-motion";
import {
  MapPin,
  AlertCircle,
  Clock,
  CheckCircle2,
  TrendingUp,
  MessageSquare,
  Bell,
} from "lucide-react";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { StatCard } from "@/components/ui/StatCard";
import { IssueCard } from "@/components/ui/IssueCard";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { mockIssues, mockStreets } from "@/data/mockData";

export function StreetRepDashboard() {
  const myStreet = mockStreets[0];
  const activeIssues = mockIssues.filter((i) => i.status === "in_progress" || i.status === "pending");
  const completedIssues = mockIssues.filter((i) => i.status === "resolved");

  return (
    <DashboardLayout role="street-rep" title="Street Representative Dashboard">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
          Street Representative Panel
        </h1>
        <p className="text-gray-600 dark:text-gray-400 mt-1">
          Managing: {myStreet.name} • {myStreet.unionCouncil}
        </p>
      </motion.div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <StatCard title="Assigned Streets" value="3" icon={MapPin} color="primary" delay={0} />
        <StatCard title="Active Issues" value={activeIssues.length} icon={AlertCircle} color="warning" delay={0.1} />
        <StatCard title="Pending" value={mockIssues.filter(i => i.status === "pending").length} icon={Clock} color="accent" delay={0.2} />
        <StatCard title="Completed" value={completedIssues.length} icon={CheckCircle2} color="success" delay={0.3} />
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Issues */}
        <div className="lg:col-span-2 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-semibold text-gray-900 dark:text-white">Active Issues</h2>
            <Badge variant="secondary">{activeIssues.length} issues</Badge>
          </div>
          {activeIssues.map((issue, i) => (
            <IssueCard key={issue.id} issue={issue} index={i} />
          ))}
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Performance */}
          <Card>
            <CardHeader>
              <CardTitle className="text-base flex items-center gap-2">
                <TrendingUp className="w-4 h-4" />
                Performance
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <div className="flex items-center justify-between text-sm mb-1">
                  <span className="text-gray-600 dark:text-gray-400">Resolution Rate</span>
                  <span className="font-semibold text-gray-900 dark:text-white">63%</span>
                </div>
                <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                  <div className="bg-primary-500 h-2 rounded-full" style={{ width: "63%" }} />
                </div>
              </div>
              <div>
                <div className="flex items-center justify-between text-sm mb-1">
                  <span className="text-gray-600 dark:text-gray-400">Response Time</span>
                  <span className="font-semibold text-gray-900 dark:text-white">2.1 days</span>
                </div>
                <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                  <div className="bg-secondary-500 h-2 rounded-full" style={{ width: "78%" }} />
                </div>
              </div>
              <div>
                <div className="flex items-center justify-between text-sm mb-1">
                  <span className="text-gray-600 dark:text-gray-400">Citizen Rating</span>
                  <span className="font-semibold text-gray-900 dark:text-white">4.2/5</span>
                </div>
                <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                  <div className="bg-accent-500 h-2 rounded-full" style={{ width: "84%" }} />
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Priority Alerts */}
          <Card>
            <CardHeader>
              <CardTitle className="text-base flex items-center gap-2">
                <Bell className="w-4 h-4 text-red-500" />
                Priority Alerts
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="p-3 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg">
                <p className="text-sm font-medium text-red-800 dark:text-red-300">Critical Issue</p>
                <p className="text-xs text-red-600 dark:text-red-400 mt-0.5">Broken road at Farid Gate needs immediate attention</p>
              </div>
              <div className="p-3 bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-800 rounded-lg">
                <p className="text-sm font-medium text-yellow-800 dark:text-yellow-300">New Complaint</p>
                <p className="text-xs text-yellow-600 dark:text-yellow-400 mt-0.5">Water supply issue reported in your area</p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </DashboardLayout>
  );
}