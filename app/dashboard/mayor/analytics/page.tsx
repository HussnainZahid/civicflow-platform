"use client";

import { motion } from "framer-motion";
import { BarChart3, TrendingUp, Users, FileText, CheckCircle2, Clock } from "lucide-react";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useAuth } from "@/lib/auth";

const monthlyData = [
    { month: "Jul", reports: 89, resolved: 65 },
    { month: "Aug", reports: 112, resolved: 85 },
    { month: "Sep", reports: 98, resolved: 78 },
    { month: "Oct", reports: 145, resolved: 110 },
    { month: "Nov", reports: 167, resolved: 135 },
    { month: "Dec", reports: 198, resolved: 165 },
    { month: "Jan", reports: 215, resolved: 180 },
];

const categoryData = [
    { category: "Garbage Collection", count: 285, percentage: 23 },
    { category: "Broken Roads", count: 198, percentage: 16 },
    { category: "Sewerage", count: 175, percentage: 14 },
    { category: "Water Supply", count: 156, percentage: 13 },
    { category: "Street Lights", count: 134, percentage: 11 },
    { category: "Others", count: 299, percentage: 23 },
];

const wardData = [
    { ward: "Ward 1-3", reports: 45, resolved: 32 },
    { ward: "Ward 4-5", reports: 38, resolved: 28 },
    { ward: "Ward 6-8", reports: 62, resolved: 41 },
    { ward: "Ward 9-11", reports: 51, resolved: 35 },
    { ward: "Ward 12-14", reports: 55, resolved: 42 },
    { ward: "Ward 15-17", reports: 70, resolved: 48 },
    { ward: "Ward 18-20", reports: 42, resolved: 30 },
];

