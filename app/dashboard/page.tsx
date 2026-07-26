"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { FileText, PlusCircle, Bell, MapPin, Clock, TrendingUp, AlertCircle, Newspaper, Shield, Users, Briefcase, User } from "lucide-react";
import Link from "next/link";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { StatCard } from "@/components/ui/StatCard";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useAuth } from "@/lib/auth";
import { roleLabels } from "@/lib/store";

export default function DashboardPage() {
    const { user } = useAuth();
    const router = useRouter();

    useEffect(() => {
        if (user) {
            // Redirect to role-specific dashboard
            const roleRoutes: Record<string, string> = {
                citizen: "/dashboard/citizen",
                street_representative: "/dashboard/street-rep",
                union_council_officer: "/dashboard/uc",
                contractor: "/dashboard/contractor",
                mayor: "/dashboard/mayor",
                admin: "/admin",
            };
            const route = roleRoutes[user.role];
            if (route && window.location.pathname === "/dashboard") {
                router.replace(route);
            }
        }
    }, [user, router]);

    if (!user) return null;

    return (
        <DashboardLayout role={user.role} title={`${roleLabels[user.role]} Dashboard`}>
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
                <h1 className="text-2xl font-bold text-gray-900 dark:text-white font-[family-name:var(--font-jakarta)]">
                    Welcome back, {user.name.split(" ")[0]} 👋
                </h1>
                <p className="text-gray-600 dark:text-gray-400 mt-1">
                    {user.city} • {roleLabels[user.role]}
                </p>
            </motion.div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
                <StatCard title="My Reports" value="5" icon={FileText} color="primary" delay={0} />
                <StatCard title="Resolved" value="3" icon={TrendingUp} color="success" delay={0.1} />
                <StatCard title="In Progress" value="1" icon={Clock} color="warning" delay={0.2} />
                <StatCard title="Notifications" value="4" icon={Bell} color="secondary" delay={0.3} />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
                <Link href="/dashboard/report-issue">
                    <Card className="hover:shadow-md hover:border-primary-200 dark:hover:border-primary-800 transition-all cursor-pointer group">
                        <CardContent className="p-5 flex items-center gap-4">
                            <div className="w-12 h-12 bg-primary-100 dark:bg-primary-900/30 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform">
                                <PlusCircle className="w-6 h-6 text-primary-600 dark:text-primary-400" />
                            </div>
                            <div>
                                <h3 className="font-semibold text-gray-900 dark:text-white">Report Issue</h3>
                                <p className="text-xs text-gray-500">Report a civic problem</p>
                            </div>
                        </CardContent>
                    </Card>
                </Link>
                <Link href="/map">
                    <Card className="hover:shadow-md hover:border-secondary-200 dark:hover:border-secondary-800 transition-all cursor-pointer group">
                        <CardContent className="p-5 flex items-center gap-4">
                            <div className="w-12 h-12 bg-secondary-100 dark:bg-secondary-900/30 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform">
                                <MapPin className="w-6 h-6 text-secondary-600 dark:text-secondary-400" />
                            </div>
                            <div>
                                <h3 className="font-semibold text-gray-900 dark:text-white">City Map</h3>
                                <p className="text-xs text-gray-500">View issues on map</p>
                            </div>
                        </CardContent>
                    </Card>
                </Link>
                <Link href="/dashboard/notifications">
                    <Card className="hover:shadow-md hover:border-accent-200 dark:hover:border-accent-800 transition-all cursor-pointer group">
                        <CardContent className="p-5 flex items-center gap-4">
                            <div className="w-12 h-12 bg-accent-100 dark:bg-accent-900/30 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform">
                                <AlertCircle className="w-6 h-6 text-accent-600 dark:text-accent-400" />
                            </div>
                            <div>
                                <h3 className="font-semibold text-gray-900 dark:text-white">Issue Status</h3>
                                <p className="text-xs text-gray-500">Track your reports</p>
                            </div>
                        </CardContent>
                    </Card>
                </Link>
            </div>

            <Card>
                <CardHeader>
                    <CardTitle>Quick Actions</CardTitle>
                </CardHeader>
                <CardContent>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                        {[
                            { icon: FileText, label: "My Reports", href: "/dashboard/reports" },
                            { icon: Bell, label: "Notifications", href: "/dashboard/notifications" },
                            { icon: User, label: "Profile", href: "/dashboard/profile" },
                            { icon: Shield, label: "Settings", href: "/dashboard/settings" },
                        ].map((item, i) => (
                            <Link key={i} href={item.href}>
                                <div className="p-4 bg-gray-50 dark:bg-gray-800/50 rounded-xl hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors text-center">
                                    <item.icon className="w-6 h-6 mx-auto mb-2 text-gray-600 dark:text-gray-400" />
                                    <span className="text-sm font-medium text-gray-700 dark:text-gray-300">{item.label}</span>
                                </div>
                            </Link>
                        ))}
                    </div>
                </CardContent>
            </Card>
        </DashboardLayout>
    );
}