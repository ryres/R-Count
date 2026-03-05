"use client";

import { cn } from "@/lib/utils";
import { BarChart3, User as UserIcon } from "lucide-react";
import { ThemeToggle } from "@/components/theme-toggle";
import { DashboardNav } from "./dashboard-nav";
import Link from "next/link";

export function DashboardSidebar({ items, userRole, userName, isOpen, onClose }) {
    return (
        <aside className={cn(
            "fixed inset-y-0 left-0 z-50 w-72 bg-white dark:bg-slate-900 border-r border-slate-200 dark:border-slate-800 transition-transform duration-300 ease-in-out lg:relative lg:translate-x-0",
            isOpen ? "translate-x-0" : "-translate-x-full"
        )}>
            <div className="flex flex-col h-full">
                {/* Logo Section */}
                <div className="p-8 pb-4 border-b border-slate-100 dark:border-slate-800/50">
                    <Link href="/" className="flex items-center gap-3 group/logo cursor-pointer">
                        <div className="p-2 bg-indigo-600 rounded-xl shadow-lg shadow-indigo-600/30 group-hover/logo:scale-110 transition-transform">
                            <BarChart3 className="h-6 w-6 text-white" />
                        </div>
                        <span className="text-2xl font-black tracking-tighter text-slate-900 dark:text-white">R-COUNT</span>
                    </Link>
                </div>

                {/* Profile Section */}
                <div className="p-6 border-b border-slate-100 dark:border-slate-800/50 bg-slate-50/50 dark:bg-slate-800/20">
                    <div className="flex items-center gap-3">
                        <div className="h-10 w-10 rounded-full bg-indigo-100 dark:bg-indigo-900/40 flex items-center justify-center border-2 border-indigo-500/20 shadow-inner">
                            <UserIcon className="h-5 w-5 text-indigo-600 dark:text-indigo-400" />
                        </div>
                        <div className="min-w-0">
                            <p className="text-sm font-black text-slate-900 dark:text-white truncate">{userName}</p>
                            <p className="text-[10px] font-bold text-indigo-600 uppercase tracking-widest">{userRole}</p>
                        </div>
                    </div>
                </div>

                {/* Navigation Section */}
                <DashboardNav
                    items={items}
                    userRole={userRole}
                    onNavClick={onClose}
                />

                {/* Bottom Bar */}
                <div className="p-6 border-t border-slate-100 dark:border-slate-800 mt-auto">
                    <div className="flex items-center justify-between px-2 bg-slate-50 dark:bg-slate-800/40 p-2 rounded-xl border border-slate-100 dark:border-slate-800">
                        <div className="flex items-center gap-2">
                            <div className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
                            <span className="text-[10px] font-bold tracking-widest text-slate-500 uppercase">Live</span>
                        </div>
                        <ThemeToggle />
                    </div>
                </div>
            </div>
        </aside>
    );
}