export default function MayorAnalyticsPage() {
    const { user } = useAuth();

    const maxReports = Math.max(...monthlyData.map(d => d.reports));
    const maxWardReports = Math.max(...wardData.map(d => d.reports));

    return (
        <DashboardLayout role="mayor" title="Analytics">
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
                <h1 className="text-2xl font-bold text-gray-900 dark:text-white font-[family-name:var(--font-jakarta)]">
                    Analytics Dashboard
                </h1>
                <p className="text-gray-600 dark:text-gray-400 mt-1">
                    Comprehensive insights into city governance performance
                </p>
            </motion.div>

            {/* Key Metrics */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
                <Card>
                    <CardContent className="p-4">
                        <div className="flex items-center gap-3">
                            <FileText className="w-8 h-8 text-primary-600" />
                            <div>
                                <p className="text-2xl font-bold text-gray-900 dark:text-white">1,247</p>
                                <p className="text-xs text-gray-500">Total Reports</p>
                            </div>
                        </div>
                    </CardContent>
                </Card>
                <Card>
                    <CardContent className="p-4">
                        <div className="flex items-center gap-3">
                            <CheckCircle2 className="w-8 h-8 text-green-600" />
                            <div>
                                <p className="text-2xl font-bold text-gray-900 dark:text-white">892</p>
                                <p className="text-xs text-gray-500">Resolved</p>
                            </div>
                        </div>
                    </CardContent>
                </Card>
                <Card>
                    <CardContent className="p-4">
                        <div className="flex items-center gap-3">
                            <Clock className="w-8 h-8 text-yellow-600" />
                            <div>
                                <p className="text-2xl font-bold text-gray-900 dark:text-white">3.2 days</p>
                                <p className="text-xs text-gray-500">Avg. Resolution</p>
                            </div>
                        </div>
                    </CardContent>
                </Card>
                <Card>
                    <CardContent className="p-4">
                        <div className="flex items-center gap-3">
                            <TrendingUp className="w-8 h-8 text-blue-600" />
                            <div>
                                <p className="text-2xl font-bold text-gray-900 dark:text-white">72%</p>
                                <p className="text-xs text-gray-500">Resolution Rate</p>
                            </div>
                        </div>
                    </CardContent>
                </Card>
            </div>

            <div className="grid lg:grid-cols-2 gap-6 mb-6">
                {/* Monthly Reports Chart */}
                <Card>
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                            <BarChart3 className="w-5 h-5" />
                            Monthly Reports Trend
                        </CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="space-y-4">
                            {monthlyData.map((data, index) => (
                                <div key={data.month}>
                                    <div className="flex justify-between text-sm mb-1">
                                        <span className="font-medium text-gray-700 dark:text-gray-300">{data.month}</span>
                                        <div className="flex gap-3">
                                            <span className="text-primary-600">{data.reports} reports</span>
                                            <span className="text-green-600">{data.resolved} resolved</span>
                                        </div>
                                    </div>
                                    <div className="relative h-8 bg-gray-100 dark:bg-gray-800 rounded-lg overflow-hidden">
                                        <motion.div
                                            initial={{ width: 0 }}
                                            animate={{ width: `${(data.reports / maxReports) * 100}%` }}
                                            transition={{ duration: 0.8, delay: index * 0.1 }}
                                            className="absolute inset-y-0 left-0 bg-primary-500 rounded-lg"
                                        />
                                        <motion.div
                                            initial={{ width: 0 }}
                                            animate={{ width: `${(data.resolved / maxReports) * 100}%` }}
                                            transition={{ duration: 0.8, delay: index * 0.1 + 0.2 }}
                                            className="absolute inset-y-0 left-0 bg-green-500 rounded-lg opacity-60"
                                        />
                                    </div>
                                </div>
                            ))}
                        </div>
                    </CardContent>
                </Card>

                {/* Reports by Category */}
                <Card>
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                            <BarChart3 className="w-5 h-5" />
                            Reports by Category
                        </CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="space-y-4">
                            {categoryData.map((data, index) => (
                                <div key={data.category}>
                                    <div className="flex justify-between text-sm mb-1">
                                        <span className="font-medium text-gray-700 dark:text-gray-300">{data.category}</span>
                                        <span className="text-gray-900 dark:text-white">{data.count} ({data.percentage}%)</span>
                                    </div>
                                    <div className="h-3 bg-gray-100 dark:bg-gray-800 rounded-full overflow-hidden">
                                        <motion.div
                                            initial={{ width: 0 }}
                                            animate={{ width: `${data.percentage}%` }}
                                            transition={{ duration: 0.8, delay: index * 0.1 }}
                                            className="h-full bg-gradient-to-r from-primary-500 to-primary-400 rounded-full"
                                        />
                                    </div>
                                </div>
                            ))}
                        </div>
                    </CardContent>
                </Card>
            </div>

            {/* Ward Performance */}
            <Card>
                <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                        <Users className="w-5 h-5" />
                        Ward Performance Comparison
                    </CardTitle>
                </CardHeader>
                <CardContent>
                    <div className="space-y-4">
                        {wardData.map((data, index) => {
                            const resolutionRate = (data.resolved / data.reports) * 100;
                            return (
                                <div key={data.ward} className="grid grid-cols-12 gap-4 items-center">
                                    <div className="col-span-2">
                                        <span className="text-sm font-medium text-gray-700 dark:text-gray-300">{data.ward}</span>
                                    </div>
                                    <div className="col-span-6">
                                        <div className="relative h-6 bg-gray-100 dark:bg-gray-800 rounded-lg overflow-hidden">
                                            <motion.div
                                                initial={{ width: 0 }}
                                                animate={{ width: `${(data.reports / maxWardReports) * 100}%` }}
                                                transition={{ duration: 0.8, delay: index * 0.1 }}
                                                className="absolute inset-y-0 left-0 bg-secondary-500 rounded-lg"
                                            />
                                        </div>
                                    </div>
                                    <div className="col-span-2 text-sm text-gray-600 dark:text-gray-400">
                                        {data.reports} / {data.resolved}
                                    </div>
                                    <div className="col-span-2 text-right">
                                        <span className={`text-sm font-semibold ${resolutionRate >= 70 ? "text-green-600" :
                                                resolutionRate >= 50 ? "text-yellow-600" : "text-red-600"
                                            }`}>
                                            {resolutionRate.toFixed(0)}%
                                        </span>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </CardContent>
            </Card>
        </DashboardLayout>
    );
}