"use client";

import { motion } from "framer-motion";
import {
  Building2,
  FileText,
  MapPin,
  Briefcase,
  BarChart3,
  TrendingUp,
  Users,
} from "lucide-react";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { StatCard } from "@/components/ui/StatCard";
import { IssueCard } from "@/components/ui/IssueCard";
import { ChartCard } from "@/components/ui/ChartCard";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { mockIssues, mockUnionCouncils, mockChartData } from "@/data/mockData";

export function UCDashboard() {
  const uc = mockUnionCouncils[4]; // UC-5 Model Town
  const recentReports = mockIssues.slice(0, 4);

  return (
    <DashboardLayout role="uc" title="Union Council Dashboard">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
          Union Council Dashboard
        </h1>
        <p className="text-gray-600 dark:text-gray-400 mt-1">
          {uc.name} • {uc.ward}
        </p>
      </motion.div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <StatCard title="Total Streets" value={uc.totalStreets} icon={MapPin} color="primary" delay={0} />
        <StatCard title="Total Reports" value={uc.totalIssues} icon={FileText} color="secondary" delay={0.1} />
        <StatCard title="Resolved" value={uc.resolvedIssues} icon={TrendingUp} color="success" delay={0.2} />
        <StatCard title="Resolution Rate" value={`${Math.round((uc.resolvedIssues / uc.totalIssues) * 100)}%`} icon={BarChart3} color="accent" delay={0.3} />
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Charts & Reports */}
        <div className="lg:col-span-2 space-y-6">
          {/* Reports by Category */}
          <ChartCard title="Reports by Category">
            <div className="space-y-3">
              {mockChartData.reportsByCategory.slice(0, 5).map((item, i) => (
                <div key={i} className="flex items-center gap-3">
                  <div className="w-24 text-xs text-gray-600 dark:text-gray-400 truncate">{item.label}</div>
                  <div className="flex-1 bg-gray-200 dark:bg-gray-700 rounded-full h-3">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${(item.value / 300) * 100}%` }}
                      transition={{ duration: 0.8, delay: i * 0.1 }}
                      className="h-3 rounded-full"
                      style={{ backgroundColor: item.color }}
                    />
                  </div>
                  <span className="text-sm font-medium text-gray-900 dark:text-white w-8 text-right">
                    {item.value}
                  </span>
                </div>
              ))}
            </div>
          </ChartCard>

          {/* Recent Reports */}
          <div>
            <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Recent Reports</h2>
            <div className="space-y-3">
              {recentReports.map((issue, i) => (
                <IssueCard key={issue.id} issue={issue} index={i} />
              ))}
            </div>
          </div>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Ward Overview */}
          <Card>
            <CardHeader>
              <CardTitle className="text-base flex items-center gap-2">
                <Building2 className="w-4 h-4" />
                Ward Overview
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {mockUnionCouncils.slice(0, 5).map((council) => (
                <div key={council.id} className="flex items-center justify-between p-2 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors">
                  <div>
                    <p className="text-sm font-medium text-gray-900 dark:text-white">{council.name}</p>
                    <p className="text-xs text-gray-500">{council.ward}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-semibold text-gray-900 dark:text-white">{council.totalIssues}</p>
                    <p className="text-xs text-green-600">{council.resolvedIssues} resolved</p>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>

          {/* Assign Contractor */}
          <Card>
            <CardHeader>
              <CardTitle className="text-base flex items-center gap-2">
                <Briefcase className="w-4 h-4" />
                Quick Actions
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              <button className="w-full text-left p-3 rounded-lg bg-primary-50 dark:bg-primary-900/20 text-primary-700 dark:text-primary-400 text-sm font-medium hover:bg-primary-100 dark:hover:bg-primary-900/30 transition-colors">
                Assign Contractor
              </button>
              <button className="w-full text-left p-3 rounded-lg bg-secondary-50 dark:bg-secondary-900/20 text-secondary-700 dark:text-secondary-400 text-sm font-medium hover:bg-secondary-100 dark:hover:bg-secondary-900/30 transition-colors">
                Monitor Progress
              </button>
              <button className="w-full text-left p-3 rounded-lg bg-accent-50 dark:bg-accent-900/20 text-accent-700 dark:text-accent-400 text-sm font-medium hover:bg-accent-100 dark:hover:bg-accent-900/30 transition-colors">
                View Analytics
              </button>
            </CardContent>
          </Card>
        </div>
      </div>
    </DashboardLayout>
  );
}