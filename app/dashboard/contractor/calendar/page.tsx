"use client";

import { motion } from "framer-motion";
import { Calendar, Clock, MapPin, Briefcase } from "lucide-react";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useAuth } from "@/lib/auth";

// Define the structure of a task in the schedule
interface ScheduleTask {
  time: string;
  task: string;
  type: "work" | "inspection" | "meeting" | "other";
}

// Define the scheduleData object with a Record type to allow string indexing
const scheduleData: Record<string, ScheduleTask[]> = {
  "2024-01-15": [{ time: "09:00", task: "Garbage Collection - Circular Road", type: "work" }],
  "2024-01-16": [{ time: "10:00", task: "Road Inspection - University Road", type: "inspection" }],
  "2024-01-17": [],
  "2024-01-18": [{ time: "14:00", task: "Sewerage Clearing - Satellite Town", type: "work" }],
  "2024-01-19": [{ time: "11:00", task: "Team Meeting", type: "meeting" }],
  "2024-01-20": [{ time: "09:00", task: "Street Lights Repair - Model Town", type: "work" }],
  "2024-01-21": [],
};

const weekDays = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
const dates = [15, 16, 17, 18, 19, 20, 21];

export default function ContractorCalendarPage() {
  const { user } = useAuth();

  const getTypeColor = (type: string) => {
    switch (type) {
      case "work": return "bg-primary-100 text-primary-800 dark:bg-primary-900/30 dark:text-primary-400 border-primary-200";
      case "inspection": return "bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400 border-blue-200";
      case "meeting": return "bg-purple-100 text-purple-800 dark:bg-purple-900/30 dark:text-purple-400 border-purple-200";
      default: return "bg-gray-100 text-gray-800 dark:bg-gray-800 dark:text-gray-400 border-gray-200";
    }
  };

  return (
    <DashboardLayout role="contractor" title="Work Calendar">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white font-[family-name:var(--font-jakarta)]">
          Work Calendar
        </h1>
        <p className="text-gray-600 dark:text-gray-400 mt-1">
          Schedule and manage your work assignments
        </p>
      </motion.div>

      {/* Week View */}
      <Card className="mb-6">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Calendar className="w-5 h-5" />
            Week of January 15-21, 2024
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-7 gap-2">
            {weekDays.map((day, index) => {
              // Safely access the data using the Record type
              const dateKey = `2024-01-${dates[index]}`;
              const dayTasks = scheduleData[dateKey] || [];
              
              return (
                <div key={day} className="text-center">
                  <div className="text-xs font-medium text-gray-500 mb-2">{day}</div>
                  <div className={`p-3 rounded-lg border-2 ${
                    dayTasks.length > 0
                      ? "border-primary-200 dark:border-primary-800 bg-primary-50 dark:bg-primary-900/20"
                      : "border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800/50"
                  }`}>
                    <div className="text-2xl font-bold text-gray-900 dark:text-white mb-1">{dates[index]}</div>
                    <div className="text-xs text-gray-500">
                      {dayTasks.length} {dayTasks.length === 1 ? 'task' : 'tasks'}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </CardContent>
      </Card>

      {/* Daily Schedule */}
      <div className="space-y-4">
        {dates.map((date, index) => {
          const dateKey = `2024-01-${date}`;
          const tasks = scheduleData[dateKey] || [];
          return (
            <motion.div
              key={date}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <Card>
                <CardContent className="p-4">
                  <div className="flex items-center gap-4 mb-3">
                    <div className="w-12 h-12 bg-primary-100 dark:bg-primary-900/30 rounded-lg flex flex-col items-center justify-center">
                      <span className="text-xs text-gray-500">{weekDays[index]}</span>
                      <span className="text-lg font-bold text-primary-600">{date}</span>
                    </div>
                    <div className="flex-1">
                      <h3 className="font-semibold text-gray-900 dark:text-white">
                        {tasks.length > 0 ? `${tasks.length} Task${tasks.length > 1 ? "s" : ""} Scheduled` : "No Tasks"}
                      </h3>
                      <p className="text-sm text-gray-500">January {date}, 2024</p>
                    </div>
                  </div>
                  {tasks.length > 0 && (
                    <div className="space-y-2">
                      {/* Explicitly typed map parameters */}
                      {tasks.map((task: ScheduleTask, taskIndex: number) => (
                        <div
                          key={taskIndex}
                          className={`p-3 rounded-lg border ${getTypeColor(task.type)}`}
                        >
                          <div className="flex items-center gap-3">
                            <Clock className="w-4 h-4" />
                            <span className="text-sm font-medium">{task.time}</span>
                            <Briefcase className="w-4 h-4" />
                            <span className="text-sm flex-1">{task.task}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </CardContent>
              </Card>
            </motion.div>
          );
        })}
      </div>
    </DashboardLayout>
  );
}