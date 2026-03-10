"use client";

import React, { useState, Suspense } from "react";
import { signIn } from "next-auth/react";
import { useSearchParams } from "next/navigation";
import { Users, MessageSquare, Calendar, ArrowRight, Loader2, Sparkles } from "lucide-react";
import Link from "next/link";

function SignInForm() {
    const [isLoading, setIsLoading] = useState(false);
    const searchParams = useSearchParams();
    const callbackUrl = searchParams.get("callbackUrl") || "/community";

    const handleLogin = async () => {
        setIsLoading(true);
        await signIn("auth0", { callbackUrl });
    };

    return (
        <>
            {/* Benefits Grid */}
            <div className="grid gap-4 mb-8">
                <div className="flex items-start gap-4 p-4 bg-white/5 rounded-xl border border-white/10">
                    <div className="w-10 h-10 rounded-lg bg-indigo-500/20 flex items-center justify-center shrink-0">
                        <MessageSquare className="w-5 h-5 text-indigo-400" />
                    </div>
                    <div>
                        <h3 className="font-semibold text-white mb-1">Join Discussions</h3>
                        <p className="text-sm text-gray-400">Engage with students and faculty on AI, robotics, and more.</p>
                    </div>
                </div>
                <div className="flex items-start gap-4 p-4 bg-white/5 rounded-xl border border-white/10">
                    <div className="w-10 h-10 rounded-lg bg-emerald-500/20 flex items-center justify-center shrink-0">
                        <Users className="w-5 h-5 text-emerald-400" />
                    </div>
                    <div>
                        <h3 className="font-semibold text-white mb-1">Network & Collaborate</h3>
                        <p className="text-sm text-gray-400">Connect with like-minded learners and industry experts.</p>
                    </div>
                </div>
                <div className="flex items-start gap-4 p-4 bg-white/5 rounded-xl border border-white/10">
                    <div className="w-10 h-10 rounded-lg bg-amber-500/20 flex items-center justify-center shrink-0">
                        <Calendar className="w-5 h-5 text-amber-400" />
                    </div>
                    <div>
                        <h3 className="font-semibold text-white mb-1">Exclusive Events</h3>
                        <p className="text-sm text-gray-400">Get access to webinars, workshops, and community meetups.</p>
                    </div>
                </div>
            </div>

            {/* Sign In Button */}
            <button
                onClick={handleLogin}
                disabled={isLoading}
                className="w-full flex items-center justify-center gap-3 bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-400 hover:to-purple-500 text-white font-semibold py-4 px-6 rounded-xl transition-all hover:scale-[1.02] disabled:opacity-50 disabled:hover:scale-100 shadow-lg shadow-indigo-500/25"
            >
                {isLoading ? (
                    <>
                        <Loader2 className="w-5 h-5 animate-spin" />
                        Signing in...
                    </>
                ) : (
                    <>
                        <Sparkles className="w-5 h-5" />
                        Join the Community
                        <ArrowRight className="w-5 h-5" />
                    </>
                )}
            </button>

            <p className="mt-4 text-center text-sm text-gray-500">
                Already a member? You&apos;ll be signed in automatically.
            </p>
        </>
    );
}

function SignInFormFallback() {
    return (
        <div className="space-y-4">
            {[1, 2, 3].map((i) => (
                <div key={i} className="h-20 bg-white/5 rounded-xl animate-pulse" />
            ))}
            <div className="h-14 bg-indigo-500/20 rounded-xl animate-pulse" />
        </div>
    );
}

export default function CommunitySignInPage() {
    return (
        <div className="min-h-screen bg-[#0B0E14] flex items-center justify-center p-4">
            <div className="w-full max-w-md">
                {/* Header */}
                <div className="text-center mb-8">
                    <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br from-indigo-500 to-purple-600 mb-4">
                        <Users className="w-8 h-8 text-white" />
                    </div>
                    <h1 className="text-3xl font-bold text-white mb-2">Join Our Community</h1>
                    <p className="text-gray-400">Sign in to access discussions, events, and connect with peers.</p>
                </div>

                {/* Sign In Form with Suspense */}
                <div className="bg-[#151921] border border-white/10 rounded-2xl p-6">
                    <Suspense fallback={<SignInFormFallback />}>
                        <SignInForm />
                    </Suspense>
                </div>

                {/* Back Link */}
                <div className="mt-6 text-center">
                    <Link
                        href="/"
                        className="text-sm text-gray-400 hover:text-indigo-400 transition-colors"
                    >
                        ← Back to website
                    </Link>
                </div>
            </div>
        </div>
    );
}
