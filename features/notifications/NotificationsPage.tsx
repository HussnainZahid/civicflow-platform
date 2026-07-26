"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Bell, Check, Filter } from "lucide-react";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { NotificationCard } from "@/components/ui/NotificationCard";
import { FilterBar } from "@/components/ui/FilterBar";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { mockNotifications } from "@/data/mockData";

interface NotificationsPageProps {
  role: string;
}

const typeFilters = [
  { value: "all", label: "All" },
  { value: "status_update", label: "Status Updates" },
  { value: "assignment", label: "Assignments" },
  { value: "complaint", label: "Complaints" },
  { value: "emergency", label: "Emergency" },
  { value: "system", label: "System" },
];

export function NotificationsPage({ role }: NotificationsPageProps) {
  const [filter, setFilter] = useState("all");

  const filtered = filter === "all"
    ? mockNotifications
    : mockNotifications.filter((n) => n.type === filter);

  return (
    <DashboardLayout role={role} title="Notifications">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Notifications</h1>
            <p className="text-gray-600 dark:text-gray-400 mt-1">
              {filtered.length} notifications
            </p>
          </div>
          <Button variant="outline" size="sm">
            <Check className="w-4 h-4 mr-1" />
            Mark all read
          </Button>
        </div>
      </motion.div>

      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="mb-6">
        <FilterBar options={typeFilters} selected={filter} onChange={setFilter} />
      </motion.div>

      <div className="space-y-3">
        {filtered.map((notification, i) => (
          <NotificationCard key={notification.id} notification={notification} index={i} />
        ))}
      </div>
    </DashboardLayout>
  );
}