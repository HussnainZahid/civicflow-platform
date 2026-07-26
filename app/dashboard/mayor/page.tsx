"use client";

import { motion } from "framer-motion";
import {
    BarChart3,
    CheckCircle2,
    Clock,
    TrendingUp,
    Users,
    Briefcase,
    Building2,
    AlertTriangle,
    DollarSign,
    MapPin
} from "lucide-react";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { StatCard } from "@/components/ui/StatCard";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useAuth } from "@/lib/auth";

export default function MayorDashboard() {
    const { user } = useAuth();

    return (
        <DashboardLayout role="mayor" title="Mayor Dashboard">
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
                <h1 className="text-2xl font-bold text-gray-900 dark:text-white font-[family-name:var(--font-jakarta)]">
                    Mayor Dashboard
                </h1>
                <p className="text-gray-600 dark:text-gray-400 mt-1">
                    City-wide overview and administration
                </p>
            </motion.div>

            {/* Stats */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
                <StatCard
                    title="Total Reports"
                    value="1,247"
                    icon={BarChart3}
                    color="primary"
                    trend={{ value: 12, isPositive: true }}
                    delay={0}
                />
                <StatCard
                    title="Resolved Issues"
                    value="892"
                    icon={CheckCircle2}
                    color="success"
                    trend={{ value: 8, isPositive: true }}
                    delay={0.1}
                />
                <StatCard
                    title="Pending Issues"
                    value="355"
                    icon={Clock}
                    color="warning"
                    trend={{ value: 5, isPositive: false }}
                    delay={0.2}
                />
                <StatCard
                    title="Avg. Resolution"
                    value="3.2 days"
                    icon={TrendingUp}
                    color="secondary"
                    delay={0.3}
                />
            </div>

            <div className="grid lg:grid-cols-2 gap-6 mb-6">
                {/* Department Performance */}
                <Card>
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                            <Building2 className="w-5 h-5" />
                            Department Performance
                        </CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="space-y-4">
                            {[
                                { name: "Sanitation", value: 82, color: "bg-primary-500" },
                                { name: "Roads", value: 68, color: "bg-secondary-500" },
                                { name: "Water", value: 75, color: "bg-accent-500" },
                                { name: "Electricity", value: 88, color: "bg-green-500" },
                                { name: "Parks", value: 71, color: "bg-purple-500" },
                            ].map((dept, i) => (
                                <div key={i}>
                                    <div className="flex justify-between text-sm mb-1">
                                        <span className="text-gray-700 dark:text-gray-300 font-medium">{dept.name}</span>
                                        <span className="text-gray-900 dark:text-white font-semibold">{dept.value}%</span>
                                    </div>
                                    <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-3">
                                        <motion.div
                                            initial={{ width: 0 }}
                                            animate={{ width: `${dept.value}%` }}
                                            transition={{ duration: 0.8, delay: i * 0.1 }}
                                            className={`h-3 rounded-full ${dept.color}`}
                                        />
                                    </div>
                                </div>
                            ))}
                        </div>
                    </CardContent>
                </Card>

                {/* Budget Overview */}
                <Card>
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                            <DollarSign className="w-5 h-5" />
                            Budget Overview
                        </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        {[
                            { label: "Allocated", value: "PKR 250M", percentage: 100, color: "bg-primary-500" },
                            { label: "Spent", value: "PKR 180M", percentage: 72, color: "bg-accent-500" },
                            { label: "Remaining", value: "PKR 70M", percentage: 28, color: "bg-secondary-500" },
                        ].map((item, i) => (
                            <div key={i}>
                                <div className="flex justify-between text-sm mb-1">
                                    <span className="text-gray-600 dark:text-gray-400">{item.label}</span>
                                    <span className="font-medium text-gray-900 dark:text-white">{item.value}</span>
                                </div>
                                <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                                    <motion.div
                                        initial={{ width: 0 }}
                                        animate={{ width: `${item.percentage}%` }}
                                        transition={{ duration: 0.8, delay: i * 0.2 }}
                                        className={`h-2 rounded-full ${item.color}`}
                                    />
                                </div>
                            </div>
                        ))}
                    </CardContent>
                </Card>
            </div>

            {/* Active Projects & Alerts */}
            <div className="grid lg:grid-cols-2 gap-6">
                <Card>
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                            <Briefcase className="w-5 h-5" />
                            Active Projects
                        </CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="space-y-3">
                            {[
                                { name: "Road Repair - Circular Road", progress: 75, status: "On Track" },
                                { name: "Park Renovation - Model Town", progress: 45, status: "Delayed" },
                                { name: "Street Lights - University Area", progress: 90, status: "On Track" },
                            ].map((project, i) => (
                                <div key={i} className="p-3 bg-gray-50 dark:bg-gray-800/50 rounded-lg">
                                    <div className="flex justify-between mb-2">
                                        <span className="text-sm font-medium text-gray-900 dark:text-white">{project.name}</span>
                                        <Badge variant={project.status === "On Track" ? "success" : "warning"}>
                                            {project.status}
                                        </Badge>
                                    </div>
                                    <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                                        <div
                                            className="bg-primary-500 h-2 rounded-full"
                                            style={{ width: `${project.progress}%` }}
                                        />
                                    </div>
                                    <span className="text-xs text-gray-500 mt-1 block">{project.progress}% complete</span>
                                </div>
                            ))}
                        </div>
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                            <AlertTriangle className="w-5 h-5 text-red-500" />
                            Critical Alerts
                        </CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="space-y-3">
                            {[
                                { message: "Flooding reported in Ward 15", severity: "high", time: "2 hours ago" },
                                { message: "Water supply issue - People's Colony", severity: "medium", time: "4 hours ago" },
                                { message: "Traffic signal malfunction - Main Chowk", severity: "low", time: "6 hours ago" },
                            ].map((alert, i) => (
                                <div key={i} className="flex items-start gap-3 p-3 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg">
                                    <AlertTriangle className="w-5 h-5 text-red-600 dark:text-red-400 shrink-0 mt-0.5" />
                                    <div className="flex-1">
                                        <p className="text-sm font-medium text-red-800 dark:text-red-300">{alert.message}</p>
                                        <p className="text-xs text-red-600 dark:text-red-400 mt-0.5">{alert.time}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </CardContent>
                </Card>
            </div>
        </DashboardLayout>
    );
}