"use client";

import { motion } from "framer-motion";
import { Building2, Users, FileText, CheckCircle2, TrendingUp } from "lucide-react";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/lib/auth";

const departments = [
    { id: "1", name: "Sanitation Department", head: "Ahmed Khan", staff: 45, issues: 285, resolved: 230, performance: 81, status: "active" },
    { id: "2", name: "Roads & Infrastructure", head: "Muhammad Ali", staff: 38, issues: 198, resolved: 145, performance: 73, status: "active" },
    { id: "3", name: "Water & Sewerage", head: "Fatima Zahra", staff: 52, issues: 175, resolved: 135, performance: 77, status: "active" },
    { id: "4", name: "Electricity & Lighting", head: "Usman Tariq", staff: 28, issues: 134, resolved: 118, performance: 88, status: "active" },
    { id: "5", name: "Parks & Recreation", head: "Sara Malik", staff: 22, issues: 89, resolved: 65, performance: 73, status: "active" },
    { id: "6", name: "Traffic Management", head: "Bilal Ahmed", staff: 35, issues: 112, resolved: 85, performance: 76, status: "active" },
];

export default function MayorDepartmentsPage() {
    const { user } = useAuth();

    return (
        <DashboardLayout role="mayor" title="Departments">
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
                <h1 className="text-2xl font-bold text-gray-900 dark:text-white font-[family-name:var(--font-jakarta)]">
                    Department Management
                </h1>
                <p className="text-gray-600 dark:text-gray-400 mt-1">
                    Overview of all city departments and their performance
                </p>
            </motion.div>

            {/* Summary Stats */}
            <div className="grid grid-cols-1 sm:grid-cols-4 gap-4 mb-8">
                <Card>
                    <CardContent className="p-4">
                        <div className="flex items-center gap-3">
                            <Building2 className="w-8 h-8 text-primary-600" />
                            <div>
                                <p className="text-2xl font-bold text-gray-900 dark:text-white">{departments.length}</p>
                                <p className="text-xs text-gray-500">Total Departments</p>
                            </div>
                        </div>
                    </CardContent>
                </Card>
                <Card>
                    <CardContent className="p-4">
                        <div className="flex items-center gap-3">
                            <Users className="w-8 h-8 text-secondary-600" />
                            <div>
                                <p className="text-2xl font-bold text-gray-900 dark:text-white">
                                    {departments.reduce((sum, d) => sum + d.staff, 0)}
                                </p>
                                <p className="text-xs text-gray-500">Total Staff</p>
                            </div>
                        </div>
                    </CardContent>
                </Card>
                <Card>
                    <CardContent className="p-4">
                        <div className="flex items-center gap-3">
                            <FileText className="w-8 h-8 text-accent-600" />
                            <div>
                                <p className="text-2xl font-bold text-gray-900 dark:text-white">
                                    {departments.reduce((sum, d) => sum + d.issues, 0)}
                                </p>
                                <p className="text-xs text-gray-500">Total Issues</p>
                            </div>
                        </div>
                    </CardContent>
                </Card>
                <Card>
                    <CardContent className="p-4">
                        <div className="flex items-center gap-3">
                            <TrendingUp className="w-8 h-8 text-green-600" />
                            <div>
                                <p className="text-2xl font-bold text-gray-900 dark:text-white">
                                    {Math.round(departments.reduce((sum, d) => sum + d.performance, 0) / departments.length)}%
                                </p>
                                <p className="text-xs text-gray-500">Avg. Performance</p>
                            </div>
                        </div>
                    </CardContent>
                </Card>
            </div>

            {/* Departments Grid */}
            <div className="grid lg:grid-cols-2 gap-6">
                {departments.map((dept, index) => (
                    <motion.div
                        key={dept.id}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.1 }}
                    >
                        <Card className="hover:shadow-lg transition-shadow">
                            <CardHeader>
                                <div className="flex items-start justify-between">
                                    <div className="flex items-center gap-3">
                                        <div className="w-12 h-12 bg-primary-100 dark:bg-primary-900/30 rounded-xl flex items-center justify-center">
                                            <Building2 className="w-6 h-6 text-primary-600 dark:text-primary-400" />
                                        </div>
                                        <div>
                                            <CardTitle className="text-lg">{dept.name}</CardTitle>
                                            <p className="text-sm text-gray-500">Head: {dept.head}</p>
                                        </div>
                                    </div>
                                    <Badge variant="success">Active</Badge>
                                </div>
                            </CardHeader>
                            <CardContent>
                                <div className="grid grid-cols-3 gap-4 mb-4">
                                    <div className="text-center">
                                        <p className="text-2xl font-bold text-gray-900 dark:text-white">{dept.staff}</p>
                                        <p className="text-xs text-gray-500">Staff</p>
                                    </div>
                                    <div className="text-center">
                                        <p className="text-2xl font-bold text-gray-900 dark:text-white">{dept.issues}</p>
                                        <p className="text-xs text-gray-500">Issues</p>
                                    </div>
                                    <div className="text-center">
                                        <p className="text-2xl font-bold text-green-600">{dept.resolved}</p>
                                        <p className="text-xs text-gray-500">Resolved</p>
                                    </div>
                                </div>
                                <div>
                                    <div className="flex justify-between text-sm mb-1">
                                        <span className="text-gray-600 dark:text-gray-400">Performance</span>
                                        <span className="font-semibold text-gray-900 dark:text-white">{dept.performance}%</span>
                                    </div>
                                    <div className="h-2 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
                                        <motion.div
                                            initial={{ width: 0 }}
                                            animate={{ width: `${dept.performance}%` }}
                                            transition={{ duration: 0.8, delay: index * 0.1 }}
                                            className={`h-full rounded-full ${dept.performance >= 80 ? "bg-green-500" :
                                                    dept.performance >= 60 ? "bg-yellow-500" : "bg-red-500"
                                                }`}
                                        />
                                    </div>
                                </div>
                                <div className="mt-4 flex gap-2">
                                    <Button variant="outline" size="sm" className="flex-1">View Details</Button>
                                    <Button size="sm" className="flex-1">Contact Head</Button>
                                </div>
                            </CardContent>
                        </Card>
                    </motion.div>
                ))}
            </div>
        </DashboardLayout>
    );
}