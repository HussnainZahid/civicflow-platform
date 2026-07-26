"use client";

import { motion } from "framer-motion";
import {
  BarChart3,
  CheckCircle2,
  Clock,
  TrendingUp,
  Users,
  Briefcase,
  DollarSign,
  Star,
  MapPin,
} from "lucide-react";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { StatCard } from "@/components/ui/StatCard";
import { ChartCard } from "@/components/ui/ChartCard";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { mockStatistics, mockChartData, mockUnionCouncils, mockContractors } from "@/data/mockData";

export function MayorDashboard() {
  return (
    <DashboardLayout role="mayor" title="Mayor Dashboard">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
          City Administration Dashboard
        </h1>
        <p className="text-gray-600 dark:text-gray-400 mt-1">
          Bahawalpur City • Comprehensive Overview
        </p>
      </motion.div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <StatCard
          title="Total Reports"
          value={mockStatistics.totalReports.toLocaleString()}
          icon={BarChart3}
          color="primary"
          trend={{ value: 12, isPositive: true }}
          delay={0}
        />
        <StatCard
          title="Resolved Issues"
          value={mockStatistics.resolvedIssues.toLocaleString()}
          icon={CheckCircle2}
          color="success"
          trend={{ value: 8, isPositive: true }}
          delay={0.1}
        />
        <StatCard
          title="Pending Issues"
          value={mockStatistics.pendingIssues}
          icon={Clock}
          color="warning"
          trend={{ value: 5, isPositive: false }}
          delay={0.2}
        />
        <StatCard
          title="Avg. Resolution"
          value={mockStatistics.avgResolutionTime}
          icon={TrendingUp}
          color="secondary"
          delay={0.3}
        />
      </div>

      {/* Charts Row */}
      <div className="grid lg:grid-cols-2 gap-6 mb-8">
        {/* Monthly Reports */}
        <ChartCard title="Monthly Reports">
          <div className="flex items-end gap-2 h-48">
            {mockChartData.monthlyReports.map((item, i) => (
              <div key={i} className="flex-1 flex flex-col items-center gap-1">
                <motion.div
                  initial={{ height: 0 }}
                  animate={{ height: `${(item.value / 220) * 100}%` }}
                  transition={{ duration: 0.8, delay: i * 0.1 }}
                  className="w-full bg-gradient-to-t from-primary-500 to-primary-400 rounded-t-lg min-h-[4px]"
                />
                <span className="text-xs text-gray-500">{item.label}</span>
              </div>
            ))}
          </div>
        </ChartCard>

        {/* Resolution Rate */}
        <ChartCard title="Resolution Rate Trend">
          <div className="flex items-end gap-4 h-48">
            {mockChartData.resolutionRate.map((item, i) => (
              <div key={i} className="flex-1 flex flex-col items-center gap-1">
                <motion.div
                  initial={{ height: 0 }}
                  animate={{ height: `${item.value}%` }}
                  transition={{ duration: 0.8, delay: i * 0.1 }}
                  className="w-full bg-gradient-to-t from-green-500 to-green-400 rounded-t-lg"
                />
                <span className="text-xs text-gray-500">{item.label}</span>
                <span className="text-xs font-medium text-gray-700 dark:text-gray-300">{item.value}%</span>
              </div>
            ))}
          </div>
        </ChartCard>
      </div>

      {/* Department & Ward Performance */}
      <div className="grid lg:grid-cols-2 gap-6 mb-8">
        {/* Department Performance */}
        <ChartCard title="Department Performance">
          <div className="space-y-3">
            {mockChartData.departmentPerformance.map((item, i) => (
              <div key={i} className="flex items-center gap-3">
                <div className="w-24 text-xs text-gray-600 dark:text-gray-400">{item.label}</div>
                <div className="flex-1 bg-gray-200 dark:bg-gray-700 rounded-full h-3">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${item.value}%` }}
                    transition={{ duration: 0.8, delay: i * 0.1 }}
                    className="h-3 rounded-full bg-gradient-to-r from-primary-500 to-primary-400"
                  />
                </div>
                <span className="text-sm font-medium text-gray-900 dark:text-white w-10 text-right">
                  {item.value}%
                </span>
              </div>
            ))}
          </div>
        </ChartCard>

        {/* Ward Rankings */}
        <ChartCard title="Ward Rankings">
          <div className="space-y-2">
            {mockUnionCouncils
              .sort((a, b) => b.resolvedIssues - a.resolvedIssues)
              .slice(0, 5)
              .map((ward, i) => (
                <motion.div
                  key={ward.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.1 }}
                  className="flex items-center gap-3 p-2 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800/50"
                >
                  <div className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold ${
                    i === 0 ? "bg-accent-100 text-accent-700" :
                    i === 1 ? "bg-gray-200 text-gray-700" :
                    i === 2 ? "bg-orange-100 text-orange-700" :
                    "bg-gray-100 text-gray-600"
                  }`}>
                    {i + 1}
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-medium text-gray-900 dark:text-white">{ward.name}</p>
                    <p className="text-xs text-gray-500">{ward.resolvedIssues}/{ward.totalIssues} resolved</p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-semibold text-primary-600">
                      {Math.round((ward.resolvedIssues / ward.totalIssues) * 100)}%
                    </p>
                  </div>
                </motion.div>
              ))}
          </div>
        </ChartCard>
      </div>

      {/* Bottom Row */}
      <div className="grid lg:grid-cols-3 gap-6">
        {/* Budget Overview */}
        <Card>
          <CardHeader>
            <CardTitle className="text-base flex items-center gap-2">
              <DollarSign className="w-4 h-4" />
              Budget Overview
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {[
              { label: "Allocated", value: "PKR 250M", color: "bg-primary-500" },
              { label: "Spent", value: "PKR 180M", color: "bg-accent-500" },
              { label: "Remaining", value: "PKR 70M", color: "bg-secondary-500" },
            ].map((item, i) => (
              <div key={i}>
                <div className="flex justify-between text-sm mb-1">
                  <span className="text-gray-600 dark:text-gray-400">{item.label}</span>
                  <span className="font-medium text-gray-900 dark:text-white">{item.value}</span>
                </div>
                <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: i === 0 ? "100%" : i === 1 ? "72%" : "28%" }}
                    transition={{ duration: 0.8, delay: i * 0.2 }}
                    className={`h-2 rounded-full ${item.color}`}
                  />
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Contractor Performance */}
        <Card>
          <CardHeader>
            <CardTitle className="text-base flex items-center gap-2">
              <Briefcase className="w-4 h-4" />
              Contractor Performance
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {mockContractors.slice(0, 4).map((contractor, i) => (
              <div key={contractor.id} className="flex items-center gap-3">
                <div className="flex-1">
                  <p className="text-sm font-medium text-gray-900 dark:text-white">{contractor.name}</p>
                  <div className="flex items-center gap-1 mt-0.5">
                    {Array.from({ length: 5 }).map((_, j) => (
                      <Star
                        key={j}
                        className={`w-3 h-3 ${
                          j < Math.floor(contractor.rating)
                            ? "fill-accent-400 text-accent-400"
                            : "text-gray-300"
                        }`}
                      />
                    ))}
                    <span className="text-xs text-gray-500 ml-1">{contractor.rating}</span>
                  </div>
                </div>
                <Badge variant="secondary" className="text-xs">
                  {contractor.completedTasks} done
                </Badge>
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Citizen Satisfaction */}
        <Card>
          <CardHeader>
            <CardTitle className="text-base flex items-center gap-2">
              <Star className="w-4 h-4" />
              Citizen Satisfaction
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-center">
              <div className="relative w-32 h-32 mx-auto mb-4">
                <svg className="w-full h-full" viewBox="0 0 100 100">
                  <circle
                    cx="50" cy="50" r="40"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="8"
                    className="text-gray-200 dark:text-gray-700"
                  />
                  <motion.circle
                    cx="50" cy="50" r="40"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="8"
                    strokeLinecap="round"
                    strokeDasharray={`${mockStatistics.citizenSatisfaction * 2.51} 251`}
                    className="text-primary-500"
                    initial={{ strokeDasharray: "0 251" }}
                    animate={{ strokeDasharray: `${mockStatistics.citizenSatisfaction * 2.51} 251` }}
                    transition={{ duration: 1.5 }}
                    transform="rotate(-90 50 50)"
                  />
                </svg>
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="text-2xl font-bold text-gray-900 dark:text-white">
                    {mockStatistics.citizenSatisfaction}%
                  </span>
                </div>
              </div>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                Based on citizen feedback surveys
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
}