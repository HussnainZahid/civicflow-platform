"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Bell, CheckCircle2, AlertCircle, Info, X, Filter } from "lucide-react";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { mockNotifications } from "@/data/mockData";
import { formatDate } from "@/lib/utils";
import { Notification } from "@/types";

export function NotificationsContent() {
  const [notifications, setNotifications] = useState<Notification[]>(mockNotifications);
  const [filter, setFilter] = useState("all");

  const filteredNotifications = filter === "all" 
    ? notifications 
    : notifications.filter(n => n.type === filter);

  const handleMarkAsRead = (id: string) => {
    setNotifications(notifications.map(n => n.id === id ? { ...n, read: true } : n));
  };

  const handleMarkAllAsRead = () => {
    setNotifications(notifications.map(n => ({ ...n, read: true })));
  };

  const handleDelete = (id: string) => {
    setNotifications(notifications.filter(n => n.id !== id));
  };

  const getIcon = (type: string) => {
    switch (type) {
      case "status_update": return <CheckCircle2 className="w-5 h-5 text-green-600" />;
      case "assignment": return <Info className="w-5 h-5 text-blue-600" />;
      case "emergency": return <AlertCircle className="w-5 h-5 text-red-600" />;
      default: return <Bell className="w-5 h-5 text-gray-600" />;
    }
  };

  const getTypeColor = (type: string) => {
    const colors: Record<string, string> = {
      status_update: "bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400",
      assignment: "bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400",
      emergency: "bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400",
      system: "bg-gray-100 text-gray-800 dark:bg-gray-800 dark:text-gray-400",
    };
    return colors[type] || "bg-gray-100 text-gray-800";
  };

  const unreadCount = notifications.filter(n => !n.read).length;

  return (
    <DashboardLayout role="citizen" title="Notifications">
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
            <Button onClick={handleMarkAllAsRead} variant="outline" size="sm">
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
            {["all", "status_update", "assignment", "emergency", "system"].map((type) => (
              <button
                key={type}
                onClick={() => setFilter(type)}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
                  filter === type
                    ? "bg-primary-100 dark:bg-primary-900/30 text-primary-700 dark:text-primary-400 border border-primary-200 dark:border-primary-800"
                    : "bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-gray-700"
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
        {filteredNotifications.length > 0 ? (
          filteredNotifications.map((notification, index) => (
            <motion.div
              key={notification.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.05 }}
              className={`p-4 rounded-xl border transition-shadow hover:shadow-md ${
                notification.read
                  ? "bg-white dark:bg-gray-900 border-gray-200 dark:border-gray-800"
                  : "bg-primary-50/50 dark:bg-primary-900/10 border-primary-200 dark:border-primary-800"
              }`}
            >
              <div className="flex items-start gap-4">
                <div className={`w-10 h-10 rounded-lg flex items-center justify-center shrink-0 ${
                  notification.read ? "bg-gray-100 dark:bg-gray-800" : "bg-primary-100 dark:bg-primary-900/30"
                }`}>
                  {getIcon(notification.type)}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2 mb-1">
                    <div className="flex items-center gap-2 flex-wrap">
                      <h3 className="font-semibold text-gray-900 dark:text-white">{notification.title}</h3>
                      <Badge className={getTypeColor(notification.type)}>
                        {notification.type.replace("_", " ").split(" ").map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(" ")}
                      </Badge>
                      {!notification.read && <span className="w-2 h-2 bg-primary-500 rounded-full" />}
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-xs text-gray-500 whitespace-nowrap">{formatDate(notification.createdAt)}</span>
                      <button onClick={() => handleDelete(notification.id)} className="p-1 hover:bg-red-50 dark:hover:bg-red-900/20 rounded">
                        <X className="w-4 h-4 text-gray-400 hover:text-red-600" />
                      </button>
                    </div>
                  </div>
                  <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">{notification.message}</p>
                  {notification.issueId && (
                    <p className="text-xs text-primary-600 dark:text-primary-400">Related Issue: {notification.issueId}</p>
                  )}
                </div>
                {!notification.read && (
                  <button onClick={() => handleMarkAsRead(notification.id)} className="text-xs text-primary-600 hover:underline whitespace-nowrap">
                    Mark as read
                  </button>
                )}
              </div>
            </motion.div>
          ))
        ) : (
          <Card>
            <CardContent className="p-12 text-center">
              <Bell className="w-12 h-12 text-gray-300 dark:text-gray-600 mx-auto mb-3" />
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-1">No Notifications</h3>
              <p className="text-gray-500 dark:text-gray-400">You're all caught up!</p>
            </CardContent>
          </Card>
        )}
      </div>
    </DashboardLayout>
  );
}