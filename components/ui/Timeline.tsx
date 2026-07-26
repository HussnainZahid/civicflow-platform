"use client";

import { motion } from "framer-motion";
import { CheckCircle2, Clock, Circle } from "lucide-react";
import { cn, formatDate } from "@/lib/utils";
import { TimelineEntry } from "@/types";

interface TimelineProps {
  entries: TimelineEntry[];
}

export function Timeline({ entries }: TimelineProps) {
  return (
    <div className="space-y-0">
      {entries.map((entry, index) => {
        const isLast = index === entries.length - 1;
        const isCurrent = index === entries.length - 1;

        return (
          <motion.div
            key={entry.id}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.1 }}
            className="flex gap-4"
          >
            {/* Line and dot */}
            <div className="flex flex-col items-center">
              <div
                className={cn(
                  "w-8 h-8 rounded-full flex items-center justify-center shrink-0",
                  isCurrent
                    ? "bg-primary-100 dark:bg-primary-900/30"
                    : "bg-gray-100 dark:bg-gray-800"
                )}
              >
                {isCurrent ? (
                  <Clock className="w-4 h-4 text-primary-600 dark:text-primary-400" />
                ) : (
                  <CheckCircle2 className="w-4 h-4 text-green-600" />
                )}
              </div>
              {!isLast && (
                <div className="w-0.5 h-full min-h-[40px] bg-gray-200 dark:bg-gray-700" />
              )}
            </div>

            {/* Content */}
            <div className={cn("pb-8", isLast && "pb-0")}>
              <p className="text-sm font-medium text-gray-900 dark:text-white">
                {entry.description}
              </p>
              <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                {formatDate(entry.timestamp)} • by {entry.updatedBy}
              </p>
            </div>
          </motion.div>
        );
      })}
    </div>
  );
}