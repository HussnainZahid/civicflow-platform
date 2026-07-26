"use client";

import { useState, useEffect, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  MapPin,
  Search,
  Filter,
  Layers,
  X,
  Clock,
  User,
  Navigation,
  ExternalLink,
  AlertCircle,
  CheckCircle2,
  Loader2,
  TrendingUp,
} from "lucide-react";
import dynamic from "next/dynamic";
import Link from "next/link";
import L from "leaflet";
import "leaflet/dist/leaflet.css";

import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { mockIssues, issueCategories } from "@/data/mockData";
import { getCategoryColor, formatDate, getStatusLabel } from "@/lib/utils";
import { Issue, IssueStatus } from "@/types";

// Dynamic imports for Leaflet to prevent SSR issues
const MapContainer = dynamic(
  () => import("react-leaflet").then((mod) => mod.MapContainer),
  { ssr: false, loading: () => <MapSkeleton /> }
);
const TileLayer = dynamic(
  () => import("react-leaflet").then((mod) => mod.TileLayer),
  { ssr: false }
);
const Marker = dynamic(
  () => import("react-leaflet").then((mod) => mod.Marker),
  { ssr: false }
);
const Popup = dynamic(
  () => import("react-leaflet").then((mod) => mod.Popup),
  { ssr: false }
);

// Custom marker icon factory
const createCustomIcon = (color: string, size: number = 32) =>
  L.divIcon({
    className: "custom-div-icon",
    html: `
      <div style="position: relative;">
        <div style="
          background-color: ${color};
          width: ${size}px;
          height: ${size}px;
          border-radius: 50% 50% 50% 0;
          border: 3px solid white;
          box-shadow: 0 4px 12px rgba(0,0,0,0.3);
          transform: rotate(-45deg);
          display: flex;
          align-items: center;
          justify-content: center;
        ">
          <div style="
            width: ${size * 0.35}px;
            height: ${size * 0.35}px;
            background-color: white;
            border-radius: 50%;
            transform: rotate(45deg);
          "></div>
        </div>
      </div>
    `,
    iconSize: [size, size],
    iconAnchor: [size / 2, size],
    popupAnchor: [0, -size],
  });

// Severity-based marker sizes
const getMarkerSize = (severity: string): number => {
  switch (severity) {
    case "critical": return 40;
    case "high": return 34;
    case "medium": return 30;
    default: return 26;
  }
};

function MapSkeleton() {
  return (
    <div className="w-full h-full bg-gray-100 dark:bg-gray-800 flex items-center justify-center">
      <div className="text-center">
        <Loader2 className="w-10 h-10 text-primary-500 animate-spin mx-auto mb-3" />
        <p className="text-sm text-gray-500 dark:text-gray-400">Loading map...</p>
      </div>
    </div>
  );
}

const statusFilters = [
  { value: "all", label: "All", icon: Layers },
  { value: "pending", label: "Pending", icon: Clock },
  { value: "in_progress", label: "In Progress", icon: Loader2 },
  { value: "assigned", label: "Assigned", icon: User },
  { value: "resolved", label: "Resolved", icon: CheckCircle2 },
];

const getStatusColor = (status: string): string => {
  const colors: Record<string, string> = {
    pending: "bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400",
    in_progress: "bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400",
    assigned: "bg-purple-100 text-purple-800 dark:bg-purple-900/30 dark:text-purple-400",
    resolved: "bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400",
    closed: "bg-gray-100 text-gray-800 dark:bg-gray-800 dark:text-gray-400",
    rejected: "bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400",
  };
  return colors[status] || "bg-gray-100 text-gray-800";
};

const getSeverityColor = (severity: string): string => {
  const colors: Record<string, string> = {
    critical: "bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400",
    high: "bg-orange-100 text-orange-800 dark:bg-orange-900/30 dark:text-orange-400",
    medium: "bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400",
    low: "bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400",
  };
  return colors[severity] || "bg-gray-100 text-gray-800";
};

