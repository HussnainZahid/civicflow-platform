"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { 
  MapPin, 
  AlertCircle, 
  Clock, 
  CheckCircle2, 
  TrendingUp,
  MessageSquare,
  Bell,
  User,
  Phone,
  Eye,
  Filter,
  Users,
  FileText
} from "lucide-react";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/lib/auth";

interface StreetIssue {
  id: string;
  trackingId: string;
  category: string;
  description: string;
  status: "pending" | "in_progress" | "assigned" | "resolved";
  submittedBy: string;
  submittedAt: string;
  priority: "low" | "medium" | "high" | "critical";
  address: string;
}

interface AssignedStreet {
  id: string;
  name: string;
  totalIssues: number;
  resolvedIssues: number;
  pendingIssues: number;
}

const mockStreets: AssignedStreet[] = [
  { id: "1", name: "Circular Road", totalIssues: 8, resolvedIssues: 5, pendingIssues: 3 },
  { id: "2", name: "Model Town Street 7", totalIssues: 12, resolvedIssues: 9, pendingIssues: 3 },
  { id: "3", name: "University Road", totalIssues: 5, resolvedIssues: 3, pendingIssues: 2 },
];

const mockIssues: StreetIssue[] = [
  { 
    id: "1", 
    trackingId: "CF-2024-001", 
    category: "Garbage Collection", 
    description: "Large garbage pile near intersection causing smell",
    status: "in_progress", 
    submittedBy: "Ahmed Khan", 
    submittedAt: "2024-01-15", 
    priority: "high",
    address: "Circular Road, Near Chowk Bazaar"
  },
  { 
    id: "2", 
    trackingId: "CF-2024-002", 
    category: "Broken Road", 
    description: "Major pothole causing traffic issues and vehicle damage",
    status: "pending", 
    submittedBy: "Sara Malik", 
    submittedAt: "2024-01-16", 
    priority: "critical",
    address: "Farid Gate Road"
  },
  { 
    id: "3", 
    trackingId: "CF-2024-006", 
    category: "Street Lights", 
    description: "Street lights not working for 3 days",
    status: "assigned", 
    submittedBy: "Usman Tariq", 
    submittedAt: "2024-01-14", 
    priority: "medium",
    address: "Model Town Street 7"
  },
  { 
    id: "4", 
    trackingId: "CF-2024-007", 
    category: "Water Supply", 
    description: "Low water pressure in the area",
    status: "resolved", 
    submittedBy: "Fatima Zahra", 
    submittedAt: "2024-01-12", 
    priority: "low",
    address: "University Road"
  },
];

