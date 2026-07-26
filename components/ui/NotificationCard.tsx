"use client";

import { motion } from "framer-motion";
import { Bell, AlertTriangle, CheckCircle2, Briefcase, MessageSquare, Settings } from "lucide-react";
import { cn, formatRelativeTime } from "@/lib/utils";
import { Notification } from "@/types";

interface NotificationCardProps {
  notification: Notification;
  index?: number;
}

const iconMap = {
  status_update: CheckCircle2,
  assignment: Briefcase,
  complaint: MessageSquare,
  emergency: AlertTriangle,
  system: Settings,
};

const colorMap = {
  status_update: "bg-blue-100 text-blue-600 dark:bg-blue-900/30 dark:text-blue-400",
  assignment: "bg-purple-100 text-purple-600 dark:bg-purple-900/30 dark:text-purple-400",
  complaint: "bg-orange-100 text-orange-600 dark:bg-orange-900/30 dark:text-orange-400",
  emergency: "bg-red-100 text-red-600 dark:bg-red-900/30 dark:text-red-400",
  system: "bg-gray-100 text-gray-600 dark:bg-gray-800 dark:text-gray-400",
};

export function NotificationCard({ notification, index = 0 }: NotificationCardProps) {
  const Icon = iconMap[notification.type];

  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: index * 0.05 }}
      className={cn(
        "flex items-start gap-4 p-4 rounded-xl border transition-colors",
        notification.read
          ? "bg-white dark:bg-gray-900 border-gray-200 dark:border-gray-800"
          : "bg-primary-50/50 dark:bg-primary-900/10 border-primary-200 dark:border-primary-800"
      )}
    >
      <div className={cn("w-10 h-10 rounded-lg flex items-center justify-center shrink-0", colorMap[notification.type])}>
        <Icon className="w-5 h-5" />
      </div>
      <div className="flex-1 min-w-0">
        <div className="flex items-center justify-between gap-2">
          <h4 className="text-sm font-semibold text-gray-900 dark:text-white">
            {notification.title}
          </h4>
          <span className="text-xs text-gray-500 shrink-0">
            {formatRelativeTime(notification.createdAt)}
          </span>
        </div>
        <p className="text-sm text-gray-600 dark:text-gray-400 mt-0.5">
          {notification.message}
        </p>
      </div>
      {!notification.read && (
        <div className="w-2 h-2 rounded-full bg-primary-500 shrink-0 mt-2" />
      )}
    </motion.div>
  );
}