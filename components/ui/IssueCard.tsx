"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { MapPin, Clock, User, ArrowRight } from "lucide-react";
import { Card, CardContent } from "./card";
import { StatusBadge } from "./StatusBadge";
import { Badge } from "./badge";
import { formatDate, getCategoryColor } from "@/lib/utils";
import { Issue } from "@/types";

interface IssueCardProps {
  issue: Issue;
  index?: number;
}

export function IssueCard({ issue, index = 0 }: IssueCardProps) {
  const categoryColor = getCategoryColor(issue.category);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay: index * 0.05 }}
    >
      <Link href={`/issues/${issue.id}`}>
        <Card className="hover:shadow-lg hover:border-primary-200 dark:hover:border-primary-800 transition-all duration-300 group cursor-pointer overflow-hidden">
          <CardContent className="p-5">
            <div className="flex items-start gap-4">
              {/* Category indicator */}
              <div
                className="w-1 h-full absolute left-0 top-0 rounded-l-xl"
                style={{ backgroundColor: categoryColor }}
              />
              
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-2 flex-wrap">
                  <Badge variant="outline" className="text-xs">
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
                    className="text-xs"
                  >
                    {issue.severity}
                  </Badge>
                </div>

                <h3 className="font-semibold text-gray-900 dark:text-white mb-1 group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors capitalize">
                  {issue.category.replace(/_/g, " ")}
                </h3>
                <p className="text-sm text-gray-600 dark:text-gray-400 line-clamp-2 mb-3">
                  {issue.description}
                </p>

                <div className="flex items-center gap-4 text-xs text-gray-500 dark:text-gray-400">
                  <span className="flex items-center gap-1">
                    <MapPin className="w-3 h-3" />
                    {issue.address.split(",")[0]}
                  </span>
                  <span className="flex items-center gap-1">
                    <User className="w-3 h-3" />
                    {issue.submittedBy}
                  </span>
                  <span className="flex items-center gap-1">
                    <Clock className="w-3 h-3" />
                    {formatDate(issue.submittedAt)}
                  </span>
                </div>
              </div>

              <ArrowRight className="w-5 h-5 text-gray-400 group-hover:text-primary-500 group-hover:translate-x-1 transition-all shrink-0" />
            </div>
          </CardContent>
        </Card>
      </Link>
    </motion.div>
  );
}