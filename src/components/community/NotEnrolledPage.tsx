"use client";

import React from "react";
import { BookOpen, GraduationCap, Users, ArrowRight } from "lucide-react";
import Link from "next/link";
import Navbar from "@/components/Navbar";

/**
 * NotEnrolledPage - Shown to authenticated users who have no course enrollments.
 * Encourages them to enroll in a course to access the community.
 */
export default function NotEnrolledPage() {
    return (
        <main className="min-h-screen bg-[#0B0E14] text-white">
            <Navbar />

            <div className="pt-32 pb-20 flex items-center justify-center px-4">
                <div className="max-w-lg text-center">
                    {/* Icon */}
                    <div className="inline-flex items-center justify-center w-20 h-20 rounded-2xl bg-gradient-to-br from-amber-500 to-orange-600 mb-6 shadow-2xl shadow-amber-500/30">
                        <GraduationCap className="w-10 h-10 text-white" />
                    </div>

                    {/* Title */}
                    <h1 className="text-3xl md:text-4xl font-bold text-white mb-4">
                        Enroll to Join the Community
                    </h1>
                    <p className="text-gray-400 mb-8 text-lg">
                        The community is available to enrolled students. Join a course to connect with peers, participate in discussions, and access exclusive events.
                    </p>

                    {/* Benefits */}
                    <div className="grid gap-4 mb-8 text-left">
                        <div className="flex items-start gap-4 p-4 bg-white/5 rounded-xl border border-white/10">
                            <div className="w-10 h-10 rounded-lg bg-indigo-500/20 flex items-center justify-center shrink-0">
                                <Users className="w-5 h-5 text-indigo-400" />
                            </div>
                            <div>
                                <h3 className="font-semibold text-white mb-1">Connect with Peers</h3>
                                <p className="text-sm text-gray-400">Discuss topics with fellow students and faculty.</p>
                            </div>
                        </div>
                        <div className="flex items-start gap-4 p-4 bg-white/5 rounded-xl border border-white/10">
                            <div className="w-10 h-10 rounded-lg bg-emerald-500/20 flex items-center justify-center shrink-0">
                                <BookOpen className="w-5 h-5 text-emerald-400" />
                            </div>
                            <div>
                                <h3 className="font-semibold text-white mb-1">Enhance Your Learning</h3>
                                <p className="text-sm text-gray-400">Get help, share knowledge, and learn together.</p>
                            </div>
                        </div>
                    </div>

                    {/* CTA Button */}
                    <Link
                        href="/courses"
                        className="inline-flex items-center gap-3 bg-gradient-to-r from-amber-500 to-orange-600 hover:from-amber-400 hover:to-orange-500 text-white font-semibold py-4 px-8 rounded-xl transition-all hover:scale-105 shadow-lg shadow-amber-500/25"
                    >
                        <BookOpen className="w-5 h-5" />
                        Browse Courses
                        <ArrowRight className="w-5 h-5" />
                    </Link>

                    <p className="mt-4 text-sm text-gray-500">
                        Already enrolled?{" "}
                        <button
                            onClick={() => window.location.reload()}
                            className="text-amber-400 hover:underline"
                        >
                            Refresh this page
                        </button>
                    </p>
                </div>
            </div>
        </main>
    );
}
