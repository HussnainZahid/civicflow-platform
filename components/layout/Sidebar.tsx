"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import {
  LayoutDashboard,
  FileText,
  MapPin,
  Bell,
  User,
  BarChart3,
  PlusCircle,
  LogOut,
  ChevronLeft,
  Map,
  AlertCircle,
  Users,
  Briefcase,
  Calendar,
  TrendingUp,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { roleLabels } from "@/lib/store";

interface SidebarProps {
  role: string;
  collapsed?: boolean;
  onToggle?: () => void;
}

interface NavItem {
  href: string;
  label: string;
  icon: React.ElementType;
}

const getNavItems = (role: string): NavItem[] => {
  switch (role) {
    case "citizen":
      return [
        { href: "/dashboard/citizen", label: "Dashboard", icon: LayoutDashboard },
        { href: "/dashboard/citizen/reports", label: "My Reports", icon: FileText },
        { href: "/dashboard/citizen/report-issue", label: "Report Issue", icon: PlusCircle },
        { href: "/dashboard/citizen/notifications", label: "Notifications", icon: Bell },
        { href: "/map", label: "City Map", icon: Map },
        { href: "/dashboard/profile", label: "Profile", icon: User },
      ];
    case "street_representative":
      return [
        { href: "/dashboard/street-rep", label: "Dashboard", icon: LayoutDashboard },
        { href: "/dashboard/street-rep/streets", label: "Assigned Streets", icon: MapPin },
        { href: "/dashboard/street-rep/issues", label: "Active Issues", icon: AlertCircle },
        { href: "/dashboard/street-rep/notifications", label: "Notifications", icon: Bell },
        { href: "/dashboard/profile", label: "Profile", icon: User },
      ];
    case "union_council_officer":
      return [
        { href: "/dashboard/uc", label: "Dashboard", icon: LayoutDashboard },
        { href: "/dashboard/uc/ward-overview", label: "Ward Overview", icon: Map },
        { href: "/dashboard/uc/reports", label: "Reports", icon: FileText },
        { href: "/dashboard/uc/assign-contractor", label: "Assign Contractor", icon: Briefcase },
        { href: "/dashboard/uc/analytics", label: "Analytics", icon: BarChart3 },
        { href: "/dashboard/uc/notifications", label: "Notifications", icon: Bell },
        { href: "/dashboard/profile", label: "Profile", icon: User },
      ];
    case "contractor":
      return [
        { href: "/dashboard/contractor", label: "Dashboard", icon: LayoutDashboard },
        { href: "/dashboard/contractor/tasks", label: "Assigned Tasks", icon: Briefcase },
        { href: "/dashboard/contractor/calendar", label: "Work Calendar", icon: Calendar },
        { href: "/dashboard/contractor/upload", label: "Upload Progress", icon: PlusCircle },
        { href: "/dashboard/contractor/notifications", label: "Notifications", icon: Bell },
        { href: "/dashboard/profile", label: "Profile", icon: User },
      ];
    case "mayor":
      return [
        { href: "/dashboard/mayor", label: "Dashboard", icon: LayoutDashboard },
        { href: "/dashboard/mayor/analytics", label: "Analytics", icon: BarChart3 },
        { href: "/dashboard/mayor/departments", label: "Departments", icon: Users },
        { href: "/dashboard/mayor/contractors", label: "Contractors", icon: Briefcase },
        { href: "/dashboard/mayor/budget", label: "Budget", icon: TrendingUp },
        { href: "/dashboard/mayor/notifications", label: "Notifications", icon: Bell },
        { href: "/dashboard/profile", label: "Profile", icon: User },
      ];
    case "admin":
      return [
        { href: "/admin", label: "Admin Dashboard", icon: LayoutDashboard },
        { href: "/dashboard/profile", label: "Profile", icon: User },
      ];
    default:
      return [
        { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
        { href: "/dashboard/profile", label: "Profile", icon: User },
      ];
  }
};

export function Sidebar({ role, collapsed = false, onToggle }: SidebarProps) {
  const pathname = usePathname();
  const navItems = getNavItems(role);

  // Safely get the role label, fallback to the raw role string if not found
  const displayRole = roleLabels[role as keyof typeof roleLabels] || role;

  return (
    <aside
      className={cn(
        "fixed left-0 top-16 h-[calc(100vh-4rem)] bg-white dark:bg-gray-900 border-r border-gray-200 dark:border-gray-800 z-40 transition-all duration-300 flex flex-col",
        collapsed ? "w-16" : "w-64"
      )}
    >
      {/* Header */}
      <div className="p-4 border-b border-gray-200 dark:border-gray-800">
        <div className="flex items-center justify-between">
          {!collapsed && (
            <div>
              <div className="text-xs text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                {displayRole}
              </div>
              <div className="text-sm font-semibold text-gray-900 dark:text-white">
                Dashboard
              </div>
            </div>
          )}
          <button
            onClick={onToggle}
            className="p-1.5 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-500 transition-colors"
          >
            <ChevronLeft
              className={cn(
                "w-4 h-4 transition-transform",
                collapsed && "rotate-180"
              )}
            />
          </button>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 overflow-y-auto p-3 space-y-1 scrollbar-thin">
        {navItems.map((item) => {
          // Check if current path matches the link or is a sub-path of it
          const isActive = pathname === item.href || (item.href !== "/dashboard" && pathname.startsWith(item.href));
          
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all duration-200",
                isActive
                  ? "bg-primary-50 dark:bg-primary-900/20 text-primary-700 dark:text-primary-400 shadow-sm"
                  : "text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800 hover:text-gray-900 dark:hover:text-white"
              )}
            >
              <item.icon className={cn("w-5 h-5 shrink-0", isActive && "text-primary-600 dark:text-primary-400")} />
              {!collapsed && <span>{item.label}</span>}
              {isActive && !collapsed && (
                <motion.div
                  layoutId="activeIndicator"
                  className="ml-auto w-1.5 h-1.5 rounded-full bg-primary-500"
                />
              )}
            </Link>
          );
        })}
      </nav>

      {/* Footer */}
      <div className="p-3 border-t border-gray-200 dark:border-gray-800">
        <Link
          href="/"
          className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
        >
          <LogOut className="w-5 h-5 shrink-0" />
          {!collapsed && <span>Back to Home</span>}
        </Link>
      </div>
    </aside>
  );
}