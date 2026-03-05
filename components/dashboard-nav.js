"use client";

import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { ChevronRight } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";

export function DashboardNav({ items, userRole, onNavClick }) {
    const pathname = usePathname();
    const isActive = (path) => pathname === path || (path !== "/dashboard" && pathname.startsWith(path));

    return (
        <nav className="flex-1 overflow-y-auto px-4 py-6 space-y-1">
            {items.map((item) => (
                <div key={item.path} className="space-y-1">
                    {item.onClick ? (
                        <Button
                            variant="ghost"
                            onClick={item.onClick}
                            className={cn(
                                "w-full justify-start gap-3 h-12 font-bold cursor-pointer rounded-xl px-4 transition-all",
                                item.className
                            )}
                        >
                            <item.icon className="h-5 w-5" />
                            {item.name}
                        </Button>
                    ) : (
                        <Link href={item.path} onClick={onNavClick}>
                            <Button
                                variant="ghost"
                                className={cn(
                                    "w-full justify-start gap-3 h-12 font-bold group cursor-pointer transition-all px-4 rounded-xl",
                                    isActive(item.path)
                                        ? "bg-indigo-600 text-white shadow-lg shadow-indigo-600/30 hover:bg-indigo-700 hover:text-white"
                                        : "text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800"
                                )}
                            >
                                <item.icon className={cn("h-5 w-5", isActive(item.path) ? "text-white" : "opacity-60")} />
                                {item.name}
                                {item.subItems && (
                                    <ChevronRight className={cn(
                                        "h-3 w-3 ml-auto opacity-40 transition-transform",
                                        isActive(item.path) && "rotate-90"
                                    )} />
                                )}
                            </Button>
                        </Link>
                    )}

                    {item.subItems && isActive(item.path) && (
                        <div className="mt-1 ml-4 border-l-2 border-slate-100 dark:border-slate-800 pl-4 space-y-1 flex flex-col">
                            {item.subItems.map((sub) => (
                                <Link key={sub.path} href={sub.path} onClick={onNavClick}>
                                    <Button
                                        variant="ghost"
                                        className={cn(
                                            "w-full justify-start h-10 text-xs font-bold cursor-pointer rounded-lg px-3",
                                            pathname === sub.path
                                                ? "text-indigo-600 dark:text-indigo-400 bg-indigo-50/50 dark:bg-indigo-900/20"
                                                : "text-slate-500 hover:bg-slate-50 dark:hover:bg-slate-800/50"
                                        )}
                                    >
                                        <sub.icon className="h-3.5 w-3.5 mr-2 opacity-60" />
                                        {sub.name}
                                    </Button>
                                </Link>
                            ))}
                        </div>
                    )}
                </div>
            ))}
        </nav>
    );
}
