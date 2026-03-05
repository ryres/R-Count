"use client";

import { useState, useEffect } from "react";
import { useRouter, usePathname } from "next/navigation";
import {
    Users,
    Database,
    LogOut,
    LayoutDashboard,
    Menu,
    X,
    Calculator,
    Upload,
    BarChart3,
    ChevronRight
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { Toaster } from "@/components/ui/custom-toaster";
import { DashboardSidebar } from "@/components/dashboard-sidebar";

export function DashboardShell({ children }) {
    const [isSidebarOpen, setIsSidebarOpen] = useState(false);
    const [userRole, setUserRole] = useState("user");
    const [userName, setUserName] = useState("Researcher Pro");
    const [isMounted, setIsMounted] = useState(false);
    const pathname = usePathname();
    const router = useRouter();

    useEffect(() => {
        setIsMounted(true);
        const role = sessionStorage.getItem("userRole") || "user";
        const name = sessionStorage.getItem("userName") || "Researcher Pro";
        setUserRole(role);
        setUserName(name);

        // Auto close sidebar on desktop if screen is large enough
        const handleResize = () => {
            if (window.innerWidth >= 1024) {
                setIsSidebarOpen(false);
            }
        };
        window.addEventListener("resize", handleResize);
        return () => window.removeEventListener("resize", handleResize);
    }, []);

    if (!isMounted) return null;

    const handleLogout = () => {
        sessionStorage.removeItem("userRole");
        if (typeof window !== 'undefined') window.document.cookie = "auth_session=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;";
        router.push("/login");
    };

    const menuItems = [
        { name: "Overview", icon: LayoutDashboard, path: "/dashboard", role: ["user", "administrator"] },
        { name: "Pengguna", icon: Users, path: "/dashboard/pengguna", role: ["administrator"] },
        {
            name: "Data",
            icon: Database,
            path: "/dashboard/data",
            role: ["user", "administrator"],
            subItems: [
                { name: "Hitung Data", icon: Calculator, path: "/dashboard/data/hitung" },
                { name: "Upload Data", icon: Upload, path: "/dashboard/data/upload" },
            ]
        },
        {
            name: "Log Out",
            icon: LogOut,
            path: "/logout",
            role: ["user", "administrator"],
            onClick: handleLogout,
            className: "text-red-500 hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-950/20"
        },
    ];

    const filteredMenu = menuItems.filter(item => item.role.includes(userRole));

    return (
        <div className="flex h-screen bg-slate-50 dark:bg-slate-950 transition-colors duration-300">
            {/* Mobile Sidebar Overlay */}
            {isSidebarOpen && (
                <div
                    className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-40 lg:hidden transition-all duration-300"
                    onClick={() => setIsSidebarOpen(false)}
                />
            )}

            {/* Sidebar Component */}
            <DashboardSidebar
                items={filteredMenu}
                userRole={userRole}
                userName={userName}
                isOpen={isSidebarOpen}
                onClose={() => setIsSidebarOpen(false)}
            />

            {/* Main Content Area */}
            <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
                {/* Header Mobile Only */}
                <header className="lg:hidden flex items-center justify-between px-6 py-4 bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 z-30">
                    <div className="flex items-center gap-2">
                        <BarChart3 className="h-6 w-6 text-indigo-600" />
                        <span className="text-xl font-black tracking-tighter">R-COUNT</span>
                    </div>
                    <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => setIsSidebarOpen(true)}
                        className="cursor-pointer"
                    >
                        <Menu className="h-6 w-6" />
                    </Button>
                </header>

                {/* Content Page */}
                <main className="flex-1 overflow-y-auto p-4 md:p-8 lg:p-10 bg-slate-50/50 dark:bg-slate-950/50">
                    <div className="max-w-7xl mx-auto space-y-8 animate-in fade-in slide-in-from-bottom-2 duration-500">
                        {/* Dynamic Page Header */}
                        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-2">
                            <div className="space-y-1">
                                <h1 className="text-2xl md:text-3xl lg:text-4xl font-black tracking-tight text-slate-900 dark:text-white">
                                    {pathname.split('/').pop() === 'dashboard' ? 'Overview' : (pathname.split('/').pop().charAt(0).toUpperCase() + pathname.split('/').pop().slice(1))}
                                </h1>
                                <p className="text-xs md:text-sm font-medium text-slate-500 flex items-center gap-2">
                                    <ChevronRight className="h-3 w-3" /> Dashboard / {pathname.split('/').slice(2).join(' / ')}
                                </p>
                            </div>
                        </div>

                        {/* The Page Content */}
                        <div className="min-h-0">
                            {children}
                        </div>
                    </div>
                </main>
            </div>

            {/* Toaster for global notifications */}
            <Toaster />
        </div>
    );
}
