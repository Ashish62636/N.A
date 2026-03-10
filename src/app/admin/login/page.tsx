"use client";

import React, { useState, Suspense } from "react";
import { signIn } from "next-auth/react";
import { useSearchParams } from "next/navigation";
import { Lock, Mail, ArrowRight, Loader2 } from "lucide-react";

function LoginForm() {
    const [isLoading, setIsLoading] = useState(false);
    const searchParams = useSearchParams();
    const callbackUrl = searchParams.get("callbackUrl") || "/admin";
    const error = searchParams.get("error");

    const handleLogin = async () => {
        setIsLoading(true);
        await signIn("auth0", { callbackUrl });
    };

    return (
        <>
            {/* Error Message */}
            {error && (
                <div className="mb-6 p-4 rounded-lg bg-red-500/10 border border-red-500/20 text-red-400 text-sm">
                    {error === "AccessDenied"
                        ? "You don't have permission to access this area."
                        : "An error occurred during sign in. Please try again."}
                </div>
            )}

            {/* Login Card */}
            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-8">
                <button
                    onClick={handleLogin}
                    disabled={isLoading}
                    className="w-full flex items-center justify-center gap-3 bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white font-semibold py-4 px-6 rounded-xl transition-all hover:scale-[1.02] disabled:opacity-50 disabled:hover:scale-100"
                >
                    {isLoading ? (
                        <>
                            <Loader2 className="w-5 h-5 animate-spin" />
                            Signing in...
                        </>
                    ) : (
                        <>
                            <Mail className="w-5 h-5" />
                            Continue with Auth0
                            <ArrowRight className="w-5 h-5" />
                        </>
                    )}
                </button>

                <p className="mt-6 text-center text-sm text-slate-500">
                    Only authorized personnel can access this area.
                </p>
            </div>
        </>
    );
}

function LoginFormFallback() {
    return (
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-8">
            <div className="w-full flex items-center justify-center gap-3 bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-semibold py-4 px-6 rounded-xl opacity-50">
                <Loader2 className="w-5 h-5 animate-spin" />
                Loading...
            </div>
        </div>
    );
}

export default function AdminLoginPage() {
    return (
        <div className="min-h-screen bg-slate-950 flex items-center justify-center p-4">
            <div className="w-full max-w-md">
                {/* Header */}
                <div className="text-center mb-8">
                    <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br from-cyan-500 to-blue-600 mb-4">
                        <Lock className="w-8 h-8 text-white" />
                    </div>
                    <h1 className="text-3xl font-bold text-white mb-2">Admin Login</h1>
                    <p className="text-slate-400">Sign in to access the admin panel</p>
                </div>

                {/* Login Form with Suspense */}
                <Suspense fallback={<LoginFormFallback />}>
                    <LoginForm />
                </Suspense>

                {/* Back Link */}
                <div className="mt-6 text-center">
                    <a
                        href="/"
                        className="text-sm text-slate-400 hover:text-cyan-400 transition-colors"
                    >
                        ← Back to website
                    </a>
                </div>
            </div>
        </div>
    );
}
