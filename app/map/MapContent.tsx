"use client";

import { useState, useEffect, useMemo } from "react";
import dynamic from "next/dynamic";
import { MapPin, Filter, Search, Layers } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { mockIssues, issueCategories } from "@/data/mockData";
import { getCategoryColor } from "@/lib/utils"; // <-- Added this line
import { ClientOnlyMarker } from "./ClientOnlyMarker";
import { Issue } from "@/types";
// Dynamically import Leaflet components with SSR disabled
const MapContainer = dynamic(
  () => import("react-leaflet").then((mod) => mod.MapContainer),
  { ssr: false, loading: () => <MapSkeleton /> }
);
const TileLayer = dynamic(
  () => import("react-leaflet").then((mod) => mod.TileLayer),
  { ssr: false }
);

// Dynamically import our custom marker to prevent "window is not defined"
const ClientOnlyMarkerDynamic = dynamic(
  () => import("./ClientOnlyMarker").then((mod) => mod.ClientOnlyMarker),
  { ssr: false }
);

function MapSkeleton() {
  return (
    <div className="w-full h-full bg-gray-100 dark:bg-gray-800 flex items-center justify-center">
      <div className="text-center">
        <div className="w-8 h-8 border-4 border-primary-500 border-t-transparent rounded-full animate-spin mx-auto mb-3" />
        <p className="text-sm text-gray-500 dark:text-gray-400">Loading map...</p>
      </div>
    </div>
  );
}

const statusFilters = [
  { value: "all", label: "All" },
  { value: "pending", label: "Pending" },
  { value: "in_progress", label: "In Progress" },
  { value: "assigned", label: "Assigned" },
  { value: "resolved", label: "Resolved" },
];

export function MapContent() {
  const [selectedIssue, setSelectedIssue] = useState<Issue | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [categoryFilter, setCategoryFilter] = useState("all");
  const [isLoaded, setIsLoaded] = useState(false);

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

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950 flex flex-col">
      {/* Header Section */}
      <section className="bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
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

          {/* Quick Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mt-6">
            {[
              { label: "Total Issues", value: stats.total, color: "text-primary-600", bg: "bg-primary-100 dark:bg-primary-900/30" },
              { label: "Pending", value: stats.pending, color: "text-yellow-600", bg: "bg-yellow-100 dark:bg-yellow-900/30" },
              { label: "In Progress", value: stats.inProgress, color: "text-blue-600", bg: "bg-blue-100 dark:bg-blue-900/30" },
              { label: "Resolved", value: stats.resolved, color: "text-green-600", bg: "bg-green-100 dark:bg-green-900/30" },
            ].map((stat, i) => (
              <div key={i} className="bg-gray-50 dark:bg-gray-800/50 rounded-xl p-3 border border-gray-200 dark:border-gray-700">
                <div className="flex items-center gap-3">
                  <div className={`w-8 h-8 ${stat.bg} rounded-lg flex items-center justify-center`}>
                    <MapPin className={`w-4 h-4 ${stat.color}`} />
                  </div>
                  <div>
                    <p className="text-lg font-bold text-gray-900 dark:text-white">{stat.value}</p>
                    <p className="text-xs text-gray-500">{stat.label}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Filters Section */}
      <section className="bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-800 sticky top-16 z-30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex flex-col lg:flex-row gap-3">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search by tracking ID, address, or category..."
                className="w-full pl-10 pr-4 py-2 bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg text-sm text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary-500"
              />
            </div>
            <div className="flex items-center gap-2 overflow-x-auto pb-1 lg:pb-0">
              <Filter className="w-4 h-4 text-gray-500 shrink-0" />
              {statusFilters.map((filter) => (
                <button
                  key={filter.value}
                  onClick={() => setStatusFilter(filter.value)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors whitespace-nowrap ${statusFilter === filter.value
                      ? "bg-primary-100 dark:bg-primary-900/30 text-primary-700 dark:text-primary-400 border border-primary-200 dark:border-primary-800"
                      : "bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-gray-700"
                    }`}
                >
                  {filter.label}
                </button>
              ))}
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
        </div>
      </section>

      {/* Map and Details Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex-1">
        <div className="grid lg:grid-cols-3 gap-6">
          {/* Map Section */}
          <div className="lg:col-span-2 space-y-4">
            <Card className="overflow-hidden border-gray-200 dark:border-gray-800 shadow-sm">
              <div className="h-[400px] md:h-[500px] lg:h-[600px] relative bg-gray-100 dark:bg-gray-800">
                {isLoaded && (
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
                      <ClientOnlyMarkerDynamic
                        key={issue.id}
                        issue={issue}
                        onClick={() => setSelectedIssue(issue)}
                      />
                    ))}
                  </MapContainer>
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
                  {issueCategories.slice(0, 8).map((cat) => (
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

          {/* Issue Details Panel */}
          <div className="lg:col-span-1">
            <Card className="sticky top-36 border-gray-200 dark:border-gray-800 shadow-sm max-h-[calc(100vh-10rem)] overflow-y-auto">
              <CardContent className="p-5">
                {selectedIssue ? (
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <span className="px-2 py-1 bg-gray-100 dark:bg-gray-800 rounded text-xs font-mono">
                        {selectedIssue.trackingId}
                      </span>
                      <button
                        onClick={() => setSelectedIssue(null)}
                        className="p-1.5 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg"
                      >
                        <span className="sr-only">Close</span>
                        <svg className="w-4 h-4 text-gray-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                        </svg>
                      </button>
                    </div>
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-white capitalize mb-2">
                      {selectedIssue.category.replace(/_/g, " ")}
                    </h3>
                    <p className="text-sm text-gray-600 dark:text-gray-400 mb-4 leading-relaxed">
                      {selectedIssue.description}
                    </p>
                    <div className="space-y-3 text-sm">
                      <div className="flex items-center gap-2">
                        <MapPin className="w-4 h-4 text-gray-400 shrink-0" />
                        <span className="text-gray-700 dark:text-gray-300">{selectedIssue.address}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="text-gray-700 dark:text-gray-300">Submitted by: {selectedIssue.submittedBy}</span>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="text-center py-12">
                    <MapPin className="w-12 h-12 text-gray-300 dark:text-gray-600 mx-auto mb-3" />
                    <h3 className="text-sm font-semibold text-gray-900 dark:text-white mb-1">No Issue Selected</h3>
                    <p className="text-xs text-gray-500 dark:text-gray-400">Click on a map marker to view details</p>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}