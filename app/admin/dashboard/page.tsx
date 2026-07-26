"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import {
    Users,
    FileText,
    CheckCircle2,
    MapPin,
    TrendingUp,
    AlertTriangle,
    MoreHorizontal,
    Search,
    Filter
} from "lucide-react";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { StatCard } from "@/components/ui/StatCard";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/lib/auth";
import { roleLabels, roleColors } from "@/lib/store";

// Mock data for admin dashboard
const mockRecentUsers = [
    { id: "U001", name: "Ahmed Khan", email: "ahmed@example.com", role: "citizen", city: "Bahawalpur", joined: "2024-01-15" },
    { id: "U002", name: "Fatima Zahra", email: "fatima@example.com", role: "union_council_officer", city: "Bahawalpur", joined: "2024-01-14" },
    { id: "U003", name: "Clean City Services", email: "info@cleancity.pk", role: "contractor", city: "Bahawalpur", joined: "2024-01-10" },
    { id: "U004", name: "Usman Tariq", email: "usman@example.com", role: "street_representative", city: "Bahawalpur", joined: "2024-01-08" },
];

const mockRecentIssues = [
    { id: "ISS001", trackingId: "CF-2024-001", category: "Garbage Collection", status: "in_progress", city: "Bahawalpur", date: "2024-01-15" },
    { id: "ISS002", trackingId: "CF-2024-002", category: "Broken Roads", status: "pending", city: "Bahawalpur", date: "2024-01-16" },
    { id: "ISS003", trackingId: "CF-2024-003", category: "Water Supply", status: "resolved", city: "Bahawalpur", date: "2024-01-14" },
];

const categoryData = [
    { name: "Garbage", value: 35, color: "bg-green-500" },
    { name: "Roads", value: 25, color: "bg-blue-500" },
    { name: "Water", value: 20, color: "bg-cyan-500" },
    { name: "Sewerage", value: 15, color: "bg-amber-500" },
    { name: "Other", value: 5, color: "bg-gray-500" },
];

