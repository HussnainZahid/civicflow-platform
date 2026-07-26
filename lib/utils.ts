import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatDate(dateString: string): string {
  const date = new Date(dateString);
  return date.toLocaleDateString("en-PK", {
    year: "numeric",
    month: "short",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

export function formatRelativeTime(dateString: string): string {
  const date = new Date(dateString);
  const now = new Date();
  const diffMs = now.getTime() - date.getTime();
  const diffMins = Math.floor(diffMs / 60000);
  const diffHours = Math.floor(diffMs / 3600000);
  const diffDays = Math.floor(diffMs / 86400000);

  if (diffMins < 1) return "Just now";
  if (diffMins < 60) return `${diffMins}m ago`;
  if (diffHours < 24) return `${diffHours}h ago`;
  if (diffDays < 7) return `${diffDays}d ago`;
  return formatDate(dateString);
}

export function generateTrackingId(): string {
  const year = new Date().getFullYear();
  const random = Math.floor(Math.random() * 9000) + 1000;
  return `BWP-${year}-${random}`;
}

export function getCategoryColor(category: string): string {
  const colors: Record<string, string> = {
    garbage_collection: "#10b981",
    broken_roads: "#3b82f6",
    sewerage_problems: "#f59e0b",
    water_supply: "#06b6d4",
    street_lights: "#8b5cf6",
    flooding: "#ef4444",
    encroachment: "#f97316",
    illegal_dumping: "#84cc16",
    open_manholes: "#ec4899",
    drainage_issues: "#14b8a6",
    parks_maintenance: "#22c55e",
    public_toilets: "#a855f7",
    traffic_signals: "#eab308",
    other: "#6b7280",
  };
  return colors[category] || "#6b7280";
}

export function getStatusColor(status: string): string {
  const colors: Record<string, string> = {
    pending: "bg-yellow-100 text-yellow-800 border-yellow-200",
    in_progress: "bg-blue-100 text-blue-800 border-blue-200",
    assigned: "bg-purple-100 text-purple-800 border-purple-200",
    resolved: "bg-green-100 text-green-800 border-green-200",
    closed: "bg-gray-100 text-gray-800 border-gray-200",
    rejected: "bg-red-100 text-red-800 border-red-200",
  };
  return colors[status] || "bg-gray-100 text-gray-800";
}

export function getStatusLabel(status: string): string {
  const labels: Record<string, string> = {
    pending: "Pending",
    in_progress: "In Progress",
    assigned: "Assigned",
    resolved: "Resolved",
    closed: "Closed",
    rejected: "Rejected",
  };
  return labels[status] || status;
}