"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { 
  BarChart3, 
  TrendingUp, 
  Clock, 
  Users, 
  CheckCircle2, 
  Download, 
  Calendar 
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { mockChartData, mockStatistics } from "@/data/mockData";

const timeRanges = ["Last 7 Days", "Last 30 Days", "This Quarter", "This Year"];

export function AnalyticsContent() {
  const [selectedRange, setSelectedRange] = useState("This Year");

  return (
    <div className="max-w-7xl mx-auto p-4 lg:p-8 space-y-8">
      
      {/* Header & Filters */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }} 
        animate={{ opacity: 1, y: 0 }} 
        className="flex flex-col md:flex-row md:items-center justify-between gap-4"
      >
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white font-[family-name:var(--font-jakarta)]">
            Analytics Dashboard
          </h1>
          <p className="text-gray-600 dark:text-gray-400 mt-1">
            Comprehensive data insights for Bahawalpur city governance
          </p>
        </div>
        
        <div className="flex items-center gap-3">
          <div className="relative">
            <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
            <select 
              value={selectedRange}
              onChange={(e) => setSelectedRange(e.target.value)}
              className="pl-9 pr-8 py-2 bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-lg text-sm text-gray-700 dark:text-gray-300 focus:outline-none focus:ring-2 focus:ring-primary-500 appearance-none cursor-pointer"
            >
              {timeRanges.map((range) => (
                <option key={range} value={range}>{range}</option>
              ))}
            </select>
          </div>
          <button className="flex items-center gap-2 px-4 py-2 bg-primary-600 hover:bg-primary-700 text-white text-sm font-medium rounded-lg transition-colors shadow-sm">
            <Download className="w-4 h-4" />
            Export
          </button>
        </div>
      </motion.div>

      {/* KPI Stat Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { 
            title: "Total Reports", 
            value: mockStatistics.totalReports.toLocaleString(), 
            icon: BarChart3, 
            color: "text-primary-600", 
            bg: "bg-primary-100 dark:bg-primary-900/20",
            trend: "+12%",
            trendUp: true
          },
          { 
            title: "Resolved Issues", 
            value: mockStatistics.resolvedIssues.toLocaleString(), 
            icon: CheckCircle2, 
            color: "text-green-600", 
            bg: "bg-green-100 dark:bg-green-900/20",
            trend: "+8%",
            trendUp: true
          },
          { 
            title: "Avg. Resolution", 
            value: mockStatistics.avgResolutionTime, 
            icon: Clock, 
            color: "text-accent-600", 
            bg: "bg-accent-100 dark:bg-accent-900/20",
            trend: "-0.4 days",
            trendUp: true
          },
          { 
            title: "Active Contractors", 
            value: mockStatistics.activeContractors.toString(), 
            icon: Users, 
            color: "text-secondary-600", 
            bg: "bg-secondary-100 dark:bg-secondary-900/20",
            trend: "+3",
            trendUp: true
          },
        ].map((stat, i) => (
          <motion.div
            key={stat.title}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
          >
            <Card className="hover:shadow-md transition-shadow duration-300">
              <CardContent className="p-5">
                <div className="flex items-center justify-between mb-3">
                  <div className={`p-2.5 rounded-lg ${stat.bg}`}>
                    <stat.icon className={`w-5 h-5 ${stat.color}`} />
                  </div>
                  <Badge variant={stat.trendUp ? "success" : "danger"} className="text-xs">
                    {stat.trend}
                  </Badge>
                </div>
                <p className="text-sm font-medium text-gray-500 dark:text-gray-400">{stat.title}</p>
                <p className="text-2xl font-bold text-gray-900 dark:text-white mt-1 font-[family-name:var(--font-jakarta)]">
                  {stat.value}
                </p>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>

      {/* Charts Grid */}
      <div className="grid lg:grid-cols-2 gap-6">
        
        {/* Reports by Category */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
          <Card className="h-full">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-base">
                <BarChart3 className="w-4 h-4 text-primary-600" />
                Reports by Category
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {mockChartData.reportsByCategory.map((item, i) => (
                  <div key={i} className="group">
                    <div className="flex justify-between text-sm mb-1.5">
                      <span className="text-gray-700 dark:text-gray-300 font-medium">{item.label}</span>
                      <span className="text-gray-900 dark:text-white font-semibold">{item.value}</span>
                    </div>
                    <div className="w-full bg-gray-100 dark:bg-gray-800 rounded-full h-2.5 overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${(item.value / 300) * 100}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8, delay: i * 0.05 }}
                        className="h-full rounded-full"
                        style={{ backgroundColor: item.color }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Monthly Reports Trend */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
          <Card className="h-full">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-base">
                <TrendingUp className="w-4 h-4 text-secondary-600" />
                Monthly Reports Trend
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-end justify-between gap-2 h-52 pt-4">
                {mockChartData.monthlyReports.map((item, i) => (
                  <div key={i} className="flex-1 flex flex-col items-center gap-2 group">
                    <span className="text-xs font-semibold text-gray-700 dark:text-gray-300 opacity-0 group-hover:opacity-100 transition-opacity">
                      {item.value}
                    </span>
                    <motion.div
                      initial={{ height: 0 }}
                      whileInView={{ height: `${(item.value / 220) * 100}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.8, delay: i * 0.1 }}
                      className="w-full bg-gradient-to-t from-primary-600 to-primary-400 rounded-t-md hover:from-primary-500 hover:to-primary-300 transition-colors cursor-pointer relative"
                    >
                      <div className="absolute inset-x-0 top-0 h-1 bg-white/20 rounded-t-md" />
                    </motion.div>
                    <span className="text-xs text-gray-500 dark:text-gray-400 font-medium">{item.label}</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Contractor Performance (Full Width) */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6 }} className="lg:col-span-2">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle className="flex items-center gap-2 text-base">
                  <CheckCircle2 className="w-4 h-4 text-green-600" />
                  Contractor Performance Comparison
                </CardTitle>
                <Badge variant="outline" className="text-xs">Top Performers</Badge>
              </div>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
                {mockChartData.contractorPerformance.map((item, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.6 + i * 0.1 }}
                    className="text-center p-4 bg-gray-50 dark:bg-gray-800/50 rounded-xl border border-gray-100 dark:border-gray-700 hover:border-primary-200 dark:hover:border-primary-800 transition-colors"
                  >
                    <div className="relative w-20 h-20 mx-auto mb-3">
                      <svg className="w-full h-full" viewBox="0 0 100 100">
                        <circle 
                          cx="50" cy="50" r="40" fill="none" stroke="currentColor" strokeWidth="8" 
                          className="text-gray-200 dark:text-gray-700" 
                        />
                        <motion.circle
                          cx="50" cy="50" r="40" fill="none" stroke="currentColor" strokeWidth="8"
                          strokeLinecap="round"
                          strokeDasharray={`${item.value * 2.51} 251`}
                          className={item.value >= 80 ? "text-green-500" : item.value >= 70 ? "text-accent-500" : "text-primary-500"}
                          initial={{ strokeDasharray: "0 251" }}
                          whileInView={{ strokeDasharray: `${item.value * 2.51} 251` }}
                          viewport={{ once: true }}
                          transition={{ duration: 1, delay: 0.6 + i * 0.1 }}
                          transform="rotate(-90 50 50)"
                        />
                      </svg>
                      <div className="absolute inset-0 flex items-center justify-center">
                        <span className="text-sm font-bold text-gray-900 dark:text-white">{item.value}%</span>
                      </div>
                    </div>
                    <p className="text-xs font-semibold text-gray-700 dark:text-gray-300 truncate px-2">
                      {item.label}
                    </p>
                  </motion.div>
                ))}
              </div>
            </CardContent>
          </Card>
        </motion.div>

      </div>
    </div>
  );
}