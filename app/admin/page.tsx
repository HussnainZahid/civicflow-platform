"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { Users, FileText, MapPin, TrendingUp, Shield, Activity, Building2, CheckCircle2, Clock, AlertCircle } from "lucide-react";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { StatCard } from "@/components/ui/StatCard";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useAuth } from "@/lib/auth";
import { roleLabels, roleColors } from "@/lib/store";

interface StoredUser {
  id: string;
  name: string;
  email: string;
  phone: string;
  role: string;
  city: string;
  createdAt: string;
}

export default function AdminDashboard() {
  const { user } = useAuth();
  const router = useRouter();
  const [users, setUsers] = useState<StoredUser[]>([]);

  useEffect(() => {
    if (!user || user.role !== "admin") {
      router.push("/auth/login");
      return;
    }
    
    try {
      const data = localStorage.getItem("civicflow_users");
      if (data) {
        const parsed = JSON.parse(data);
        setUsers(parsed.map(({ password, ...rest }: any) => rest));
      }
    } catch (e) {
      console.error(e);
    }
  }, [user, router]);

  if (!user || user.role !== "admin") return null;

  const roleCounts = users.reduce((acc, u) => {
    acc[u.role] = (acc[u.role] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  const cityCounts = users.reduce((acc, u) => {
    acc[u.city] = (acc[u.city] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  return (
    <DashboardLayout role="admin" title="Admin Dashboard">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
        <div className="flex items-center gap-3 mb-2">
          <div className="w-10 h-10 bg-red-100 dark:bg-red-900/30 rounded-xl flex items-center justify-center">
            <Shield className="w-6 h-6 text-red-600 dark:text-red-400" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-gray-900 dark:text-white font-[family-name:var(--font-jakarta)]">
              Admin Control Panel
            </h1>
            <p className="text-gray-600 dark:text-gray-400">
              Platform-wide management and analytics
            </p>
          </div>
        </div>
      </motion.div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <StatCard title="Total Users" value={users.length} icon={Users} color="primary" delay={0} />
        <StatCard title="Active Cities" value={1} icon={MapPin} color="secondary" delay={0.1} />
        <StatCard title="Total Reports" value="1,247" icon={FileText} color="accent" delay={0.2} />
        <StatCard title="Resolution Rate" value="72%" icon={TrendingUp} color="success" delay={0.3} />
      </div>

      <div className="grid lg:grid-cols-2 gap-6 mb-6">
        {/* Users by Role */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Users className="w-5 h-5" />
              Users by Role
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {Object.entries(roleLabels).map(([role, label]) => (
                <div key={role} className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-800/50 rounded-lg">
                  <div className="flex items-center gap-3">
                    <Badge variant="outline" className={roleColors[role as keyof typeof roleColors]}>
                      {label}
                    </Badge>
                  </div>
                  <span className="text-lg font-bold text-gray-900 dark:text-white">
                    {roleCounts[role] || 0}
                  </span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Users by City */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Building2 className="w-5 h-5" />
              Users by City
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {Object.entries(cityCounts).map(([city, count]) => (
                <div key={city} className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-800/50 rounded-lg">
                  <div className="flex items-center gap-3">
                    <MapPin className="w-4 h-4 text-primary-600" />
                    <span className="font-medium text-gray-900 dark:text-white">{city}</span>
                  </div>
                  <span className="text-lg font-bold text-gray-900 dark:text-white">{count}</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* All Users Table */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle className="flex items-center gap-2">
              <Activity className="w-5 h-5" />
              All Registered Users
            </CardTitle>
            <Badge variant="secondary">{users.length} users</Badge>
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
                </tr>
              </thead>
              <tbody>
                {users.map((u) => (
                  <tr key={u.id} className="border-b border-gray-100 dark:border-gray-800 hover:bg-gray-50 dark:hover:bg-gray-800/50">
                    <td className="py-3 px-4">
                      <div>
                        <div className="font-medium text-gray-900 dark:text-white">{u.name}</div>
                        <div className="text-xs text-gray-500">{u.email}</div>
                      </div>
                    </td>
                    <td className="py-3 px-4">
                      <Badge className={roleColors[u.role as keyof typeof roleColors]}>
                        {roleLabels[u.role as keyof typeof roleLabels]}
                      </Badge>
                    </td>
                    <td className="py-3 px-4 text-sm text-gray-600 dark:text-gray-400">{u.city}</td>
                    <td className="py-3 px-4 text-sm text-gray-600 dark:text-gray-400">
                      {new Date(u.createdAt).toLocaleDateString()}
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