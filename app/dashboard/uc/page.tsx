"use client";

import { motion } from "framer-motion";
import {
    Building2,
    FileText,
    MapPin,
    Users,
    TrendingUp,
    Briefcase,
    CheckCircle2,
    Clock,
    AlertCircle
} from "lucide-react";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { StatCard } from "@/components/ui/StatCard";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/lib/auth";

interface Street {
    id: string;
    name: string;
    totalIssues: number;
    resolvedIssues: number;
    representative: string;
}

const mockStreets: Street[] = [
    { id: "1", name: "Circular Road", totalIssues: 8, resolvedIssues: 5, representative: "Ahmed Khan" },
    { id: "2", name: "Farid Gate Road", totalIssues: 12, resolvedIssues: 7, representative: "Sara Malik" },
    { id: "3", name: "University Road", totalIssues: 5, resolvedIssues: 3, representative: "Usman Tariq" },
];

export default function UnionCouncilDashboard() {
    const { user } = useAuth();

    return (
        <DashboardLayout role="union_council_officer" title="Union Council Dashboard">
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
                <h1 className="text-2xl font-bold text-gray-900 dark:text-white font-[family-name:var(--font-jakarta)]">
                    Union Council Dashboard
                </h1>
                <p className="text-gray-600 dark:text-gray-400 mt-1">
                    UC-5 Model Town • Ward 12-14
                </p>
            </motion.div>

            {/* Stats */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
                <StatCard
                    title="Total Streets"
                    value="16"
                    icon={MapPin}
                    color="primary"
                    delay={0}
                />
                <StatCard
                    title="Total Reports"
                    value="55"
                    icon={FileText}
                    color="secondary"
                    delay={0.1}
                />
                <StatCard
                    title="Resolved"
                    value="42"
                    icon={CheckCircle2}
                    color="success"
                    delay={0.2}
                />
                <StatCard
                    title="Resolution Rate"
                    value="76%"
                    icon={TrendingUp}
                    color="accent"
                    delay={0.3}
                />
            </div>

            <div className="grid lg:grid-cols-3 gap-6">
                {/* Streets Overview */}
                <div className="lg:col-span-2">
                    <Card>
                        <CardHeader>
                            <div className="flex items-center justify-between">
                                <CardTitle className="flex items-center gap-2">
                                    <Building2 className="w-5 h-5" />
                                    Streets Overview
                                </CardTitle>
                                <Button variant="outline" size="sm">View All</Button>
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
                                        <div className="flex items-start justify-between mb-3">
                                            <div>
                                                <h4 className="font-semibold text-gray-900 dark:text-white mb-1">
                                                    {street.name}
                                                </h4>
                                                <p className="text-sm text-gray-600 dark:text-gray-400">
                                                    Rep: {street.representative}
                                                </p>
                                            </div>
                                            <div className="text-right">
                                                <div className="text-2xl font-bold text-primary-600">
                                                    {Math.round((street.resolvedIssues / street.totalIssues) * 100)}%
                                                </div>
                                                <p className="text-xs text-gray-500">Resolved</p>
                                            </div>
                                        </div>
                                        <div className="flex items-center gap-4 text-sm text-gray-600 dark:text-gray-400">
                                            <div className="flex items-center gap-1">
                                                <FileText className="w-4 h-4" />
                                                <span>{street.totalIssues} total issues</span>
                                            </div>
                                            <div className="flex items-center gap-1">
                                                <CheckCircle2 className="w-4 h-4 text-green-600" />
                                                <span>{street.resolvedIssues} resolved</span>
                                            </div>
                                        </div>
                                        <div className="mt-3 w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                                            <div
                                                className="bg-primary-500 h-2 rounded-full"
                                                style={{ width: `${(street.resolvedIssues / street.totalIssues) * 100}%` }}
                                            />
                                        </div>
                                    </motion.div>
                                ))}
                            </div>
                        </CardContent>
                    </Card>
                </div>

                {/* Sidebar */}
                <div className="space-y-6">
                    {/* Quick Actions */}
                    <Card>
                        <CardHeader>
                            <CardTitle className="text-base flex items-center gap-2">
                                <Briefcase className="w-5 h-5" />
                                Quick Actions
                            </CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-2">
                            <Button className="w-full" variant="outline">
                                <Briefcase className="w-4 h-4 mr-2" />
                                Assign Contractor
                            </Button>
                            <Button className="w-full" variant="outline">
                                <Users className="w-4 h-4 mr-2" />
                                View Representatives
                            </Button>
                            <Button className="w-full" variant="outline">
                                <TrendingUp className="w-4 h-4 mr-2" />
                                Generate Report
                            </Button>
                        </CardContent>
                    </Card>

                    {/* Pending Assignments */}
                    <Card>
                        <CardHeader>
                            <CardTitle className="text-base flex items-center gap-2">
                                <Clock className="w-5 h-5" />
                                Pending Assignments
                            </CardTitle>
                        </CardHeader>
                        <CardContent>
                            <div className="space-y-3">
                                {[
                                    { issue: "Garbage Collection", street: "Circular Road", priority: "high" },
                                    { issue: "Street Lights", street: "Model Town Block B", priority: "medium" },
                                    { issue: "Road Repair", street: "University Road", priority: "low" },
                                ].map((item, i) => (
                                    <div key={i} className="p-3 bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-800 rounded-lg">
                                        <div className="flex items-center justify-between mb-1">
                                            <span className="text-sm font-medium text-gray-900 dark:text-white">{item.issue}</span>
                                            <Badge variant={item.priority === "high" ? "danger" : item.priority === "medium" ? "warning" : "secondary"}>
                                                {item.priority}
                                            </Badge>
                                        </div>
                                        <p className="text-xs text-gray-600 dark:text-gray-400">{item.street}</p>
                                    </div>
                                ))}
                            </div>
                        </CardContent>
                    </Card>

                    {/* Performance Metrics */}
                    <Card>
                        <CardHeader>
                            <CardTitle className="text-base">Performance</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-3">
                            <div className="flex justify-between items-center">
                                <span className="text-sm text-gray-600 dark:text-gray-400">Response Time</span>
                                <span className="font-semibold text-gray-900 dark:text-white">2.1 days</span>
                            </div>
                            <div className="flex justify-between items-center">
                                <span className="text-sm text-gray-600 dark:text-gray-400">Citizen Rating</span>
                                <span className="font-semibold text-primary-600">4.2/5</span>
                            </div>
                            <div className="flex justify-between items-center">
                                <span className="text-sm text-gray-600 dark:text-gray-400">Active Contractors</span>
                                <span className="font-semibold text-gray-900 dark:text-white">5</span>
                            </div>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </DashboardLayout>
    );
}