export default function StreetRepDashboard() {
  const { user } = useAuth();
  const [statusFilter, setStatusFilter] = useState("all");

  const filteredIssues = mockIssues.filter(issue => 
    statusFilter === "all" || issue.status === statusFilter
  );

  const getStatusColor = (status: string) => {
    switch (status) {
      case "resolved": return "bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400";
      case "in_progress": return "bg-blue-100 text-blue-800 dark:bg-blue-100/30 dark:text-blue-400";
      case "assigned": return "bg-purple-100 text-purple-800 dark:bg-purple-900/30 dark:text-purple-400";
      case "pending": return "bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400";
      default: return "bg-gray-100 text-gray-800";
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "critical": return "bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400";
      case "high": return "bg-orange-100 text-orange-800 dark:bg-orange-900/30 dark:text-orange-400";
      case "medium": return "bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400";
      case "low": return "bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400";
      default: return "bg-gray-100 text-gray-800";
    }
  };

  const totalIssues = mockStreets.reduce((sum, s) => sum + s.totalIssues, 0);
  const resolvedIssues = mockStreets.reduce((sum, s) => sum + s.resolvedIssues, 0);
  const pendingIssues = mockStreets.reduce((sum, s) => sum + s.pendingIssues, 0);
  const resolutionRate = Math.round((resolvedIssues / totalIssues) * 100);

  return (
    <DashboardLayout role="street_representative" title="Street Representative Dashboard">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white font-[family-name:var(--font-jakarta)]">
          Street Representative Dashboard
        </h1>
        <p className="text-gray-600 dark:text-gray-400 mt-1">
          Managing: {mockStreets.length} Streets • {user?.city || "Bahawalpur"}
        </p>
      </motion.div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-primary-100 dark:bg-primary-900/30 rounded-xl flex items-center justify-center">
                <MapPin className="w-6 h-6 text-primary-600 dark:text-primary-400" />
              </div>
              <div>
                <p className="text-2xl font-bold text-gray-900 dark:text-white">{mockStreets.length}</p>
                <p className="text-xs text-gray-500">Assigned Streets</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-yellow-100 dark:bg-yellow-900/30 rounded-xl flex items-center justify-center">
                <AlertCircle className="w-6 h-6 text-yellow-600 dark:text-yellow-400" />
              </div>
              <div>
                <p className="text-2xl font-bold text-gray-900 dark:text-white">{pendingIssues}</p>
                <p className="text-xs text-gray-500">Pending Issues</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-green-100 dark:bg-green-900/30 rounded-xl flex items-center justify-center">
                <CheckCircle2 className="w-6 h-6 text-green-600 dark:text-green-400" />
              </div>
              <div>
                <p className="text-2xl font-bold text-gray-900 dark:text-white">{resolvedIssues}</p>
                <p className="text-xs text-gray-500">Resolved</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900/30 rounded-xl flex items-center justify-center">
                <TrendingUp className="w-6 h-6 text-blue-600 dark:text-blue-400" />
              </div>
              <div>
                <p className="text-2xl font-bold text-gray-900 dark:text-white">{resolutionRate}%</p>
                <p className="text-xs text-gray-500">Resolution Rate</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Main Content - Issues */}
        <div className="lg:col-span-2 space-y-6">
          {/* Assigned Streets */}
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle className="flex items-center gap-2">
                  <MapPin className="w-5 h-5" />
                  Assigned Streets
                </CardTitle>
                <Badge variant="secondary">{mockStreets.length} streets</Badge>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {mockStreets.map((street, index) => (
                  <motion.div
                    key={street.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className="p-4 bg-gray-50 dark:bg-gray-800/50 rounded-xl border border-gray-100 dark:border-gray-700"
                  >
                    <div className="flex items-center justify-between mb-2">
                      <h3 className="font-semibold text-gray-900 dark:text-white">{street.name}</h3>
                      <span className="text-sm font-medium text-primary-600 dark:text-primary-400">
                        {Math.round((street.resolvedIssues / street.totalIssues) * 100)}% resolved
                      </span>
                    </div>
                    <div className="flex items-center gap-4 text-sm text-gray-600 dark:text-gray-400 mb-2">
                      <span className="flex items-center gap-1">
                        <FileText className="w-4 h-4" />
                        {street.totalIssues} total
                      </span>
                      <span className="flex items-center gap-1">
                        <CheckCircle2 className="w-4 h-4 text-green-600" />
                        {street.resolvedIssues} resolved
                      </span>
                      <span className="flex items-center gap-1">
                        <Clock className="w-4 h-4 text-yellow-600" />
                        {street.pendingIssues} pending
                      </span>
                    </div>
                    <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${(street.resolvedIssues / street.totalIssues) * 100}%` }}
                        transition={{ duration: 0.8, delay: index * 0.1 }}
                        className="bg-primary-500 h-2 rounded-full"
                      />
                    </div>
                  </motion.div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Active Issues */}
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle className="flex items-center gap-2">
                  <AlertCircle className="w-5 h-5" />
                  Active Issues
                </CardTitle>
                <div className="flex items-center gap-2">
                  <Filter className="w-4 h-4 text-gray-500" />
                  {["all", "pending", "in_progress", "assigned", "resolved"].map((status) => (
                    <button
                      key={status}
                      onClick={() => setStatusFilter(status)}
                      className={`px-3 py-1 rounded-lg text-xs font-medium transition-colors ${
                        statusFilter === status
                          ? "bg-primary-100 dark:bg-primary-900/30 text-primary-700 dark:text-primary-400"
                          : "bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400 hover:bg-gray-200"
                      }`}
                    >
                      {status === "all" ? "All" : status.replace("_", " ").split(" ").map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(" ")}
                    </button>
                  ))}
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {filteredIssues.map((issue, index) => (
                  <motion.div
                    key={issue.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.05 }}
                    className="p-4 bg-gray-50 dark:bg-gray-800/50 rounded-xl border border-gray-100 dark:border-gray-700 hover:shadow-md transition-shadow"
                  >
                    <div className="flex items-start justify-between mb-2">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1 flex-wrap">
                          <Badge variant="outline" className="font-mono text-xs">
                            {issue.trackingId}
                          </Badge>
                          <Badge className={getStatusColor(issue.status)}>
                            {issue.status.replace("_", " ").split(" ").map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(" ")}
                          </Badge>
                          <Badge className={getPriorityColor(issue.priority)}>
                            {issue.priority.charAt(0).toUpperCase() + issue.priority.slice(1)}
                          </Badge>
                        </div>
                        <h4 className="font-semibold text-gray-900 dark:text-white mb-1">
                          {issue.category}
                        </h4>
                        <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">
                          {issue.description}
                        </p>
                        <div className="flex items-center gap-4 text-xs text-gray-500">
                          <span className="flex items-center gap-1">
                            <User className="w-3 h-3" />
                            {issue.submittedBy}
                          </span>
                          <span className="flex items-center gap-1">
                            <MapPin className="w-3 h-3" />
                            {issue.address}
                          </span>
                          <span className="flex items-center gap-1">
                            <Clock className="w-3 h-3" />
                            {issue.submittedAt}
                          </span>
                        </div>
                      </div>
                      <Button variant="outline" size="sm" className="ml-4">
                        <Eye className="w-4 h-4 mr-1" />
                        View
                      </Button>
                    </div>
                  </motion.div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Performance Stats */}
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
                  <span className="font-semibold text-gray-900 dark:text-white">{resolutionRate}%</span>
                </div>
                <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                  <div className="bg-primary-500 h-2 rounded-full" style={{ width: `${resolutionRate}%` }} />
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
              <div className="p-3 bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg">
                <p className="text-sm font-medium text-blue-800 dark:text-blue-300">Reminder</p>
                <p className="text-xs text-blue-600 dark:text-blue-400 mt-0.5">3 pending issues require your verification</p>
              </div>
            </CardContent>
          </Card>

          {/* Quick Actions */}
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Quick Actions</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              <Button className="w-full justify-start" variant="outline">
                <MessageSquare className="w-4 h-4 mr-2" />
                Contact UC Officer
              </Button>
              <Button className="w-full justify-start" variant="outline">
                <Phone className="w-4 h-4 mr-2" />
                Call Contractor
              </Button>
              <Button className="w-full justify-start" variant="outline">
                <Users className="w-4 h-4 mr-2" />
                View Citizens
              </Button>
              <Button className="w-full justify-start" variant="outline">
                <FileText className="w-4 h-4 mr-2" />
                Generate Report
              </Button>
            </CardContent>
          </Card>

          {/* Recent Activity */}
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Recent Activity</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {[
                  { action: "Verified issue CF-2024-001", time: "2 hours ago", type: "success" },
                  { action: "Assigned contractor to CF-2024-002", time: "4 hours ago", type: "info" },
                  { action: "Received new complaint", time: "6 hours ago", type: "warning" },
                  { action: "Resolved issue CF-2024-007", time: "1 day ago", type: "success" },
                ].map((activity, index) => (
                  <div key={index} className="flex items-start gap-3">
                    <div className={`w-2 h-2 rounded-full mt-2 shrink-0 ${
                      activity.type === "success" ? "bg-green-500" :
                      activity.type === "warning" ? "bg-yellow-500" : "bg-blue-500"
                    }`} />
                    <div className="flex-1">
                      <p className="text-sm text-gray-900 dark:text-white">{activity.action}</p>
                      <p className="text-xs text-gray-500">{activity.time}</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </DashboardLayout>
  );
}