export default function AdminDashboardPage() {
    const { user } = useAuth();
    const [searchTerm, setSearchTerm] = useState("");

    // Redirect if not admin (optional safety check)
    useEffect(() => {
        if (user && user.role !== "admin") {
            // In a real app, you might redirect to an unauthorized page
            // window.location.href = "/";
        }
    }, [user]);

    if (!user || user.role !== "admin") {
        return (
            <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-gray-950">
                <div className="text-center">
                    <AlertTriangle className="w-16 h-16 text-red-500 mx-auto mb-4" />
                    <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Access Denied</h2>
                    <p className="text-gray-600 dark:text-gray-400 mt-2">You do not have permission to view this page.</p>
                </div>
            </div>
        );
    }

    const getStatusColor = (status: string) => {
        switch (status) {
            case "resolved": return "bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400";
            case "in_progress": return "bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400";
            case "pending": return "bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400";
            default: return "bg-gray-100 text-gray-800";
        }
    };

    return (
        <DashboardLayout role="admin" title="Admin Dashboard">
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
                <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                    <div>
                        <h1 className="text-2xl font-bold text-gray-900 dark:text-white font-[family-name:var(--font-jakarta)]">
                            Platform Overview
                        </h1>
                        <p className="text-gray-600 dark:text-gray-400 mt-1">
                            Welcome back, {user.name}. Here's what's happening across all cities.
                        </p>
                    </div>
                    <div className="flex gap-2">
                        <Button variant="outline" size="sm">
                            <Filter className="w-4 h-4 mr-2" />
                            Filter
                        </Button>
                        <Button size="sm">
                            <FileText className="w-4 h-4 mr-2" />
                            Export Report
                        </Button>
                    </div>
                </div>
            </motion.div>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
                <StatCard
                    title="Total Users"
                    value="1,248"
                    icon={Users}
                    color="primary"
                    trend={{ value: 12, isPositive: true }}
                    delay={0}
                />
                <StatCard
                    title="Total Issues"
                    value="3,456"
                    icon={FileText}
                    color="secondary"
                    trend={{ value: 8, isPositive: true }}
                    delay={0.1}
                />
                <StatCard
                    title="Resolved Issues"
                    value="2,890"
                    icon={CheckCircle2}
                    color="success"
                    trend={{ value: 5, isPositive: true }}
                    delay={0.2}
                />
                <StatCard
                    title="Active Cities"
                    value="1"
                    icon={MapPin}
                    color="accent"
                    delay={0.3}
                />
            </div>

            <div className="grid lg:grid-cols-3 gap-6 mb-8">
                {/* Issues by Category Chart */}
                <Card className="lg:col-span-1">
                    <CardHeader>
                        <CardTitle className="text-base flex items-center gap-2">
                            <TrendingUp className="w-4 h-4" />
                            Issues by Category
                        </CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="space-y-4">
                            {categoryData.map((cat, i) => (
                                <div key={i}>
                                    <div className="flex justify-between text-sm mb-1">
                                        <span className="text-gray-600 dark:text-gray-400">{cat.name}</span>
                                        <span className="font-medium text-gray-900 dark:text-white">{cat.value}%</span>
                                    </div>
                                    <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                                        <motion.div
                                            initial={{ width: 0 }}
                                            animate={{ width: `${cat.value}%` }}
                                            transition={{ duration: 0.8, delay: i * 0.1 }}
                                            className={`h-2 rounded-full ${cat.color}`}
                                        />
                                    </div>
                                </div>
                            ))}
                        </div>
                    </CardContent>
                </Card>

                {/* Recent Issues Table */}
                <Card className="lg:col-span-2">
                    <CardHeader>
                        <div className="flex items-center justify-between">
                            <CardTitle className="text-base">Recent Issues</CardTitle>
                            <Button variant="ghost" size="sm">View All</Button>
                        </div>
                    </CardHeader>
                    <CardContent>
                        <div className="overflow-x-auto">
                            <table className="w-full">
                                <thead>
                                    <tr className="border-b border-gray-200 dark:border-gray-700">
                                        <th className="text-left py-3 px-4 text-xs font-semibold text-gray-500 uppercase">Tracking ID</th>
                                        <th className="text-left py-3 px-4 text-xs font-semibold text-gray-500 uppercase">Category</th>
                                        <th className="text-left py-3 px-4 text-xs font-semibold text-gray-500 uppercase">Status</th>
                                        <th className="text-left py-3 px-4 text-xs font-semibold text-gray-500 uppercase">City</th>
                                        <th className="text-left py-3 px-4 text-xs font-semibold text-gray-500 uppercase">Date</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {mockRecentIssues.map((issue) => (
                                        <tr key={issue.id} className="border-b border-gray-100 dark:border-gray-800 hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors">
                                            <td className="py-3 px-4 text-sm font-medium text-gray-900 dark:text-white">{issue.trackingId}</td>
                                            <td className="py-3 px-4 text-sm text-gray-600 dark:text-gray-400">{issue.category}</td>
                                            <td className="py-3 px-4">
                                                <Badge className={getStatusColor(issue.status)}>
                                                    {issue.status.replace("_", " ")}
                                                </Badge>
                                            </td>
                                            <td className="py-3 px-4 text-sm text-gray-600 dark:text-gray-400">{issue.city}</td>
                                            <td className="py-3 px-4 text-sm text-gray-600 dark:text-gray-400">{issue.date}</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </CardContent>
                </Card>
            </div>

            {/* Recent Users Table */}
            <Card>
                <CardHeader>
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                        <CardTitle className="text-base">Recently Registered Users</CardTitle>
                        <div className="relative w-full sm:w-64">
                            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                            <input
                                type="text"
                                placeholder="Search users..."
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                className="w-full pl-10 pr-4 py-2 bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg text-sm text-gray-900 dark:text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary-500"
                            />
                        </div>
                    </div>
                </CardHeader>
                <CardContent>
                    <div className="overflow-x-auto">
                        <table className="w-full">
                            <thead>
                                <tr className="border-b border-gray-200 dark:border-gray-700">
                                    <th className="text-left py-3 px-4 text-xs font-semibold text-gray-500 uppercase">User</th>
                                    <th className="text-left py-3 px-4 text-xs font-semibold text-gray-500 uppercase">Role</th>
                                    <th className="text-left py-3 px-4 text-xs font-semibold text-gray-500 uppercase">City</th>
                                    <th className="text-left py-3 px-4 text-xs font-semibold text-gray-500 uppercase">Joined</th>
                                    <th className="text-right py-3 px-4 text-xs font-semibold text-gray-500 uppercase">Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                {mockRecentUsers
                                    .filter(u => u.name.toLowerCase().includes(searchTerm.toLowerCase()) || u.email.toLowerCase().includes(searchTerm.toLowerCase()))
                                    .map((userItem) => (
                                        <tr key={userItem.id} className="border-b border-gray-100 dark:border-gray-800 hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors">
                                            <td className="py-3 px-4">
                                                <div>
                                                    <div className="font-medium text-gray-900 dark:text-white">{userItem.name}</div>
                                                    <div className="text-xs text-gray-500">{userItem.email}</div>
                                                </div>
                                            </td>
                                            <td className="py-3 px-4">
                                                <Badge className={roleColors[userItem.role as keyof typeof roleColors]}>
                                                    {roleLabels[userItem.role as keyof typeof roleLabels]}
                                                </Badge>
                                            </td>
                                            <td className="py-3 px-4 text-sm text-gray-600 dark:text-gray-400">{userItem.city}</td>
                                            <td className="py-3 px-4 text-sm text-gray-600 dark:text-gray-400">{userItem.joined}</td>
                                            <td className="py-3 px-4 text-right">
                                                <Button variant="ghost" size="icon" className="h-8 w-8">
                                                    <MoreHorizontal className="w-4 h-4" />
                                                </Button>
                                            </td>
                                        </tr>
                                    ))}
                            </tbody>
                        </table>
                    </div>
                </CardContent>
            </Card>
        </DashboardLayout>
    );
}