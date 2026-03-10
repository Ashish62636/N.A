"use client";

import React, { useState } from "react";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import Sidebar from "@/components/admin/Sidebar";
import { UserRole } from "@/lib/auth/auth";

interface AdminLayoutClientProps {
    children: React.ReactNode;
    userRole: UserRole;
    userEmail: string;
}

export default function AdminLayoutClient({ children, userRole, userEmail }: AdminLayoutClientProps) {
    const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

    return (
        <div className="flex min-h-screen bg-slate-950">
            <Sidebar
                userRole={userRole}
                userEmail={userEmail}
                collapsed={sidebarCollapsed}
                onToggle={() => setSidebarCollapsed(!sidebarCollapsed)}
            />
            <main className="flex-1 overflow-auto">
                <div className="p-6 lg:p-8">{children}</div>
            </main>
        </div>
    );
}
