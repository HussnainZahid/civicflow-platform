"use client";

import { motion } from "framer-motion";
import { DollarSign, TrendingUp, TrendingDown, PieChart, BarChart3 } from "lucide-react";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useAuth } from "@/lib/auth";

const budgetCategories = [
    { category: "Sanitation", allocated: 50000000, spent: 38000000, remaining: 12000000 },
    { category: "Roads & Infrastructure", allocated: 75000000, spent: 55000000, remaining: 20000000 },
    { category: "Water & Sewerage", allocated: 45000000, spent: 32000000, remaining: 13000000 },
    { category: "Electricity", allocated: 35000000, spent: 28000000, remaining: 7000000 },
    { category: "Parks & Recreation", allocated: 25000000, spent: 15000000, remaining: 10000000 },
    { category: "Traffic Management", allocated: 20000000, spent: 12000000, remaining: 8000000 },
];

const monthlySpending = [
    { month: "Jul", amount: 15000000 },
    { month: "Aug", amount: 18000000 },
    { month: "Sep", amount: 16000000 },
    { month: "Oct", amount: 22000000 },
    { month: "Nov", amount: 25000000 },
    { month: "Dec", amount: 28000000 },
    { month: "Jan", amount: 30000000 },
];

export default function MayorBudgetPage() {
    const { user } = useAuth();

    const totalAllocated = budgetCategories.reduce((sum, c) => sum + c.allocated, 0);
    const totalSpent = budgetCategories.reduce((sum, c) => sum + c.spent, 0);
    const totalRemaining = totalAllocated - totalSpent;
    const maxSpending = Math.max(...monthlySpending.map(m => m.amount));

    const formatCurrency = (amount: number) => {
        return `PKR ${(amount / 1000000).toFixed(1)}M`;
    };

    return (
        <DashboardLayout role="mayor" title="Budget">
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
                <h1 className="text-2xl font-bold text-gray-900 dark:text-white font-[family-name:var(--font-jakarta)]">
                    Budget Overview
                </h1>
                <p className="text-gray-600 dark:text-gray-400 mt-1">
                    Financial management and budget allocation
                </p>
            </motion.div>

            {/* Summary Stats */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
                <Card>
                    <CardContent className="p-6">
                        <div className="flex items-center gap-4">
                            <div className="w-12 h-12 bg-primary-100 dark:bg-primary-900/30 rounded-xl flex items-center justify-center">
                                <DollarSign className="w-6 h-6 text-primary-600" />
                            </div>
                            <div>
                                <p className="text-sm text-gray-500">Total Allocated</p>
                                <p className="text-2xl font-bold text-gray-900 dark:text-white">{formatCurrency(totalAllocated)}</p>
                            </div>
                        </div>
                    </CardContent>
                </Card>
                <Card>
                    <CardContent className="p-6">
                        <div className="flex items-center gap-4">
                            <div className="w-12 h-12 bg-red-100 dark:bg-red-900/30 rounded-xl flex items-center justify-center">
                                <TrendingDown className="w-6 h-6 text-red-600" />
                            </div>
                            <div>
                                <p className="text-sm text-gray-500">Total Spent</p>
                                <p className="text-2xl font-bold text-gray-900 dark:text-white">{formatCurrency(totalSpent)}</p>
                            </div>
                        </div>
                    </CardContent>
                </Card>
                <Card>
                    <CardContent className="p-6">
                        <div className="flex items-center gap-4">
                            <div className="w-12 h-12 bg-green-100 dark:bg-green-900/30 rounded-xl flex items-center justify-center">
                                <TrendingUp className="w-6 h-6 text-green-600" />
                            </div>
                            <div>
                                <p className="text-sm text-gray-500">Remaining</p>
                                <p className="text-2xl font-bold text-gray-900 dark:text-white">{formatCurrency(totalRemaining)}</p>
                            </div>
                        </div>
                    </CardContent>
                </Card>
            </div>

            <div className="grid lg:grid-cols-2 gap-6 mb-6">
                {/* Monthly Spending */}
                <Card>
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                            <BarChart3 className="w-5 h-5" />
                            Monthly Spending Trend
                        </CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="space-y-4">
                            {monthlySpending.map((data, index) => (
                                <div key={data.month}>
                                    <div className="flex justify-between text-sm mb-1">
                                        <span className="font-medium text-gray-700 dark:text-gray-300">{data.month}</span>
                                        <span className="text-gray-900 dark:text-white">{formatCurrency(data.amount)}</span>
                                    </div>
                                    <div className="h-8 bg-gray-100 dark:bg-gray-800 rounded-lg overflow-hidden">
                                        <motion.div
                                            initial={{ width: 0 }}
                                            animate={{ width: `${(data.amount / maxSpending) * 100}%` }}
                                            transition={{ duration: 0.8, delay: index * 0.1 }}
                                            className="h-full bg-gradient-to-r from-primary-500 to-primary-400 rounded-lg"
                                        />
                                    </div>
                                </div>
                            ))}
                        </div>
                    </CardContent>
                </Card>

                {/* Budget Utilization */}
                <Card>
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                            <PieChart className="w-5 h-5" />
                            Budget Utilization
                        </CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="text-center mb-6">
                            <div className="relative w-32 h-32 mx-auto mb-4">
                                <svg className="w-full h-full" viewBox="0 0 100 100">
                                    <circle cx="50" cy="50" r="40" fill="none" stroke="currentColor" strokeWidth="8" className="text-gray-200 dark:text-gray-700" />
                                    <motion.circle
                                        cx="50" cy="50" r="40" fill="none" stroke="currentColor" strokeWidth="8"
                                        strokeLinecap="round"
                                        strokeDasharray={`${(totalSpent / totalAllocated) * 251.2} 251.2`}
                                        className="text-primary-500"
                                        initial={{ strokeDasharray: "0 251.2" }}
                                        animate={{ strokeDasharray: `${(totalSpent / totalAllocated) * 251.2} 251.2` }}
                                        transition={{ duration: 1.5 }}
                                        transform="rotate(-90 50 50)"
                                    />
                                </svg>
                                <div className="absolute inset-0 flex items-center justify-center">
                                    <span className="text-2xl font-bold text-gray-900 dark:text-white">
                                        {((totalSpent / totalAllocated) * 100).toFixed(0)}%
                                    </span>
                                </div>
                            </div>
                            <p className="text-sm text-gray-600 dark:text-gray-400">Overall Budget Utilization</p>
                        </div>
                    </CardContent>
                </Card>
            </div>

            {/* Budget by Category */}
            <Card>
                <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                        <DollarSign className="w-5 h-5" />
                        Budget Allocation by Department
                    </CardTitle>
                </CardHeader>
                <CardContent>
                    <div className="space-y-4">
                        {budgetCategories.map((category, index) => {
                            const utilization = (category.spent / category.allocated) * 100;
                            return (
                                <motion.div
                                    key={category.category}
                                    initial={{ opacity: 0, x: -20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ delay: index * 0.1 }}
                                    className="p-4 bg-gray-50 dark:bg-gray-800/50 rounded-xl"
                                >
                                    <div className="flex items-center justify-between mb-2">
                                        <h3 className="font-semibold text-gray-900 dark:text-white">{category.category}</h3>
                                        <Badge variant={utilization >= 80 ? "warning" : "success"}>
                                            {utilization.toFixed(0)}% utilized
                                        </Badge>
                                    </div>
                                    <div className="grid grid-cols-3 gap-4 mb-3">
                                        <div>
                                            <p className="text-xs text-gray-500">Allocated</p>
                                            <p className="text-sm font-semibold text-gray-900 dark:text-white">{formatCurrency(category.allocated)}</p>
                                        </div>
                                        <div>
                                            <p className="text-xs text-gray-500">Spent</p>
                                            <p className="text-sm font-semibold text-red-600">{formatCurrency(category.spent)}</p>
                                        </div>
                                        <div>
                                            <p className="text-xs text-gray-500">Remaining</p>
                                            <p className="text-sm font-semibold text-green-600">{formatCurrency(category.remaining)}</p>
                                        </div>
                                    </div>
                                    <div className="h-2 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
                                        <motion.div
                                            initial={{ width: 0 }}
                                            animate={{ width: `${utilization}%` }}
                                            transition={{ duration: 0.8, delay: index * 0.1 }}
                                            className={`h-full rounded-full ${utilization >= 80 ? "bg-red-500" :
                                                    utilization >= 60 ? "bg-yellow-500" : "bg-green-500"
                                                }`}
                                        />
                                    </div>
                                </motion.div>
                            );
                        })}
                    </div>
                </CardContent>
            </Card>
        </DashboardLayout>
    );
}