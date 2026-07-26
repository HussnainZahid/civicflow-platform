"use client";

import { motion } from "framer-motion";
import {
  ArrowLeft,
  MapPin,
  Clock,
  User,
  Building2,
  Navigation,
  MessageSquare,
  Camera,
  CheckCircle2,
} from "lucide-react";
import Link from "next/link";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { Timeline } from "@/components/ui/Timeline";
import { mockIssues } from "@/data/mockData";
import { formatDate, getCategoryColor } from "@/lib/utils";

interface IssueDetailsPageProps {
  issueId: string;
}

export function IssueDetailsPage({ issueId }: IssueDetailsPageProps) {
  const issue = mockIssues.find((i) => i.id === issueId) || mockIssues[0];
  const categoryColor = getCategoryColor(issue.category);

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950">
      <Navbar />
      <div className="pt-16">
        <div className="max-w-6xl mx-auto p-4 lg:p-6">
          {/* Back button */}
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mb-6">
            <Link
              href="/citizen/dashboard"
              className="inline-flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400 hover:text-primary-600 dark:hover:text-primary-400 transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              Back to Dashboard
            </Link>
          </motion.div>

          <div className="grid lg:grid-cols-3 gap-6">
            {/* Main Content */}
            <div className="lg:col-span-2 space-y-6">
              {/* Issue Header */}
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
                <Card>
                  <CardContent className="p-6">
                    <div className="flex items-start gap-4 mb-4">
                      <div
                        className="w-3 h-16 rounded-full shrink-0"
                        style={{ backgroundColor: categoryColor }}
                      />
                      <div className="flex-1">
                        <div className="flex items-center gap-2 flex-wrap mb-2">
                          <Badge variant="outline" className="font-mono">
                            {issue.trackingId}
                          </Badge>
                          <StatusBadge status={issue.status} />
                          <Badge
                            variant={
                              issue.severity === "critical"
                                ? "danger"
                                : issue.severity === "high"
                                ? "warning"
                                : issue.severity === "medium"
                                ? "info"
                                : "secondary"
                            }
                          >
                            {issue.severity} Severity
                          </Badge>
                        </div>
                        <h1 className="text-xl font-bold text-gray-900 dark:text-white capitalize">
                          {issue.category.replace(/_/g, " ")}
                        </h1>
                      </div>
                    </div>
                    <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
                      {issue.description}
                    </p>
                  </CardContent>
                </Card>
              </motion.div>

              {/* Issue Image */}
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
                <Card>
                  <CardHeader>
                    <CardTitle className="text-base flex items-center gap-2">
                      <Camera className="w-4 h-4" />
                      Issue Photos
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {issue.progressPhotos.length > 0 ? (
                        issue.progressPhotos.map((photo) => (
                          <div key={photo.id} className="relative rounded-xl overflow-hidden bg-gray-200 dark:bg-gray-700 h-48">
                            <div className="absolute inset-0 flex items-center justify-center text-gray-400">
                              <Camera className="w-8 h-8" />
                            </div>
                            <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/60 to-transparent p-3">
                              <p className="text-white text-xs">{photo.caption}</p>
                            </div>
                          </div>
                        ))
                      ) : (
                        <div className="col-span-2 h-48 bg-gray-100 dark:bg-gray-800 rounded-xl flex items-center justify-center">
                          <div className="text-center">
                            <Camera className="w-8 h-8 text-gray-400 mx-auto mb-2" />
                            <p className="text-sm text-gray-500">No photos uploaded yet</p>
                          </div>
                        </div>
                      )}
                    </div>
                  </CardContent>
                </Card>
              </motion.div>

              {/* Comments */}
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
                <Card>
                  <CardHeader>
                    <CardTitle className="text-base flex items-center gap-2">
                      <MessageSquare className="w-4 h-4" />
                      Comments ({issue.comments.length})
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    {issue.comments.length > 0 ? (
                      issue.comments.map((comment) => (
                        <div key={comment.id} className="flex gap-3 p-3 bg-gray-50 dark:bg-gray-800/50 rounded-xl">
                          <div className="w-8 h-8 bg-primary-100 dark:bg-primary-900/30 rounded-full flex items-center justify-center shrink-0">
                            <User className="w-4 h-4 text-primary-600 dark:text-primary-400" />
                          </div>
                          <div>
                            <div className="flex items-center gap-2">
                              <span className="text-sm font-medium text-gray-900 dark:text-white">
                                {comment.author}
                              </span>
                              <Badge variant="secondary" className="text-xs">
                                {comment.role.replace(/_/g, " ")}
                              </Badge>
                            </div>
                            <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                              {comment.text}
                            </p>
                            <p className="text-xs text-gray-400 mt-1">
                              {formatDate(comment.createdAt)}
                            </p>
                          </div>
                        </div>
                      ))
                    ) : (
                      <p className="text-sm text-gray-500 text-center py-4">No comments yet</p>
                    )}
                  </CardContent>
                </Card>
              </motion.div>
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {/* Issue Info */}
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 }}>
                <Card>
                  <CardHeader>
                    <CardTitle className="text-base">Issue Details</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="flex items-center gap-3 text-sm">
                      <User className="w-4 h-4 text-gray-400 shrink-0" />
                      <div>
                        <p className="text-xs text-gray-500">Submitted By</p>
                        <p className="font-medium text-gray-900 dark:text-white">{issue.submittedBy}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3 text-sm">
                      <MapPin className="w-4 h-4 text-gray-400 shrink-0" />
                      <div>
                        <p className="text-xs text-gray-500">Address</p>
                        <p className="font-medium text-gray-900 dark:text-white">{issue.address}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3 text-sm">
                      <Navigation className="w-4 h-4 text-gray-400 shrink-0" />
                      <div>
                        <p className="text-xs text-gray-500">GPS Location</p>
                        <p className="font-mono text-xs text-gray-900 dark:text-white">
                          {issue.gpsCoordinates.lat.toFixed(4)}, {issue.gpsCoordinates.lng.toFixed(4)}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3 text-sm">
                      <Building2 className="w-4 h-4 text-gray-400 shrink-0" />
                      <div>
                        <p className="text-xs text-gray-500">Union Council</p>
                        <p className="font-medium text-gray-900 dark:text-white">{issue.unionCouncil}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3 text-sm">
                      <Clock className="w-4 h-4 text-gray-400 shrink-0" />
                      <div>
                        <p className="text-xs text-gray-500">Date</p>
                        <p className="font-medium text-gray-900 dark:text-white">{formatDate(issue.submittedAt)}</p>
                      </div>
                    </div>
                    {issue.assignedOfficer && (
                      <div className="flex items-center gap-3 text-sm pt-3 border-t border-gray-200 dark:border-gray-700">
                        <CheckCircle2 className="w-4 h-4 text-primary-500 shrink-0" />
                        <div>
                          <p className="text-xs text-gray-500">Assigned Officer</p>
                          <p className="font-medium text-gray-900 dark:text-white">{issue.assignedOfficer}</p>
                        </div>
                      </div>
                    )}
                    {issue.assignedContractor && (
                      <div className="flex items-center gap-3 text-sm">
                        <Building2 className="w-4 h-4 text-accent-500 shrink-0" />
                        <div>
                          <p className="text-xs text-gray-500">Assigned Contractor</p>
                          <p className="font-medium text-gray-900 dark:text-white">{issue.assignedContractor}</p>
                        </div>
                      </div>
                    )}
                  </CardContent>
                </Card>
              </motion.div>

              {/* Timeline */}
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25 }}>
                <Card>
                  <CardHeader>
                    <CardTitle className="text-base">Status Timeline</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <Timeline entries={issue.timeline} />
                  </CardContent>
                </Card>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
}