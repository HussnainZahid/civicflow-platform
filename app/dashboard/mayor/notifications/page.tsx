"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Bell, CheckCircle2, AlertCircle, Info, Trash2, Filter, Shield } from "lucide-react";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/lib/auth";

interface Notification {
    id: string;
    type: "emergency" | "status_update" | "assignment" | "system" | "alert";
    title: string;
    message: string;
    read: boolean;
    priority: "high" | "medium" | "low";
    createdAt: string;
    department?: string;
}

const mockNotifications: Notification[] = [
    { id: "1", type: "emergency", title: "Critical Flooding Alert", message: "Severe flooding reported in Ward 15. Immediate action required.", read: false, priority: "high", createdAt: "2024-01-16 22:00", department: "Water & Sewerage" },
    { id: "2", type: "alert", title: "Budget Threshold Reached", message: "Electricity department has utilized 80% of allocated budget.", read: false, priority: "high", createdAt: "2024-01-16 14:00", department: "Finance" },
    { id: "3", type: "status_update", title: "Monthly Report Ready", message: "December 2024 performance report is ready for review.", read: false, priority: "medium", createdAt: "2024-01-15 10:00" },
    { id: "4", type: "assignment", title: "New Contractor Onboarded", message: "Road Masters Pvt Ltd has been approved and onboarded.", read: true, priority: "medium", createdAt: "2024-01-14 16:00", department: "Procurement" },
    { id: "5", type: "system", title: "Platform Update", message: "System maintenance scheduled for Jan 20, 2024 from 2:00 AM to 4:00 AM", read: true, priority: "low", createdAt: "2024-01-13 12:00" },
];

export default function MayorNotificationsPage() {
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
            case "emergency": return <AlertCircle className="w-5 h-5 text-red-600" />;
            case "alert": return <Shield className="w-5 h-5 text-orange-600" />;
            case "status_update": return <CheckCircle2 className="w-5 h-5 text-blue-600" />;
            case "assignment": return <Info className="w-5 h-5 text-purple-600" />;
            case "system": return <Bell className="w-5 h-5 text-gray-600" />;
            default: return <Bell className="w-5 h-5" />;
        }
    };

    const getTypeColor = (type: string) => {
        switch (type) {
            case "emergency": return "bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400";
            case "alert": return "bg-orange-100 text-orange-800 dark:bg-orange-900/30 dark:text-orange-400";
            case "status_update": return "bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400";
            case "assignment": return "bg-purple-100 text-purple-800 dark:bg-purple-900/30 dark:text-purple-400";
            case "system": return "bg-gray-100 text-gray-800 dark:bg-gray-800 dark:text-gray-400";
            default: return "bg-gray-100 text-gray-800";
        }
    };

    const getPriorityColor = (priority: string) => {
        switch (priority) {
            case "high": return "bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400";
            case "medium": return "bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400";
            case "low": return "bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400";
            default: return "bg-gray-100 text-gray-800";
        }
    };

    const unreadCount = notifications.filter(n => !n.read).length;

    return (
        <DashboardLayout role="mayor" title="Notifications">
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
                        {["all", "emergency", "alert", "status_update", "assignment", "system"].map((type) => (
                            <button
                                key={type}
                                onClick={() => setFilter(type)}
                                className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${filter === type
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
                                    <div className={`w-10 h-10 rounded-lg flex items-center justify-center shrink-0 ${!notification.read ? "bg-primary-100 dark:bg-primary-900/30" : "bg-gray-100 dark:bg-gray-800"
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
                                                <Badge className={getPriorityColor(notification.priority)}>
                                                    {notification.priority.charAt(0).toUpperCase() + notification.priority.slice(1)} Priority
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
                                        {notification.department && (
                                            <p className="text-xs text-primary-600 dark:text-primary-400">
                                                Department: {notification.department}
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