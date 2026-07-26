"use client";

import { motion } from "framer-motion";
import {
  FileText,
  PlusCircle,
  Bell,
  MapPin,
  Clock,
  TrendingUp,
  AlertCircle,
  Newspaper,
} from "lucide-react";
import Link from "next/link";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { StatCard } from "@/components/ui/StatCard";
import { IssueCard } from "@/components/ui/IssueCard";
import { NotificationCard } from "@/components/ui/NotificationCard";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { mockIssues, mockNotifications } from "@/data/mockData";

export function CitizenDashboard() {
  const myReports = mockIssues.slice(0, 3);
  const recentNotifications = mockNotifications.slice(0, 4);

  return (
    <DashboardLayout role="citizen" title="Citizen Dashboard">
      {/* Welcome */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-8"
      >
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
          Welcome back, Ahmed 👋
        </h1>
        <p className="text-gray-600 dark:text-gray-400 mt-1">
          Here&apos;s what&apos;s happening in your area today.
        </p>
      </motion.div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <StatCard title="My Reports" value="5" icon={FileText} color="primary" delay={0} />
        <StatCard title="Resolved" value="3" icon={TrendingUp} color="success" delay={0.1} />
        <StatCard title="In Progress" value="1" icon={Clock} color="warning" delay={0.2} />
        <StatCard title="Notifications" value="4" icon={Bell} color="secondary" delay={0.3} />
      </div>

      {/* Quick Actions */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="mb-8"
      >
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <Link href="/citizen/report-issue">
            <Card className="hover:shadow-md hover:border-primary-200 dark:hover:border-primary-800 transition-all cursor-pointer group">
              <CardContent className="p-5 flex items-center gap-4">
                <div className="w-12 h-12 bg-primary-100 dark:bg-primary-900/30 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform">
                  <PlusCircle className="w-6 h-6 text-primary-600 dark:text-primary-400" />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 dark:text-white">Report Issue</h3>
                  <p className="text-xs text-gray-500">Report a civic problem</p>
                </div>
              </CardContent>
            </Card>
          </Link>
          <Link href="/map">
            <Card className="hover:shadow-md hover:border-secondary-200 dark:hover:border-secondary-800 transition-all cursor-pointer group">
              <CardContent className="p-5 flex items-center gap-4">
                <div className="w-12 h-12 bg-secondary-100 dark:bg-secondary-900/30 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform">
                  <MapPin className="w-6 h-6 text-secondary-600 dark:text-secondary-400" />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 dark:text-white">City Map</h3>
                  <p className="text-xs text-gray-500">View issues on map</p>
                </div>
              </CardContent>
            </Card>
          </Link>
          <Link href="/citizen/reports">
            <Card className="hover:shadow-md hover:border-accent-200 dark:hover:border-accent-800 transition-all cursor-pointer group">
              <CardContent className="p-5 flex items-center gap-4">
                <div className="w-12 h-12 bg-accent-100 dark:bg-accent-900/30 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform">
                  <AlertCircle className="w-6 h-6 text-accent-600 dark:text-accent-400" />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 dark:text-white">Issue Status</h3>
                  <p className="text-xs text-gray-500">Track your reports</p>
                </div>
              </CardContent>
            </Card>
          </Link>
        </div>
      </motion.div>

      {/* Main Content Grid */}
      <div className="grid lg:grid-cols-3 gap-6">
        {/* My Reports */}
        <div className="lg:col-span-2 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-semibold text-gray-900 dark:text-white">My Reports</h2>
            <Link href="/citizen/reports" className="text-sm text-primary-600 dark:text-primary-400 hover:underline">
              View all
            </Link>
          </div>
          <div className="space-y-3">
            {myReports.map((issue, i) => (
              <IssueCard key={issue.id} issue={issue} index={i} />
            ))}
          </div>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Notifications */}
          <Card>
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <CardTitle className="text-base">Recent Notifications</CardTitle>
                <Badge variant="secondary">{recentNotifications.length}</Badge>
              </div>
            </CardHeader>
            <CardContent className="space-y-3">
              {recentNotifications.map((notif, i) => (
                <NotificationCard key={notif.id} notification={notif} index={i} />
              ))}
            </CardContent>
          </Card>

          {/* City News */}
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-base flex items-center gap-2">
                <Newspaper className="w-4 h-4" />
                City News
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {[
                { title: "New water treatment plant inaugurated", date: "Jan 15" },
                { title: "Road repair work on University Road", date: "Jan 14" },
                { title: "Park renovation project completed", date: "Jan 12" },
              ].map((news, i) => (
                <div key={i} className="flex items-start gap-3 p-2 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors">
                  <div className="w-1.5 h-1.5 rounded-full bg-primary-500 mt-2 shrink-0" />
                  <div>
                    <p className="text-sm font-medium text-gray-900 dark:text-white">{news.title}</p>
                    <p className="text-xs text-gray-500">{news.date}</p>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>
      </div>
    </DashboardLayout>
  );
}