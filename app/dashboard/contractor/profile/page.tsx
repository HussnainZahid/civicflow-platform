"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { User, Mail, Phone, MapPin, Briefcase, Star, Edit3, Save, Award } from "lucide-react";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/lib/auth";

export default function ContractorProfilePage() {
    const { user } = useAuth();
    const [isEditing, setIsEditing] = useState(false);
    const [profile, setProfile] = useState({
        name: "Clean City Services",
        company: "Clean City Pvt Ltd",
        email: "info@cleancity.pk",
        phone: "+92 300 1111111",
        address: "Industrial Area, Bahawalpur",
        license: "CON-2024-001",
        rating: 4.2,
        completedTasks: 45,
        activeTasks: 8,
    });

    const handleSave = () => {
        setIsEditing(false);
    };

    return (
        <DashboardLayout role="contractor" title="Profile">
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
                <h1 className="text-2xl font-bold text-gray-900 dark:text-white font-[family-name:var(--font-jakarta)]">
                    Contractor Profile
                </h1>
                <p className="text-gray-600 dark:text-gray-400 mt-1">
                    Manage your business information and track performance
                </p>
            </motion.div>

            <div className="grid lg:grid-cols-3 gap-6">
                {/* Profile Card */}
                <div className="lg:col-span-1">
                    <Card>
                        <CardContent className="p-6 text-center">
                            <div className="w-24 h-24 bg-gradient-to-br from-accent-400 to-accent-600 rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg shadow-accent-500/20">
                                <Briefcase className="w-12 h-12 text-white" />
                            </div>
                            <h2 className="text-xl font-bold text-gray-900 dark:text-white">{profile.name}</h2>
                            <p className="text-sm text-gray-500 mb-2">{profile.company}</p>
                            <Badge className="mb-4 bg-accent-100 text-accent-800 dark:bg-accent-900/30 dark:text-accent-400">
                                Licensed Contractor
                            </Badge>
                            <div className="flex items-center justify-center gap-1 mb-4">
                                {[1, 2, 3, 4, 5].map((star) => (
                                    <Star
                                        key={star}
                                        className={`w-5 h-5 ${star <= Math.floor(profile.rating)
                                                ? "fill-accent-400 text-accent-400"
                                                : "text-gray-300"
                                            }`}
                                    />
                                ))}
                                <span className="ml-2 text-sm font-semibold text-gray-900 dark:text-white">{profile.rating}</span>
                            </div>
                            <div className="space-y-3 text-left mt-6 pt-6 border-t border-gray-200 dark:border-gray-700">
                                <div className="flex items-center gap-3 text-sm">
                                    <Mail className="w-4 h-4 text-gray-400" />
                                    <span className="text-gray-700 dark:text-gray-300 truncate">{profile.email}</span>
                                </div>
                                <div className="flex items-center gap-3 text-sm">
                                    <Phone className="w-4 h-4 text-gray-400" />
                                    <span className="text-gray-700 dark:text-gray-300">{profile.phone}</span>
                                </div>
                                <div className="flex items-center gap-3 text-sm">
                                    <MapPin className="w-4 h-4 text-gray-400" />
                                    <span className="text-gray-700 dark:text-gray-300">{profile.address}</span>
                                </div>
                                <div className="flex items-center gap-3 text-sm">
                                    <Award className="w-4 h-4 text-gray-400" />
                                    <span className="text-gray-700 dark:text-gray-300">License: {profile.license}</span>
                                </div>
                            </div>
                        </CardContent>
                    </Card>

                    {/* Performance Stats */}
                    <Card className="mt-6">
                        <CardHeader>
                            <CardTitle>Performance</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <div className="space-y-4">
                                <div className="text-center p-4 bg-primary-50 dark:bg-primary-900/20 rounded-xl">
                                    <p className="text-3xl font-bold text-primary-600">{profile.completedTasks}</p>
                                    <p className="text-xs text-gray-500 mt-1">Tasks Completed</p>
                                </div>
                                <div className="grid grid-cols-2 gap-3">
                                    <div className="text-center p-3 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                                        <p className="text-xl font-bold text-blue-600">{profile.activeTasks}</p>
                                        <p className="text-xs text-gray-500">Active</p>
                                    </div>
                                    <div className="text-center p-3 bg-green-50 dark:bg-green-900/20 rounded-lg">
                                        <p className="text-xl font-bold text-green-600">87%</p>
                                        <p className="text-xs text-gray-500">Success Rate</p>
                                    </div>
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                </div>

                {/* Profile Details */}
                <div className="lg:col-span-2">
                    <Card>
                        <CardHeader>
                            <div className="flex items-center justify-between">
                                <CardTitle className="flex items-center gap-2">
                                    <User className="w-5 h-5" />
                                    Business Information
                                </CardTitle>
                                {!isEditing ? (
                                    <Button onClick={() => setIsEditing(true)} variant="outline" size="sm">
                                        <Edit3 className="w-4 h-4 mr-2" />
                                        Edit Profile
                                    </Button>
                                ) : (
                                    <Button onClick={handleSave} size="sm">
                                        <Save className="w-4 h-4 mr-2" />
                                        Save Changes
                                    </Button>
                                )}
                            </div>
                        </CardHeader>
                        <CardContent>
                            <div className="space-y-4">
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">Business Name</label>
                                        <input
                                            type="text"
                                            value={profile.name}
                                            onChange={(e) => setProfile({ ...profile, name: e.target.value })}
                                            disabled={!isEditing}
                                            className="w-full px-4 py-2.5 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg text-sm text-gray-900 dark:text-white disabled:opacity-60 disabled:cursor-not-allowed focus:outline-none focus:ring-2 focus:ring-primary-500"
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">Company</label>
                                        <input
                                            type="text"
                                            value={profile.company}
                                            onChange={(e) => setProfile({ ...profile, company: e.target.value })}
                                            disabled={!isEditing}
                                            className="w-full px-4 py-2.5 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg text-sm text-gray-900 dark:text-white disabled:opacity-60 disabled:cursor-not-allowed focus:outline-none focus:ring-2 focus:ring-primary-500"
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">Email</label>
                                        <input
                                            type="email"
                                            value={profile.email}
                                            onChange={(e) => setProfile({ ...profile, email: e.target.value })}
                                            disabled={!isEditing}
                                            className="w-full px-4 py-2.5 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg text-sm text-gray-900 dark:text-white disabled:opacity-60 disabled:cursor-not-allowed focus:outline-none focus:ring-2 focus:ring-primary-500"
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">Phone</label>
                                        <input
                                            type="tel"
                                            value={profile.phone}
                                            onChange={(e) => setProfile({ ...profile, phone: e.target.value })}
                                            disabled={!isEditing}
                                            className="w-full px-4 py-2.5 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg text-sm text-gray-900 dark:text-white disabled:opacity-60 disabled:cursor-not-allowed focus:outline-none focus:ring-2 focus:ring-primary-500"
                                        />
                                    </div>
                                    <div className="md:col-span-2">
                                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">Address</label>
                                        <input
                                            type="text"
                                            value={profile.address}
                                            onChange={(e) => setProfile({ ...profile, address: e.target.value })}
                                            disabled={!isEditing}
                                            className="w-full px-4 py-2.5 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg text-sm text-gray-900 dark:text-white disabled:opacity-60 disabled:cursor-not-allowed focus:outline-none focus:ring-2 focus:ring-primary-500"
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">License Number</label>
                                        <input
                                            type="text"
                                            value={profile.license}
                                            disabled
                                            className="w-full px-4 py-2.5 bg-gray-100 dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-lg text-sm text-gray-900 dark:text-white opacity-60 cursor-not-allowed"
                                        />
                                    </div>
                                </div>
                            </div>
                        </CardContent>
                    </Card>

                    {/* Recent Activity */}
                    <Card className="mt-6">
                        <CardHeader>
                            <CardTitle>Recent Activity</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <div className="space-y-3">
                                {[
                                    { date: "2024-01-16", task: "Completed garbage collection at Circular Road", status: "completed" },
                                    { date: "2024-01-15", task: "Started road repair work at University Road", status: "in_progress" },
                                    { date: "2024-01-14", task: "Submitted progress photos for sewerage clearing", status: "completed" },
                                ].map((activity, index) => (
                                    <div key={index} className="flex items-start gap-3 p-3 bg-gray-50 dark:bg-gray-800/50 rounded-lg">
                                        <div className="w-2 h-2 rounded-full bg-primary-500 mt-2"></div>
                                        <div className="flex-1">
                                            <p className="text-sm font-medium text-gray-900 dark:text-white">{activity.task}</p>
                                            <p className="text-xs text-gray-500 mt-0.5">{activity.date}</p>
                                        </div>
                                        <Badge variant={activity.status === "completed" ? "success" : "default"}>
                                            {activity.status.replace("_", " ").split(" ").map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(" ")}
                                        </Badge>
                                    </div>
                                ))}
                            </div>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </DashboardLayout>
    );
}