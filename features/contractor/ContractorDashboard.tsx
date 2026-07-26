"use client";

import { motion } from "framer-motion";
import {
  Briefcase,
  Clock,
  CheckCircle2,
  Upload,
  Calendar,
  Star,
  TrendingUp,
} from "lucide-react";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { StatCard } from "@/components/ui/StatCard";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { mockIssues, mockContractors } from "@/data/mockData";
import { formatDate } from "@/lib/utils";

export function ContractorDashboard() {
  const contractor = mockContractors[0];
  const assignedTasks = mockIssues.filter((i) => i.status === "assigned" || i.status === "in_progress");
  const completedTasks = mockIssues.filter((i) => i.status === "resolved");

  return (
    <DashboardLayout role="contractor" title="Contractor Dashboard">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
          Contractor Dashboard
        </h1>
        <p className="text-gray-600 dark:text-gray-400 mt-1">
          {contractor.name} • {contractor.company}
        </p>
      </motion.div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <StatCard title="Assigned Tasks" value={contractor.assignedTasks} icon={Briefcase} color="primary" delay={0} />
        <StatCard title="Completed" value={contractor.completedTasks} icon={CheckCircle2} color="success" delay={0.1} />
        <StatCard title="In Progress" value={assignedTasks.length} icon={Clock} color="warning" delay={0.2} />
        <StatCard title="Rating" value={`${contractor.rating}/5`} icon={Star} color="accent" delay={0.3} />
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Tasks */}
        <div className="lg:col-span-2 space-y-6">
          {/* Assigned Tasks */}
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle className="text-base">Assigned Tasks</CardTitle>
                <Badge variant="secondary">{assignedTasks.length} tasks</Badge>
              </div>
            </CardHeader>
            <CardContent className="space-y-3">
              {assignedTasks.map((task, i) => (
                <motion.div
                  key={task.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05 }}
                  className="flex items-center gap-4 p-4 bg-gray-50 dark:bg-gray-800/50 rounded-xl"
                >
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <Badge variant="outline" className="font-mono text-xs">{task.trackingId}</Badge>
                      <StatusBadge status={task.status} />
                    </div>
                    <p className="text-sm font-medium text-gray-900 dark:text-white capitalize">
                      {task.category.replace(/_/g, " ")}
                    </p>
                    <p className="text-xs text-gray-500 mt-0.5">{task.address}</p>
                  </div>
                  <div className="flex gap-2">
                    <Button size="sm" variant="outline">
                      <Upload className="w-3 h-3 mr-1" />
                      Upload
                    </Button>
                    <Button size="sm">
                      <CheckCircle2 className="w-3 h-3 mr-1" />
                      Complete
                    </Button>
                  </div>
                </motion.div>
              ))}
            </CardContent>
          </Card>

          {/* Work Calendar */}
          <Card>
            <CardHeader>
              <CardTitle className="text-base flex items-center gap-2">
                <Calendar className="w-4 h-4" />
                Work Calendar
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-7 gap-1 text-center">
                {["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map((day) => (
                  <div key={day} className="text-xs font-medium text-gray-500 py-2">{day}</div>
                ))}
                {Array.from({ length: 28 }, (_, i) => {
                  const hasWork = [3, 7, 12, 15, 18, 22, 25].includes(i + 1);
                  return (
                    <div
                      key={i}
                      className={`p-2 rounded-lg text-xs ${
                        hasWork
                          ? "bg-primary-100 dark:bg-primary-900/30 text-primary-700 dark:text-primary-400 font-medium"
                          : "text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800"
                      }`}
                    >
                      {i + 1}
                    </div>
                  );
                })}
              </div>
            </CardContent>
          </Card>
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
              <div className="text-center p-4 bg-primary-50 dark:bg-primary-900/20 rounded-xl">
                <div className="text-3xl font-bold text-primary-600 dark:text-primary-400">
                  {contractor.rating}
                </div>
                <div className="flex items-center justify-center gap-1 mt-1">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star
                      key={i}
                      className={`w-4 h-4 ${
                        i < Math.floor(contractor.rating)
                          ? "fill-accent-400 text-accent-400"
                          : "text-gray-300"
                      }`}
                    />
                  ))}
                </div>
                <p className="text-xs text-gray-500 mt-1">Overall Rating</p>
              </div>
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600 dark:text-gray-400">Completion Rate</span>
                  <span className="font-medium text-gray-900 dark:text-white">87%</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600 dark:text-gray-400">On-time Delivery</span>
                  <span className="font-medium text-gray-900 dark:text-white">78%</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600 dark:text-gray-400">Quality Score</span>
                  <span className="font-medium text-gray-900 dark:text-white">92%</span>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Quick Actions */}
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Quick Actions</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              <Button className="w-full" variant="outline">
                <Upload className="w-4 h-4 mr-2" />
                Upload Progress Photos
              </Button>
              <Button className="w-full" variant="outline">
                <CheckCircle2 className="w-4 h-4 mr-2" />
                Mark Work Completed
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </DashboardLayout>
  );
}