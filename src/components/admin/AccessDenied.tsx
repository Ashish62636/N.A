"use client";

import { signOut } from "next-auth/react";
import { ShieldX, LogOut, ArrowLeft } from "lucide-react";

interface AccessDeniedProps {
    userEmail: string;
}

export default function AccessDenied({ userEmail }: AccessDeniedProps) {
    const handleLogout = () => {
        signOut({ callbackUrl: "/admin/login" });
    };

    return (
        <div className="min-h-screen bg-slate-950 flex items-center justify-center p-4">
            <div className="w-full max-w-md text-center">
                {/* Icon */}
                <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-red-500/10 border border-red-500/20 mb-6">
                    <ShieldX className="w-10 h-10 text-red-400" />
                </div>

                {/* Title */}
                <h1 className="text-3xl font-bold text-white mb-2">Access Denied</h1>
                <p className="text-slate-400 mb-6">
                    You don&apos;t have permission to access the admin panel.
                </p>

                {/* Info Card */}
                <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 mb-6">
                    <p className="text-sm text-slate-400 mb-4">
                        Logged in as: <span className="text-white font-medium">{userEmail}</span>
                    </p>
                    <p className="text-sm text-slate-500">
                        Contact a super administrator to get access to the admin panel.
                    </p>
                </div>

                {/* Actions */}
                <div className="flex flex-col sm:flex-row gap-3 justify-center">
                    <a
                        href="/"
                        className="flex items-center justify-center gap-2 px-6 py-3 rounded-xl border border-slate-700 text-slate-300 hover:bg-slate-800 transition-colors"
                    >
                        <ArrowLeft className="w-4 h-4" />
                        Back to Website
                    </a>
                    <button
                        onClick={handleLogout}
                        className="flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-red-600 hover:bg-red-500 text-white font-medium transition-colors"
                    >
                        <LogOut className="w-4 h-4" />
                        Logout
                    </button>
                </div>
            </div>
        </div>
    );
}
