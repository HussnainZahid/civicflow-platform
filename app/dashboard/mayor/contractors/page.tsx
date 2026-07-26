"use client";

import { motion } from "framer-motion";
import { Briefcase, Star, Phone, Mail, CheckCircle2, Clock, TrendingUp } from "lucide-react";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/lib/auth";

const contractors = [
    { id: "1", name: "Clean City Services", company: "Clean City Pvt Ltd", contact: "Ahmed Khan", phone: "+92 300 1111111", email: "info@cleancity.pk", assignedTasks: 8, completedTasks: 45, rating: 4.2, performance: 85, status: "active" },
    { id: "2", name: "City Sewerage Services", company: "Sewerage Solutions", contact: "Muhammad Ali", phone: "+92 300 2222222", email: "info@sewerage.pk", assignedTasks: 5, completedTasks: 32, rating: 3.8, performance: 72, status: "active" },
    { id: "3", name: "Electro Solutions", company: "Electro Works", contact: "Usman Tariq", phone: "+92 300 3333333", email: "info@electro.pk", assignedTasks: 3, completedTasks: 28, rating: 4.5, performance: 90, status: "active" },
    { id: "4", name: "WASA Bahawalpur", company: "Water & Sanitation Agency", contact: "Fatima Zahra", phone: "+92 300 4444444", email: "info@wasa.pk", assignedTasks: 6, completedTasks: 55, rating: 3.5, performance: 65, status: "active" },
    { id: "5", name: "Road Masters", company: "Road Construction Co", contact: "Bilal Ahmed", phone: "+92 300 5555555", email: "info@roadmasters.pk", assignedTasks: 4, completedTasks: 38, rating: 4.0, performance: 78, status: "active" },
];

export default function MayorContractorsPage() {
    const { user } = useAuth();

    return (
        <DashboardLayout role="mayor" title="Contractors">
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
                <div className="flex items-center justify-between">
                    <div>
                        <h1 className="text-2xl font-bold text-gray-900 dark:text-white font-[family-name:var(--font-jakarta)]">
                            Contractor Management
                        </h1>
                        <p className="text-gray-600 dark:text-gray-400 mt-1">
                            Monitor and manage all city contractors
                        </p>
                    </div>
                    <Button>
                        <Briefcase className="w-4 h-4 mr-2" />
                        Add Contractor
                    </Button>
                </div>
            </motion.div>

            {/* Summary Stats */}
            <div className="grid grid-cols-1 sm:grid-cols-4 gap-4 mb-8">
                <Card>
                    <CardContent className="p-4">
                        <div className="flex items-center gap-3">
                            <Briefcase className="w-8 h-8 text-primary-600" />
                            <div>
                                <p className="text-2xl font-bold text-gray-900 dark:text-white">{contractors.length}</p>
                                <p className="text-xs text-gray-500">Total Contractors</p>
                            </div>
                        </div>
                    </CardContent>
                </Card>
                <Card>
                    <CardContent className="p-4">
                        <div className="flex items-center gap-3">
                            <Clock className="w-8 h-8 text-yellow-600" />
                            <div>
                                <p className="text-2xl font-bold text-gray-900 dark:text-white">
                                    {contractors.reduce((sum, c) => sum + c.assignedTasks, 0)}
                                </p>
                                <p className="text-xs text-gray-500">Active Tasks</p>
                            </div>
                        </div>
                    </CardContent>
                </Card>
                <Card>
                    <CardContent className="p-4">
                        <div className="flex items-center gap-3">
                            <CheckCircle2 className="w-8 h-8 text-green-600" />
                            <div>
                                <p className="text-2xl font-bold text-gray-900 dark:text-white">
                                    {contractors.reduce((sum, c) => sum + c.completedTasks, 0)}
                                </p>
                                <p className="text-xs text-gray-500">Completed</p>
                            </div>
                        </div>
                    </CardContent>
                </Card>
                <Card>
                    <CardContent className="p-4">
                        <div className="flex items-center gap-3">
                            <TrendingUp className="w-8 h-8 text-blue-600" />
                            <div>
                                <p className="text-2xl font-bold text-gray-900 dark:text-white">
                                    {Math.round(contractors.reduce((sum, c) => sum + c.performance, 0) / contractors.length)}%
                                </p>
                                <p className="text-xs text-gray-500">Avg. Performance</p>
                            </div>
                        </div>
                    </CardContent>
                </Card>
            </div>

            {/* Contractors Grid */}
            <div className="grid lg:grid-cols-2 gap-6">
                {contractors.map((contractor, index) => (
                    <motion.div
                        key={contractor.id}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.1 }}
                    >
                        <Card className="hover:shadow-lg transition-shadow">
                            <CardHeader>
                                <div className="flex items-start justify-between">
                                    <div className="flex items-center gap-3">
                                        <div className="w-12 h-12 bg-accent-100 dark:bg-accent-900/30 rounded-xl flex items-center justify-center">
                                            <Briefcase className="w-6 h-6 text-accent-600 dark:text-accent-400" />
                                        </div>
                                        <div>
                                            <CardTitle className="text-lg">{contractor.name}</CardTitle>
                                            <p className="text-sm text-gray-500">{contractor.company}</p>
                                        </div>
                                    </div>
                                    <Badge variant="success">Active</Badge>
                                </div>
                            </CardHeader>
                            <CardContent>
                                <div className="grid grid-cols-3 gap-4 mb-4">
                                    <div className="text-center">
                                        <p className="text-2xl font-bold text-gray-900 dark:text-white">{contractor.assignedTasks}</p>
                                        <p className="text-xs text-gray-500">Active</p>
                                    </div>
                                    <div className="text-center">
                                        <p className="text-2xl font-bold text-green-600">{contractor.completedTasks}</p>
                                        <p className="text-xs text-gray-500">Completed</p>
                                    </div>
                                    <div className="text-center">
                                        <div className="flex items-center justify-center gap-1">
                                            <Star className="w-5 h-5 fill-accent-400 text-accent-400" />
                                            <span className="text-2xl font-bold text-gray-900 dark:text-white">{contractor.rating}</span>
                                        </div>
                                        <p className="text-xs text-gray-500">Rating</p>
                                    </div>
                                </div>
                                <div className="mb-4">
                                    <div className="flex justify-between text-sm mb-1">
                                        <span className="text-gray-600 dark:text-gray-400">Performance</span>
                                        <span className="font-semibold text-gray-900 dark:text-white">{contractor.performance}%</span>
                                    </div>
                                    <div className="h-2 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
                                        <motion.div
                                            initial={{ width: 0 }}
                                            animate={{ width: `${contractor.performance}%` }}
                                            transition={{ duration: 0.8, delay: index * 0.1 }}
                                            className={`h-full rounded-full ${contractor.performance >= 80 ? "bg-green-500" :
                                                    contractor.performance >= 60 ? "bg-yellow-500" : "bg-red-500"
                                                }`}
                                        />
                                    </div>
                                </div>
                                <div className="space-y-2 mb-4">
                                    <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
                                        <Phone className="w-4 h-4" />
                                        <span>{contractor.phone}</span>
                                    </div>
                                    <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
                                        <Mail className="w-4 h-4" />
                                        <span>{contractor.email}</span>
                                    </div>
                                </div>
                                <div className="flex gap-2">
                                    <Button variant="outline" size="sm" className="flex-1">View Profile</Button>
                                    <Button size="sm" className="flex-1">Assign Task</Button>
                                </div>
                            </CardContent>
                        </Card>
                    </motion.div>
                ))}
            </div>
        </DashboardLayout>
    );
}