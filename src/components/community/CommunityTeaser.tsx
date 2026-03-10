"use client";

import React from "react";
import { Users, MessageSquare, Calendar, Sparkles } from "lucide-react";
import Link from "next/link";

interface CommunityTeaserProps {
    children: React.ReactNode;
}

/**
 * CommunityTeaser - Overlay component for unauthenticated users
 * 
 * Shows a blurred preview of community content with a CTA to sign in.
 * This encourages sign-ups by showing what's available rather than a hard block.
 */
export default function CommunityTeaser({ children }: CommunityTeaserProps) {
    return (
        <div className="relative">
            {/* Blurred Content Preview */}
            <div className="blur-sm pointer-events-none select-none" aria-hidden="true">
                {children}
            </div>

            {/* Overlay with CTA */}
            <div className="absolute inset-0 bg-gradient-to-b from-[#0B0E14]/60 via-[#0B0E14]/80 to-[#0B0E14]/95 flex items-center justify-center">
                <div className="max-w-lg mx-4 text-center">
                    {/* Icon */}
                    <div className="inline-flex items-center justify-center w-20 h-20 rounded-2xl bg-gradient-to-br from-indigo-500 to-purple-600 mb-6 shadow-2xl shadow-indigo-500/30">
                        <Users className="w-10 h-10 text-white" />
                    </div>

                    {/* Title */}
                    <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
                        Join the Neo Community
                    </h2>
                    <p className="text-gray-400 mb-8 text-lg">
                        Sign in to access discussions, connect with peers, and stay updated on exclusive events.
                    </p>

                    {/* Benefits */}
                    <div className="flex flex-wrap justify-center gap-4 mb-8">
                        <div className="flex items-center gap-2 bg-white/5 px-4 py-2 rounded-full border border-white/10">
                            <MessageSquare className="w-4 h-4 text-indigo-400" />
                            <span className="text-sm text-gray-300">Discussions</span>
                        </div>
                        <div className="flex items-center gap-2 bg-white/5 px-4 py-2 rounded-full border border-white/10">
                            <Calendar className="w-4 h-4 text-emerald-400" />
                            <span className="text-sm text-gray-300">Events</span>
                        </div>
                        <div className="flex items-center gap-2 bg-white/5 px-4 py-2 rounded-full border border-white/10">
                            <Sparkles className="w-4 h-4 text-amber-400" />
                            <span className="text-sm text-gray-300">Exclusive Content</span>
                        </div>
                    </div>

                    {/* CTA Button */}
                    <Link
                        href="/auth/community-signin"
                        className="inline-flex items-center gap-3 bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-400 hover:to-purple-500 text-white font-semibold py-4 px-8 rounded-xl transition-all hover:scale-105 shadow-lg shadow-indigo-500/25"
                    >
                        <Sparkles className="w-5 h-5" />
                        Join Now — It&apos;s Free
                    </Link>

                    <p className="mt-4 text-sm text-gray-500">
                        Already a member?{" "}
                        <Link href="/auth/community-signin" className="text-indigo-400 hover:underline">
                            Sign in
                        </Link>
                    </p>
                </div>
            </div>
        </div>
    );
}