export function MapContent() {
  const [selectedIssue, setSelectedIssue] = useState<Issue | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [categoryFilter, setCategoryFilter] = useState("all");
  const [isLoaded, setIsLoaded] = useState(false);
  const [isMobileDetailsOpen, setIsMobileDetailsOpen] = useState(false);

  useEffect(() => {
    setIsLoaded(true);
  }, []);

  const filteredIssues = useMemo(() => {
    return mockIssues.filter((issue) => {
      const matchesSearch =
        searchQuery === "" ||
        issue.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        issue.address.toLowerCase().includes(searchQuery.toLowerCase()) ||
        issue.trackingId.toLowerCase().includes(searchQuery.toLowerCase()) ||
        issue.category.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesStatus = statusFilter === "all" || issue.status === statusFilter;
      const matchesCategory = categoryFilter === "all" || issue.category === categoryFilter;
      return matchesSearch && matchesStatus && matchesCategory;
    });
  }, [searchQuery, statusFilter, categoryFilter]);

  const categoryOptions = [
    { value: "all", label: "All Categories" },
    ...issueCategories.map((cat) => ({ value: cat.value, label: cat.label })),
  ];

  const stats = useMemo(() => ({
    total: filteredIssues.length,
    pending: filteredIssues.filter((i) => i.status === "pending").length,
    inProgress: filteredIssues.filter((i) => i.status === "in_progress").length,
    resolved: filteredIssues.filter((i) => i.status === "resolved").length,
  }), [filteredIssues]);

  const handleSelectIssue = (issue: Issue) => {
    setSelectedIssue(issue);
    setIsMobileDetailsOpen(true);
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950 flex flex-col">
      <Navbar />

      <main className="flex-1 pt-16">
        {/* Header Section */}
        <section className="bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-800">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
            >
              <div className="flex items-center gap-3 mb-2">
                <div className="w-12 h-12 bg-primary-100 dark:bg-primary-900/30 rounded-xl flex items-center justify-center">
                  <MapPin className="w-6 h-6 text-primary-600 dark:text-primary-400" />
                </div>
                <div>
                  <h1 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white font-[family-name:var(--font-jakarta)]">
                    Bahawalpur City Map
                  </h1>
                  <p className="text-sm text-gray-600 dark:text-gray-400 mt-0.5">
                    Interactive map showing all reported civic issues across the city
                  </p>
                </div>
              </div>
            </motion.div>

            {/* Quick Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mt-6">
              {[
                { label: "Total Issues", value: stats.total, icon: MapPin, color: "text-primary-600", bg: "bg-primary-100 dark:bg-primary-900/30" },
                { label: "Pending", value: stats.pending, icon: Clock, color: "text-yellow-600", bg: "bg-yellow-100 dark:bg-yellow-900/30" },
                { label: "In Progress", value: stats.inProgress, icon: Loader2, color: "text-blue-600", bg: "bg-blue-100 dark:bg-blue-900/30" },
                { label: "Resolved", value: stats.resolved, icon: CheckCircle2, color: "text-green-600", bg: "bg-green-100 dark:bg-green-900/30" },
              ].map((stat, i) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1 }}
                  className="bg-gray-50 dark:bg-gray-800/50 rounded-xl p-3 border border-gray-200 dark:border-gray-700"
                >
                  <div className="flex items-center gap-2">
                    <div className={`w-8 h-8 ${stat.bg} rounded-lg flex items-center justify-center`}>
                      <stat.icon className={`w-4 h-4 ${stat.color}`} />
                    </div>
                    <div>
                      <p className="text-lg font-bold text-gray-900 dark:text-white font-[family-name:var(--font-jakarta)]">
                        {stat.value}
                      </p>
                      <p className="text-xs text-gray-500 dark:text-gray-400">{stat.label}</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Filters Section */}
        <section className="bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-800 sticky top-16 z-30">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
            <div className="flex flex-col lg:flex-row gap-3">
              {/* Search */}
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search by tracking ID, address, or category..."
                  className="w-full pl-10 pr-4 py-2.5 bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg text-sm text-gray-900 dark:text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                />
                {searchQuery && (
                  <button
                    onClick={() => setSearchQuery("")}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                  >
                    <X className="w-4 h-4" />
                  </button>
                )}
              </div>

              {/* Status Filters */}
              <div className="flex items-center gap-2 overflow-x-auto pb-1 lg:pb-0 scrollbar-thin">
                <Filter className="w-4 h-4 text-gray-500 shrink-0" />
                {statusFilters.map((filter) => (
                  <button
                    key={filter.value}
                    onClick={() => setStatusFilter(filter.value)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all whitespace-nowrap ${
                      statusFilter === filter.value
                        ? "bg-primary-100 dark:bg-primary-900/30 text-primary-700 dark:text-primary-400 border border-primary-200 dark:border-primary-800"
                        : "bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-gray-700 border border-transparent"
                    }`}
                  >
                    {filter.label}
                  </button>
                ))}
              </div>

              {/* Category Filter */}
              <select
                value={categoryFilter}
                onChange={(e) => setCategoryFilter(e.target.value)}
                className="px-3 py-2 bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg text-sm text-gray-700 dark:text-gray-300 focus:outline-none focus:ring-2 focus:ring-primary-500"
              >
                {categoryOptions.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </section>

        {/* Map and Details Grid */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="grid lg:grid-cols-3 gap-6">
            {/* Map Section */}
            <div className="lg:col-span-2 space-y-4">
              <Card className="overflow-hidden border-gray-200 dark:border-gray-800 shadow-sm">
                <div className="h-[400px] md:h-[500px] lg:h-[600px] relative bg-gray-100 dark:bg-gray-800">
                  {isLoaded ? (
                    <MapContainer
                      center={[29.3956, 71.6914]}
                      zoom={13}
                      scrollWheelZoom={true}
                      className="z-0"
                    >
                      <TileLayer
                        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
                        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                      />
                      {filteredIssues.map((issue) => (
                        <Marker
                          key={issue.id}
                          position={[issue.gpsCoordinates.lat, issue.gpsCoordinates.lng]}
                          icon={createCustomIcon(
                            getCategoryColor(issue.category),
                            getMarkerSize(issue.severity)
                          )}
                          eventHandlers={{
                            click: () => handleSelectIssue(issue),
                          }}
                        >
                          <Popup>
                            <div className="p-1 min-w-[180px]">
                              <p className="font-semibold text-sm text-gray-900 dark:text-white mb-1">
                                {issue.trackingId}
                              </p>
                              <p className="text-xs text-gray-500 dark:text-gray-400 capitalize mb-2">
                                {issue.category.replace(/_/g, " ")}
                              </p>
                              <div className="flex items-center gap-2">
                                <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${getStatusColor(issue.status)}`}>
                                  {getStatusLabel(issue.status)}
                                </span>
                              </div>
                            </div>
                          </Popup>
                        </Marker>
                      ))}
                    </MapContainer>
                  ) : (
                    <MapSkeleton />
                  )}
                </div>
              </Card>

              {/* Legend */}
              <Card className="border-gray-200 dark:border-gray-800">
                <CardContent className="p-4">
                  <h3 className="text-sm font-semibold text-gray-900 dark:text-white mb-3 flex items-center gap-2">
                    <Layers className="w-4 h-4 text-primary-600" />
                    Category Legend
                  </h3>
                  <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-x-4 gap-y-2">
                    {issueCategories.map((cat) => (
                      <div key={cat.value} className="flex items-center gap-2.5">
                        <div
                          className="w-3.5 h-3.5 rounded-full shrink-0 shadow-sm"
                          style={{ backgroundColor: getCategoryColor(cat.value) }}
                        />
                        <span className="text-xs text-gray-600 dark:text-gray-400 truncate">
                          {cat.label}
                        </span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Issue Details Panel - Desktop */}
            <div className="hidden lg:block lg:col-span-1">
              <Card className="sticky top-36 border-gray-200 dark:border-gray-800 shadow-sm max-h-[calc(100vh-10rem)] overflow-y-auto scrollbar-thin">
                <CardContent className="p-5">
                  {selectedIssue ? (
                    <motion.div
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      key={selectedIssue.id}
                    >
                      <div className="flex items-center justify-between mb-4">
                        <Badge variant="outline" className="font-mono text-xs">
                          {selectedIssue.trackingId}
                        </Badge>
                        <button
                          onClick={() => setSelectedIssue(null)}
                          className="p-1.5 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg transition-colors"
                          aria-label="Close details"
                        >
                          <X className="w-4 h-4 text-gray-500" />
                        </button>
                      </div>

                      <h3 className="text-lg font-semibold text-gray-900 dark:text-white capitalize mb-2 font-[family-name:var(--font-jakarta)]">
                        {selectedIssue.category.replace(/_/g, " ")}
                      </h3>

                      <div className="flex flex-wrap gap-2 mb-4">
                        <span className={`px-2.5 py-1 rounded-full text-xs font-medium ${getStatusColor(selectedIssue.status)}`}>
                          {getStatusLabel(selectedIssue.status)}
                        </span>
                        <span className={`px-2.5 py-1 rounded-full text-xs font-medium ${getSeverityColor(selectedIssue.severity)}`}>
                          {selectedIssue.severity.charAt(0).toUpperCase() + selectedIssue.severity.slice(1)} Severity
                        </span>
                      </div>

                      <p className="text-sm text-gray-600 dark:text-gray-400 mb-6 leading-relaxed">
                        {selectedIssue.description}
                      </p>

                      <div className="space-y-4 mb-6">
                        <div className="flex items-start gap-3 text-sm">
                          <MapPin className="w-4 h-4 text-gray-400 mt-0.5 shrink-0" />
                          <span className="text-gray-700 dark:text-gray-300">{selectedIssue.address}</span>
                        </div>
                        <div className="flex items-center gap-3 text-sm">
                          <User className="w-4 h-4 text-gray-400 shrink-0" />
                          <span className="text-gray-700 dark:text-gray-300">{selectedIssue.submittedBy}</span>
                        </div>
                        <div className="flex items-center gap-3 text-sm">
                          <Clock className="w-4 h-4 text-gray-400 shrink-0" />
                          <span className="text-gray-700 dark:text-gray-300">{formatDate(selectedIssue.submittedAt)}</span>
                        </div>
                        <div className="flex items-center gap-3 text-sm">
                          <Navigation className="w-4 h-4 text-gray-400 shrink-0" />
                          <span className="font-mono text-xs text-gray-500 dark:text-gray-400 bg-gray-100 dark:bg-gray-800 px-2 py-1 rounded">
                            {selectedIssue.gpsCoordinates.lat.toFixed(4)}, {selectedIssue.gpsCoordinates.lng.toFixed(4)}
                          </span>
                        </div>
                      </div>

                      {selectedIssue.assignedOfficer && (
                        <div className="pt-4 border-t border-gray-200 dark:border-gray-700 mb-4">
                          <p className="text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-1">
                            Assigned Officer
                          </p>
                          <p className="text-sm font-semibold text-gray-900 dark:text-white">
                            {selectedIssue.assignedOfficer}
                          </p>
                        </div>
                      )}

                      {selectedIssue.assignedContractor && (
                        <div className="pt-4 border-t border-gray-200 dark:border-gray-700 mb-4">
                          <p className="text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-1">
                            Assigned Contractor
                          </p>
                          <p className="text-sm font-semibold text-gray-900 dark:text-white">
                            {selectedIssue.assignedContractor}
                          </p>
                        </div>
                      )}

                      <Link
                        href={`/issues/${selectedIssue.id}`}
                        className="w-full inline-flex items-center justify-center gap-2 bg-primary-600 hover:bg-primary-700 text-white text-sm font-medium px-4 py-2.5 rounded-lg transition-colors"
                      >
                        View Full Details
                        <ExternalLink className="w-4 h-4" />
                      </Link>
                    </motion.div>
                  ) : (
                    <div className="text-center py-12">
                      <div className="w-16 h-16 bg-gray-100 dark:bg-gray-800 rounded-full flex items-center justify-center mx-auto mb-4">
                        <MapPin className="w-8 h-8 text-gray-400 dark:text-gray-500" />
                      </div>
                      <h3 className="text-sm font-semibold text-gray-900 dark:text-white mb-1">
                        No Issue Selected
                      </h3>
                      <p className="text-sm text-gray-500 dark:text-gray-400 max-w-[200px] mx-auto">
                        Click on any map marker to view detailed information about the issue.
                      </p>
                    </div>
                  )}
                </CardContent>
              </Card>
            </div>
          </div>

          {/* Mobile Issue List */}
          <div className="lg:hidden mt-6">
            <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-4 font-[family-name:var(--font-jakarta)]">
              Issues in View ({filteredIssues.length})
            </h2>
            <div className="space-y-3">
              {filteredIssues.map((issue, index) => (
                <motion.div
                  key={issue.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.05 }}
                  onClick={() => handleSelectIssue(issue)}
                  className="bg-white dark:bg-gray-900 rounded-xl p-4 border border-gray-200 dark:border-gray-800 shadow-sm cursor-pointer hover:shadow-md transition-shadow"
                >
                  <div className="flex items-start justify-between mb-2">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1 flex-wrap">
                        <Badge variant="outline" className="font-mono text-xs">
                          {issue.trackingId}
                        </Badge>
                        <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${getStatusColor(issue.status)}`}>
                          {getStatusLabel(issue.status)}
                        </span>
                      </div>
                      <h3 className="font-semibold text-gray-900 dark:text-white capitalize text-sm">
                        {issue.category.replace(/_/g, " ")}
                      </h3>
                    </div>
                    <div
                      className="w-3 h-3 rounded-full shrink-0 ml-2"
                      style={{ backgroundColor: getCategoryColor(issue.category) }}
                    />
                  </div>
                  <p className="text-xs text-gray-600 dark:text-gray-400 line-clamp-2 mb-2">
                    {issue.description}
                  </p>
                  <div className="flex items-center gap-2 text-xs text-gray-500">
                    <MapPin className="w-3 h-3" />
                    <span className="truncate">{issue.address}</span>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>

        {/* Mobile Details Drawer */}
        <AnimatePresence>
          {isMobileDetailsOpen && selectedIssue && (
            <motion.div
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              exit={{ y: "100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="lg:hidden fixed inset-x-0 bottom-0 z-50 bg-white dark:bg-gray-900 rounded-t-2xl shadow-2xl max-h-[85vh] overflow-y-auto border-t border-gray-200 dark:border-gray-800"
            >
              <div className="sticky top-0 bg-white dark:bg-gray-900 p-4 border-b border-gray-200 dark:border-gray-800 flex items-center justify-between">
                <h3 className="font-semibold text-gray-900 dark:text-white">Issue Details</h3>
                <button
                  onClick={() => setIsMobileDetailsOpen(false)}
                  className="p-1.5 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg"
                >
                  <X className="w-5 h-5 text-gray-500" />
                </button>
              </div>
              <div className="p-4">
                <div className="flex items-center justify-between mb-3">
                  <Badge variant="outline" className="font-mono text-xs">
                    {selectedIssue.trackingId}
                  </Badge>
                  <div className="flex gap-2">
                    <span className={`px-2.5 py-1 rounded-full text-xs font-medium ${getStatusColor(selectedIssue.status)}`}>
                      {getStatusLabel(selectedIssue.status)}
                    </span>
                    <span className={`px-2.5 py-1 rounded-full text-xs font-medium ${getSeverityColor(selectedIssue.severity)}`}>
                      {selectedIssue.severity.charAt(0).toUpperCase() + selectedIssue.severity.slice(1)}
                    </span>
                  </div>
                </div>

                <h2 className="text-lg font-semibold text-gray-900 dark:text-white capitalize mb-2 font-[family-name:var(--font-jakarta)]">
                  {selectedIssue.category.replace(/_/g, " ")}
                </h2>

                <p className="text-sm text-gray-600 dark:text-gray-400 mb-4 leading-relaxed">
                  {selectedIssue.description}
                </p>

                <div className="space-y-3 mb-4">
                  <div className="flex items-start gap-3 text-sm">
                    <MapPin className="w-4 h-4 text-gray-400 mt-0.5 shrink-0" />
                    <span className="text-gray-700 dark:text-gray-300">{selectedIssue.address}</span>
                  </div>
                  <div className="flex items-center gap-3 text-sm">
                    <User className="w-4 h-4 text-gray-400 shrink-0" />
                    <span className="text-gray-700 dark:text-gray-300">{selectedIssue.submittedBy}</span>
                  </div>
                  <div className="flex items-center gap-3 text-sm">
                    <Clock className="w-4 h-4 text-gray-400 shrink-0" />
                    <span className="text-gray-700 dark:text-gray-300">{formatDate(selectedIssue.submittedAt)}</span>
                  </div>
                </div>

                <Link
                  href={`/issues/${selectedIssue.id}`}
                  className="w-full inline-flex items-center justify-center gap-2 bg-primary-600 hover:bg-primary-700 text-white text-sm font-medium px-4 py-2.5 rounded-lg transition-colors"
                  onClick={() => setIsMobileDetailsOpen(false)}
                >
                  View Full Details
                  <ExternalLink className="w-4 h-4" />
                </Link>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      <Footer />
    </div>
  );
}