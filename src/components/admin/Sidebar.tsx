"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
    LayoutDashboard,
    Newspaper,
    GraduationCap,
    Users,
    Shield,
    LogOut,
    ChevronLeft,
    Menu,
    MessageSquare,
    Compass,
} from "lucide-react";
import { signOut } from "next-auth/react";
import { UserRole } from "@/lib/auth/auth";

interface SidebarProps {
    userRole: UserRole;
    userEmail: string;
    collapsed?: boolean;
    onToggle?: () => void;
}

interface NavItem {
    label: string;
    href: string;
    icon: React.ReactNode;
    requiredRole: UserRole;
}

const navItems: NavItem[] = [
    {
        label: "Dashboard",
        href: "/admin",
        icon: <LayoutDashboard className="w-5 h-5" />,
        requiredRole: "viewer",
    },
    {
        label: "Inquiries",
        href: "/admin/inquiries",
        icon: <MessageSquare className="w-5 h-5" />,
        requiredRole: "viewer",
    },
    {
        label: "News",
        href: "/admin/news",
        icon: <Newspaper className="w-5 h-5" />,
        requiredRole: "viewer",
    },
    {
        label: "Discussions",
        href: "/admin/discussions",
        icon: <MessageSquare className="w-5 h-5" />,
        requiredRole: "editor",
    },
    {
        label: "Courses",
        href: "/admin/courses",
        icon: <GraduationCap className="w-5 h-5" />,
        requiredRole: "viewer",
    },
    {
        label: "Learning Paths",
        href: "/admin/learning-paths",
        icon: <Compass className="w-5 h-5" />,
        requiredRole: "editor",
    },
    {
        label: "Faculty",
        href: "/admin/faculty",
        icon: <Users className="w-5 h-5" />,
        requiredRole: "viewer",
    },
    {
        label: "Users",
        href: "/admin/users",
        icon: <Shield className="w-5 h-5" />,
        requiredRole: "super_admin",
    },
];

const roleHierarchy: Record<UserRole, number> = {
    super_admin: 4,
    content_admin: 3,
    editor: 2,
    viewer: 1,
};

function hasAccess(userRole: UserRole, requiredRole: UserRole): boolean {
    return roleHierarchy[userRole] >= roleHierarchy[requiredRole];
}

export default function Sidebar({ userRole, userEmail, collapsed = false, onToggle }: SidebarProps) {
    const pathname = usePathname();

    const filteredItems = navItems.filter((item) => hasAccess(userRole, item.requiredRole));

    const handleLogout = () => {
        signOut({ callbackUrl: "/admin/login" });
    };

    return (
        <aside
            className={`flex flex-col bg-slate-900 border-r border-slate-800 h-screen transition-all duration-300 ${collapsed ? "w-16" : "w-64"
                }`}
        >
            {/* Header */}
            <div className="flex items-center justify-between p-4 border-b border-slate-800">
                {!collapsed && (
                    <span className="text-lg font-bold text-white">Admin Panel</span>
                )}
                <button
                    onClick={onToggle}
                    className="p-2 rounded-lg hover:bg-slate-800 text-slate-400 hover:text-white transition-colors"
                    aria-label="Toggle sidebar"
                >
                    {collapsed ? <Menu className="w-5 h-5" /> : <ChevronLeft className="w-5 h-5" />}
                </button>
            </div>

            {/* Navigation */}
            <nav className="flex-1 p-4 space-y-1 overflow-y-auto">
                {filteredItems.map((item) => {
                    const isActive = pathname === item.href || (item.href !== "/admin" && pathname.startsWith(item.href));
                    return (
                        <Link
                            key={item.href}
                            href={item.href}
                            className={`flex items-center gap-3 px-3 py-2.5 rounded-lg transition-colors ${isActive
                                ? "bg-cyan-600 text-white"
                                : "text-slate-400 hover:bg-slate-800 hover:text-white"
                                }`}
                            title={collapsed ? item.label : undefined}
                        >
                            {item.icon}
                            {!collapsed && <span className="font-medium">{item.label}</span>}
                        </Link>
                    );
                })}
            </nav>

            {/* User Section */}
            <div className="p-4 border-t border-slate-800">
                {!collapsed && (
                    <div className="mb-3">
                        <p className="text-sm text-slate-400 truncate">{userEmail}</p>
                        <p className="text-xs text-cyan-400 capitalize">{userRole.replace("_", " ")}</p>
                    </div>
                )}
                <button
                    onClick={handleLogout}
                    className={`flex items-center gap-3 w-full px-3 py-2.5 rounded-lg text-slate-400 hover:bg-red-500/10 hover:text-red-400 transition-colors ${collapsed ? "justify-center" : ""
                        }`}
                    title={collapsed ? "Logout" : undefined}
                >
                    <LogOut className="w-5 h-5" />
                    {!collapsed && <span className="font-medium">Logout</span>}
                </button>
            </div>
        </aside>
    );
}
