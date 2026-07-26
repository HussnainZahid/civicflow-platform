"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Briefcase, Clock, CheckCircle2, Upload, MapPin, Eye, Filter } from "lucide-react";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/lib/auth";

interface Task {
    id: string;
    trackingId: string;
    category: string;
    description: string;
    address: string;
    status: "assigned" | "in_progress" | "completed";
    priority: "high" | "medium" | "low";
    deadline: string;
    assignedDate: string;
}

const mockTasks: Task[] = [
    { id: "1", trackingId: "CF-2024-001", category: "Garbage Collection", description: "Clear garbage pile from main road", address: "Circular Road, Bahawalpur", status: "in_progress", priority: "high", deadline: "2024-01-20", assignedDate: "2024-01-15" },
    { id: "2", trackingId: "CF-2024-005", category: "Road Repair", description: "Fix potholes on University Road", address: "University Road, Bahawalpur", status: "assigned", priority: "medium", deadline: "2024-01-25", assignedDate: "2024-01-16" },
    { id: "3", trackingId: "CF-2024-003", category: "Sewerage Clearing", description: "Clear blocked sewerage line", address: "Satellite Town Block C", status: "completed", priority: "high", deadline: "2024-01-18", assignedDate: "2024-01-10" },
];

export default function ContractorTasksPage() {
    const { user } = useAuth();
    const [statusFilter, setStatusFilter] = useState("all");

    const filteredTasks = mockTasks.filter(task =>
        statusFilter === "all" || task.status === statusFilter
    );

    const getStatusColor = (status: string) => {
        switch (status) {
            case "completed": return "bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400";
            case "in_progress": return "bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400";
            case "assigned": return "bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400";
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

    return (
        <DashboardLayout role="contractor" title="My Tasks">
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
                <h1 className="text-2xl font-bold text-gray-900 dark:text-white font-[family-name:var(--font-jakarta)]">
                    Assigned Tasks
                </h1>
                <p className="text-gray-600 dark:text-gray-400 mt-1">
                    Manage and track your work assignments
                </p>
            </motion.div>

            {/* Stats */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
                <Card>
                    <CardContent className="p-4">
                        <div className="flex items-center gap-3">
                            <Briefcase className="w-8 h-8 text-primary-600" />
                            <div>
                                <p className="text-2xl font-bold text-gray-900 dark:text-white">{mockTasks.length}</p>
                                <p className="text-xs text-gray-500">Total Tasks</p>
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
                                    {mockTasks.filter(t => t.status !== "completed").length}
                                </p>
                                <p className="text-xs text-gray-500">Active</p>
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
                                    {mockTasks.filter(t => t.status === "completed").length}
                                </p>
                                <p className="text-xs text-gray-500">Completed</p>
                            </div>
                        </div>
                    </CardContent>
                </Card>
            </div>

            {/* Filters */}
            <Card className="mb-6">
                <CardContent className="p-4">
                    <div className="flex items-center gap-2">
                        <Filter className="w-4 h-4 text-gray-500" />
                        {["all", "assigned", "in_progress", "completed"].map((status) => (
                            <button
                                key={status}
                                onClick={() => setStatusFilter(status)}
                                className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${statusFilter === status
                                        ? "bg-primary-100 dark:bg-primary-900/30 text-primary-700 dark:text-primary-400"
                                        : "bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400 hover:bg-gray-200"
                                    }`}
                            >
                                {status === "all" ? "All" : status.replace("_", " ").split(" ").map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(" ")}
                            </button>
                        ))}
                    </div>
                </CardContent>
            </Card>

            {/* Tasks List */}
            <div className="space-y-4">
                {filteredTasks.map((task, index) => (
                    <motion.div
                        key={task.id}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.1 }}
                    >
                        <Card className="hover:shadow-lg transition-shadow">
                            <CardContent className="p-5">
                                <div className="flex items-start justify-between mb-3">
                                    <div className="flex-1">
                                        <div className="flex items-center gap-2 mb-2 flex-wrap">
                                            <Badge variant="outline" className="font-mono text-xs">
                                                {task.trackingId}
                                            </Badge>
                                            <Badge className={getStatusColor(task.status)}>
                                                {task.status.replace("_", " ").split(" ").map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(" ")}
                                            </Badge>
                                            <Badge className={getPriorityColor(task.priority)}>
                                                {task.priority.charAt(0).toUpperCase() + task.priority.slice(1)} Priority
                                            </Badge>
                                        </div>
                                        <h3 className="font-semibold text-gray-900 dark:text-white mb-1">
                                            {task.category}
                                        </h3>
                                        <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">
                                            {task.description}
                                        </p>
                                        <div className="flex items-center gap-4 text-xs text-gray-500">
                                            <span className="flex items-center gap-1">
                                                <MapPin className="w-3 h-3" />
                                                {task.address}
                                            </span>
                                            <span className="flex items-center gap-1">
                                                <Clock className="w-3 h-3" />
                                                Deadline: {task.deadline}
                                            </span>
                                        </div>
                                    </div>
                                </div>
                                <div className="flex gap-2 pt-3 border-t border-gray-200 dark:border-gray-700">
                                    {task.status !== "completed" && (
                                        <>
                                            <Button size="sm" className="flex-1">
                                                <Upload className="w-4 h-4 mr-1" />
                                                Upload Progress
                                            </Button>
                                            <Button variant="outline" size="sm" className="flex-1">
                                                <CheckCircle2 className="w-4 h-4 mr-1" />
                                                Mark Complete
                                            </Button>
                                        </>
                                    )}
                                    <Button variant="outline" size="sm">
                                        <Eye className="w-4 h-4 mr-1" />
                                        View Details
                                    </Button>
                                </div>
                            </CardContent>
                        </Card>
                    </motion.div>
                ))}
            </div>
        </DashboardLayout>
    );
}