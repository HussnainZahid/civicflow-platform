"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  FileText, 
  Search, 
  MapPin, 
  Clock, 
  CheckCircle2, 
  AlertCircle, 
  User, 
  PlusCircle,
  Bell,
  ChevronDown,
  X,
  Filter
} from "lucide-react";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { mockIssues, mockNotifications, issueCategories } from "@/data/mockData";
import { getCategoryColor, formatDate, getStatusLabel } from "@/lib/utils";
import { Issue, Notification } from "@/types";

// Helper function for status colors
const getStatusColor = (status: string): string => {
  const colors: Record<string, string> = {
    pending: "bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400",
    in_progress: "bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400",
    assigned: "bg-purple-100 text-purple-800 dark:bg-purple-900/30 dark:text-purple-400",
    resolved: "bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400",
    closed: "bg-gray-100 text-gray-800 dark:bg-gray-800 dark:text-gray-400",
    rejected: "bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400",
  };
  return colors[status] || "bg-gray-100 text-gray-800";
};

export function CitizenDashboardContent() {
  const [activeTab, setActiveTab] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [notifications, setNotifications] = useState<Notification[]>(mockNotifications);
  const [reports, setReports] = useState<Issue[]>(mockIssues);
  const [showFilters, setShowFilters] = useState(false);
  const [showIssueModal, setShowIssueModal] = useState(false);
  const [selectedIssue, setSelectedIssue] = useState<Issue | null>(null);

  const filteredReports = reports.filter((report) => {
    const matchesSearch = 
      report.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      report.trackingId.toLowerCase().includes(searchQuery.toLowerCase()) ||
      report.address.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = activeTab === "all" || report.status === activeTab;
    return matchesSearch && matchesStatus;
  });

  const stats = {
    total: reports.length,
    pending: reports.filter(r => r.status === "pending").length,
    inProgress: reports.filter(r => r.status === "in_progress").length,
    resolved: reports.filter(r => r.status === "resolved").length,
  };

  const handleMarkAsRead = (id: string) => {
    setNotifications(notifications.map(n => n.id === id ? { ...n, read: true } : n));
  };

  const handleMarkAllAsRead = () => {
    setNotifications(notifications.map(n => ({ ...n, read: true })));
  };

  const handleDeleteNotification = (id: string) => {
    setNotifications(notifications.filter(n => n.id !== id));
  };

  return (
    <DashboardLayout role="citizen" title="Citizen Dashboard">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white font-[family-name:var(--font-jakarta)]">
          Your Dashboard
        </h1>
        <p className="text-gray-600 dark:text-gray-400 mt-1">
          Track your civic issues and stay connected with local government
        </p>
      </motion.div>

      {/* Stats Section */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        {[
          { title: "Total Reports", value: stats.total, icon: FileText, color: "text-primary-600", bg: "bg-primary-100 dark:bg-primary-900/30" },
          { title: "Pending", value: stats.pending, icon: Clock, color: "text-yellow-600", bg: "bg-yellow-100 dark:bg-yellow-900/30" },
          { title: "In Progress", value: stats.inProgress, icon: AlertCircle, color: "text-blue-600", bg: "bg-blue-100 dark:bg-blue-900/30" },
          { title: "Resolved", value: stats.resolved, icon: CheckCircle2, color: "text-green-600", bg: "bg-green-100 dark:bg-green-900/30" }
        ].map((stat, index) => (
          <motion.div key={stat.title} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: index * 0.1 }}>
            <Card>
              <CardContent className="p-4">
                <div className="flex items-center gap-3">
                  <div className={`p-2.5 rounded-lg ${stat.bg}`}>
                    <stat.icon className={`w-5 h-5 ${stat.color}`} />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-gray-500 dark:text-gray-400">{stat.title}</p>
                    <p className="text-2xl font-bold text-gray-900 dark:text-white mt-1">{stat.value}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>

      {/* Quick Actions */}
      <Card className="mb-6">
        <CardContent className="p-4">
          <div className="flex flex-col sm:flex-row gap-3">
            <Button onClick={() => setShowIssueModal(true)} className="flex-1 flex items-center justify-center gap-2 bg-primary-600 hover:bg-primary-700 text-white">
              <PlusCircle className="w-4 h-4" /> Report New Issue
            </Button>
            <Button variant="outline" className="flex-1 flex items-center justify-center gap-2">
              <MapPin className="w-4 h-4" /> View City Map
            </Button>
            <Button variant="outline" className="flex-1 flex items-center justify-center gap-2">
              <Bell className="w-4 h-4" /> Notifications
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Main Content Grid */}
      <div className="grid lg:grid-cols-3 gap-6">
        {/* Reports Section */}
        <div className="lg:col-span-2">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="flex items-center gap-2"><FileText className="w-5 h-5" /> My Reports</CardTitle>
                  <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">Track the status of your submitted civic issues</p>
                </div>
                <div className="flex items-center gap-2">
                  <button onClick={() => setShowFilters(!showFilters)} className="flex items-center gap-1 text-sm text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white">
                    <Filter className="w-4 h-4" /> Filters
                  </button>
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                    <input
                      type="text" value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder="Search..." className="w-full pl-10 pr-4 py-2 bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg text-sm text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary-500"
                    />
                  </div>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <AnimatePresence>
                {showFilters && (
                  <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="mb-4 overflow-hidden">
                    <div className="flex flex-wrap gap-2">
                      {["all", "pending", "in_progress", "resolved"].map((status) => (
                        <button key={status} onClick={() => setActiveTab(status)} className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${activeTab === status ? "bg-primary-100 dark:bg-primary-900/30 text-primary-700 dark:text-primary-400 border border-primary-200 dark:border-primary-800" : "bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400"}`}>
                          {status === "all" ? "All" : status.replace("_", " ").split(" ").map((w: string) => w.charAt(0).toUpperCase() + w.slice(1)).join(" ")}
                        </button>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              <div className="space-y-3">
                {filteredReports.length > 0 ? filteredReports.map((report, index) => (
                  <motion.div key={report.id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: index * 0.05 }}
                    className="p-4 bg-gray-50 dark:bg-gray-800/50 rounded-xl border border-gray-200 dark:border-gray-700 hover:shadow-sm transition-shadow cursor-pointer"
                    onClick={() => setSelectedIssue(report)}>
                    <div className="flex items-start justify-between mb-2">
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 mb-1 flex-wrap">
                          <Badge variant="outline" className="font-mono text-xs">{report.trackingId}</Badge>
                          <Badge className={getStatusColor(report.status)}>{getStatusLabel(report.status)}</Badge>
                        </div>
                        <h3 className="font-semibold text-gray-900 dark:text-white mb-1 truncate">{report.description}</h3>
                        <div className="flex items-center gap-3 text-sm text-gray-500">
                          <div className="flex items-center gap-1"><MapPin className="w-4 h-4" /><span className="truncate">{report.address}</span></div>
                          <div className="flex items-center gap-1"><Clock className="w-4 h-4" /><span>{formatDate(report.submittedAt)}</span></div>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )) : (
                  <div className="text-center py-12">
                    <FileText className="w-12 h-12 text-gray-300 dark:text-gray-600 mx-auto mb-3" />
                    <p className="text-gray-500 dark:text-gray-400">No reports found matching your criteria.</p>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Right Sidebar - Notifications */}
        <div>
          <Card className="mb-6">
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle className="flex items-center gap-2"><Bell className="w-5 h-5" /> Notifications</CardTitle>
                <button onClick={handleMarkAllAsRead} className="text-xs text-gray-500 hover:text-gray-900 dark:hover:text-white">Mark all as read</button>
              </div>
            </CardHeader>
            <CardContent className="space-y-3 max-h-[500px] overflow-y-auto">
              {notifications.length > 0 ? notifications.map((notification, index) => (
                <motion.div key={notification.id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: index * 0.05 }}
                  className="p-3 bg-gray-50 dark:bg-gray-800/50 rounded-lg border border-gray-200 dark:border-gray-700">
                  <div className="flex items-start justify-between mb-1">
                    <h4 className="font-semibold text-sm text-gray-900 dark:text-white">{notification.title}</h4>
                    <button onClick={() => handleDeleteNotification(notification.id)} className="text-gray-400 hover:text-red-500"><X className="w-4 h-4" /></button>
                  </div>
                  <p className="text-xs text-gray-600 dark:text-gray-400 mb-2">{notification.message}</p>
                  {!notification.read && <button onClick={() => handleMarkAsRead(notification.id)} className="text-xs text-primary-600 hover:underline">Mark as read</button>}
                </motion.div>
              )) : <p className="text-center text-gray-500 py-4">No notifications</p>}
            </CardContent>
          </Card>

          {/* Selected Issue Details */}
          <AnimatePresence>
            {selectedIssue && (
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 20 }}>
                <Card>
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <CardTitle className="text-base">Issue Details</CardTitle>
                      <button onClick={() => setSelectedIssue(null)} className="p-1 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg"><X className="w-4 h-4" /></button>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <Badge variant="outline" className="font-mono text-xs mb-3">{selectedIssue.trackingId}</Badge>
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-white capitalize mb-2">{selectedIssue.category.replace(/_/g, " ")}</h3>
                    <Badge className={getStatusColor(selectedIssue.status)}>{getStatusLabel(selectedIssue.status)}</Badge>
                    <p className="text-sm text-gray-600 dark:text-gray-400 mt-3 mb-4">{selectedIssue.description}</p>
                    <div className="space-y-2 text-sm">
                      <div className="flex items-center gap-2"><MapPin className="w-4 h-4 text-gray-400" /><span>{selectedIssue.address}</span></div>
                      <div className="flex items-center gap-2"><User className="w-4 h-4 text-gray-400" /><span>{selectedIssue.submittedBy}</span></div>
                      <div className="flex items-center gap-2"><Clock className="w-4 h-4 text-gray-400" /><span>{formatDate(selectedIssue.submittedAt)}</span></div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </DashboardLayout>
  );
}