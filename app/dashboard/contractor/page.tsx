"use client";

import { motion } from "framer-motion";
import {
    Briefcase,
    Clock,
    CheckCircle2,
    Upload,
    Calendar,
    Star,
    TrendingUp,
    MapPin,
    Phone,
    Mail
} from "lucide-react";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { StatCard } from "@/components/ui/StatCard";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/lib/auth";

interface Task {
    id: string;
    trackingId: string;
    category: string;
    address: string;
    status: string;
    deadline: string;
    priority: string;
}

const mockTasks: Task[] = [
    {
        id: "1",
        trackingId: "CF-2024-001",
        category: "Garbage Collection",
        address: "Circular Road, Bahawalpur",
        status: "in_progress",
        deadline: "2024-01-20",
        priority: "high"
    },
    {
        id: "2",
        trackingId: "CF-2024-003",
        category: "Road Repair",
        address: "Model Town Block A",
        status: "pending",
        deadline: "2024-01-25",
        priority: "medium"
    }
];

export default function ContractorDashboard() {
    const { user } = useAuth();

    const getPriorityColor = (priority: string) => {
        switch (priority) {
            case "high": return "bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400";
            case "medium": return "bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400";
            case "low": return "bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400";
            default: return "bg-gray-100 text-gray-800";
        }
    };

    return (
        <DashboardLayout role="contractor" title="Contractor Dashboard">
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
                <h1 className="text-2xl font-bold text-gray-900 dark:text-white font-[family-name:var(--font-jakarta)]">
                    Contractor Dashboard
                </h1>
                <p className="text-gray-600 dark:text-gray-400 mt-1">
                    Manage assigned tasks and projects
                </p>
            </motion.div>

            {/* Stats */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
                <StatCard
                    title="Assigned Tasks"
                    value={mockTasks.length}
                    icon={Briefcase}
                    color="primary"
                    delay={0}
                />
                <StatCard
                    title="Completed"
                    value="45"
                    icon={CheckCircle2}
                    color="success"
                    delay={0.1}
                />
                <StatCard
                    title="In Progress"
                    value={mockTasks.filter(t => t.status === "in_progress").length}
                    icon={Clock}
                    color="warning"
                    delay={0.2}
                />
                <StatCard
                    title="Rating"
                    value="4.5/5"
                    icon={Star}
                    color="accent"
                    delay={0.3}
                />
            </div>

            <div className="grid lg:grid-cols-3 gap-6">
                {/* Tasks */}
                <div className="lg:col-span-2">
                    <Card>
                        <CardHeader>
                            <div className="flex items-center justify-between">
                                <CardTitle className="flex items-center gap-2">
                                    <Briefcase className="w-5 h-5" />
                                    Assigned Tasks
                                </CardTitle>
                                <Button variant="outline" size="sm">View All</Button>
                            </div>
                        </CardHeader>
                        <CardContent>
                            <div className="space-y-3">
                                {mockTasks.map((task, index) => (
                                    <motion.div
                                        key={task.id}
                                        initial={{ opacity: 0, x: -20 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        transition={{ delay: index * 0.1 }}
                                        className="p-4 bg-gray-50 dark:bg-gray-800/50 rounded-xl border border-gray-100 dark:border-gray-700"
                                    >
                                        <div className="flex items-start justify-between mb-3">
                                            <div>
                                                <div className="flex items-center gap-2 mb-1">
                                                    <Badge variant="outline" className="font-mono text-xs">
                                                        {task.trackingId}
                                                    </Badge>
                                                    <Badge className={getPriorityColor(task.priority)}>
                                                        {task.priority}
                                                    </Badge>
                                                </div>
                                                <h4 className="font-semibold text-gray-900 dark:text-white">
                                                    {task.category}
                                                </h4>
                                            </div>
                                            <Badge variant={task.status === "in_progress" ? "default" : "secondary"}>
                                                {task.status.replace("_", " ")}
                                            </Badge>
                                        </div>
                                        <div className="flex items-center gap-4 text-sm text-gray-600 dark:text-gray-400 mb-3">
                                            <div className="flex items-center gap-1">
                                                <MapPin className="w-4 h-4" />
                                                <span>{task.address}</span>
                                            </div>
                                            <div className="flex items-center gap-1">
                                                <Clock className="w-4 h-4" />
                                                <span>Due: {task.deadline}</span>
                                            </div>
                                        </div>
                                        <div className="flex gap-2">
                                            <Button size="sm" variant="outline">
                                                <Upload className="w-4 h-4 mr-1" />
                                                Upload Progress
                                            </Button>
                                            <Button size="sm">
                                                <CheckCircle2 className="w-4 h-4 mr-1" />
                                                Mark Complete
                                            </Button>
                                        </div>
                                    </motion.div>
                                ))}
                            </div>
                        </CardContent>
                    </Card>
                </div>

                {/* Sidebar */}
                <div className="space-y-6">
                    {/* Performance */}
                    <Card>
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2">
                                <TrendingUp className="w-5 h-5" />
                                Performance
                            </CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="text-center p-4 bg-primary-50 dark:bg-primary-900/20 rounded-xl">
                                <div className="text-3xl font-bold text-primary-600 dark:text-primary-400">
                                    4.5
                                </div>
                                <div className="flex items-center justify-center gap-1 mt-1">
                                    {[1, 2, 3, 4, 5].map((star) => (
                                        <Star
                                            key={star}
                                            className={`w-4 h-4 ${star <= 4
                                                    ? "fill-accent-400 text-accent-400"
                                                    : "text-gray-300"
                                                }`}
                                        />
                                    ))}
                                </div>
                                <p className="text-xs text-gray-500 mt-1">Overall Rating</p>
                            </div>
                            <div className="space-y-2">
                                <div className="flex justify-between text-sm">
                                    <span className="text-gray-600 dark:text-gray-400">Completion Rate</span>
                                    <span className="font-medium text-gray-900 dark:text-white">87%</span>
                                </div>
                                <div className="flex justify-between text-sm">
                                    <span className="text-gray-600 dark:text-gray-400">On-time Delivery</span>
                                    <span className="font-medium text-gray-900 dark:text-white">78%</span>
                                </div>
                                <div className="flex justify-between text-sm">
                                    <span className="text-gray-600 dark:text-gray-400">Quality Score</span>
                                    <span className="font-medium text-gray-900 dark:text-white">92%</span>
                                </div>
                            </div>
                        </CardContent>
                    </Card>

                    {/* Work Calendar */}
                    <Card>
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2">
                                <Calendar className="w-5 h-5" />
                                This Week
                            </CardTitle>
                        </CardHeader>
                        <CardContent>
                            <div className="grid grid-cols-7 gap-1 text-center text-xs">
                                {["M", "T", "W", "T", "F", "S", "S"].map((day, i) => (
                                    <div key={i} className="text-gray-500 py-1">{day}</div>
                                ))}
                                {Array.from({ length: 7 }, (_, i) => {
                                    const hasWork = [1, 3, 5].includes(i);
                                    return (
                                        <div
                                            key={i}
                                            className={`p-2 rounded-lg ${hasWork
                                                    ? "bg-primary-100 dark:bg-primary-900/30 text-primary-700 dark:text-primary-400 font-medium"
                                                    : "text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800"
                                                }`}
                                        >
                                            {i + 15}
                                        </div>
                                    );
                                })}
                            </div>
                        </CardContent>
                    </Card>

                    {/* Quick Actions */}
                    <Card>
                        <CardHeader>
                            <CardTitle className="text-base">Quick Actions</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-2">
                            <Button className="w-full" variant="outline">
                                <Upload className="w-4 h-4 mr-2" />
                                Upload Photos
                            </Button>
                            <Button className="w-full" variant="outline">
                                <CheckCircle2 className="w-4 h-4 mr-2" />
                                Complete Task
                            </Button>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </DashboardLayout>
    );
}