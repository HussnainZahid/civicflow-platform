// app/dashboard/contractor/notifications/page.tsx
"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Bell, CheckCircle2, AlertCircle, Info, Trash2, Filter, Briefcase } from "lucide-react";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/lib/auth";

interface Notification {
  id: string;
  type: "task_assigned" | "deadline_reminder" | "payment" | "system";
  title: string;
  message: string;
  read: boolean;
  createdAt: string;
  taskId?: string;
}

const mockNotifications: Notification[] = [
  { id: "1", type: "task_assigned", title: "New Task Assigned", message: "You have been assigned to clear garbage at Circular Road", read: false, createdAt: "2024-01-16 10:00", taskId: "CF-2024-001" },
  { id: "2", type: "deadline_reminder", title: "Deadline Approaching", message: "Task CF-2024-005 is due in 2 days", read: false, createdAt: "2024-01-16 09:00", taskId: "CF-2024-005" },
  { id: "3", type: "payment", title: "Payment Processed", message: "Payment of PKR 50,000 has been processed for completed tasks", read: true, createdAt: "2024-01-15 14:00" },
  { id: "4", type: "task_assigned", title: "Task Completed", message: "Your task CF-2024-003 has been marked as completed", read: true, createdAt: "2024-01-14 16:00", taskId: "CF-2024-003" },
  { id: "5", type: "system", title: "Platform Update", message: "New features added to contractor dashboard", read: true, createdAt: "2024-01-13 12:00" },
];

export default function ContractorNotificationsPage() {
  const { user } = useAuth();
  const [filter, setFilter] = useState("all");
  const [notifications, setNotifications] = useState(mockNotifications);

  const filteredNotifications = notifications.filter(n => 
    filter === "all" || n.type === filter
  );

  const markAsRead = (id: string) => {
    setNotifications(notifications.map(n => 
      n.id === id ? { ...n, read: true } : n
    ));
  };

  const markAllAsRead = () => {
    setNotifications(notifications.map(n => ({ ...n, read: true })));
  };

  const deleteNotification = (id: string) => {
    setNotifications(notifications.filter(n => n.id !== id));
  };

  const getIcon = (type: string) => {
    switch (type) {
      case "task_assigned": return <Briefcase className="w-5 h-5 text-primary-600" />;
      case "deadline_reminder": return <AlertCircle className="w-5 h-5 text-orange-600" />;
      case "payment": return <CheckCircle2 className="w-5 h-5 text-green-600" />;
      case "system": return <Info className="w-5 h-5 text-gray-600" />;
      default: return <Bell className="w-5 h-5" />;
    }
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case "task_assigned": return "bg-primary-100 text-primary-800 dark:bg-primary-900/30 dark:text-primary-400";
      case "deadline_reminder": return "bg-orange-100 text-orange-800 dark:bg-orange-900/30 dark:text-orange-400";
      case "payment": return "bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400";
      case "system": return "bg-gray-100 text-gray-800 dark:bg-gray-800 dark:text-gray-400";
      default: return "bg-gray-100 text-gray-800";
    }
  };

  const unreadCount = notifications.filter(n => !n.read).length;

  return (
    <DashboardLayout role="contractor" title="Notifications">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-900 dark:text-white font-[family-name:var(--font-jakarta)]">
              Notifications
            </h1>
            <p className="text-gray-600 dark:text-gray-400 mt-1">
              {unreadCount} unread notification{unreadCount !== 1 ? "s" : ""}
            </p>
          </div>
          {unreadCount > 0 && (
            <Button onClick={markAllAsRead} variant="outline" size="sm">
              Mark all as read
            </Button>
          )}
        </div>
      </motion.div>

      {/* Filters */}
      <Card className="mb-6">
        <CardContent className="p-4">
          <div className="flex items-center gap-2 flex-wrap">
            <Filter className="w-4 h-4 text-gray-500" />
            {["all", "task_assigned", "deadline_reminder", "payment", "system"].map((type) => (
              <button
                key={type}
                onClick={() => setFilter(type)}
                className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${
                  filter === type
                    ? "bg-primary-100 dark:bg-primary-900/30 text-primary-700 dark:text-primary-400"
                    : "bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400 hover:bg-gray-200"
                }`}
              >
                {type === "all" ? "All" : type.replace("_", " ").split(" ").map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(" ")}
              </button>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Notifications List */}
      <div className="space-y-3">
        {filteredNotifications.map((notification, index) => (
          <motion.div
            key={notification.id}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.05 }}
          >
            <Card className={`hover:shadow-md transition-shadow ${!notification.read ? "border-primary-200 dark:border-primary-800" : ""}`}>
              <CardContent className="p-4">
                <div className="flex items-start gap-4">
                  <div className={`w-10 h-10 rounded-lg flex items-center justify-center shrink-0 ${
                    !notification.read ? "bg-primary-100 dark:bg-primary-900/30" : "bg-gray-100 dark:bg-gray-800"
                  }`}>
                    {getIcon(notification.type)}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2 mb-1">
                      <div className="flex items-center gap-2 flex-wrap">
                        <h3 className="font-semibold text-gray-900 dark:text-white">
                          {notification.title}
                        </h3>
                        <Badge className={getTypeColor(notification.type)}>
                          {notification.type.replace("_", " ").split(" ").map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(" ")}
                        </Badge>
                        {!notification.read && (
                          <span className="w-2 h-2 bg-primary-500 rounded-full"></span>
                        )}
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="text-xs text-gray-500 whitespace-nowrap">{notification.createdAt}</span>
                        <button
                          onClick={() => deleteNotification(notification.id)}
                          className="p-1 hover:bg-red-50 dark:hover:bg-red-900/20 rounded transition-colors"
                        >
                          <Trash2 className="w-4 h-4 text-gray-400 hover:text-red-600" />
                        </button>
                      </div>
                    </div>
                    <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">
                      {notification.message}
                    </p>
                    {notification.taskId && (
                      <p className="text-xs text-primary-600 dark:text-primary-400">
                        Task: {notification.taskId}
                      </p>
                    )}
                  </div>
                  {!notification.read && (
                    <button
                      onClick={() => markAsRead(notification.id)}
                      className="text-xs text-primary-600 hover:underline whitespace-nowrap"
                    >
                      Mark as read
                    </button>
                  )}
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>

      {filteredNotifications.length === 0 && (
        <Card>
          <CardContent className="p-12 text-center">
            <Bell className="w-12 h-12 text-gray-400 mx-auto mb-4" />
            <p className="text-gray-600 dark:text-gray-400">No notifications found</p>
          </CardContent>
        </Card>
      )}
    </DashboardLayout>
  );
}