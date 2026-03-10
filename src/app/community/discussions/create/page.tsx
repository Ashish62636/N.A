"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { DiscussionService } from "@/lib/services/discussion.service";
import Navbar from "@/components/Navbar";
import { ArrowLeft, MessageSquare, Send, ShieldAlert } from "lucide-react";
import Link from "next/link";
import { useSession } from "next-auth/react";

// Admin role IDs that can create discussions
const ADMIN_ROLES = ["super_admin", "content_admin", "editor"];

export default function CreateDiscussionPage() {
    const router = useRouter();
    const { data: session, status } = useSession();
    const userLoading = status === "loading";

    const [title, setTitle] = useState("");
    const [content, setContent] = useState("");
    const [category, setCategory] = useState("general");
    const [submitting, setSubmitting] = useState(false);
    const [userRole, setUserRole] = useState<string | null>(null);
    const [checkingRole, setCheckingRole] = useState(true);

    useEffect(() => {
        if (session?.user?.id) {
            checkUserRole(session.user.id);
        } else if (!userLoading) {
            setCheckingRole(false);
        }
    }, [session, userLoading]);

    async function checkUserRole(userId: string) {
        try {
            const response = await fetch(`/api/admin/user-role?userId=${userId}`);
            if (response.ok) {
                const data = await response.json();
                setUserRole(data.role);
            }
        } catch (error) {
            console.error("Failed to check user role:", error);
        } finally {
            setCheckingRole(false);
        }
    }

    const isAdmin = userRole && ADMIN_ROLES.includes(userRole);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        // Basic validation
        if (!title.trim() || !content.trim()) {
            alert("Please fill in all fields");
            return;
        }

        if (!isAdmin) {
            alert("Only administrators can create discussions.");
            return;
        }

        const userId = session?.user?.id || "";
        const userName = session?.user?.name || "Admin";

        setSubmitting(true);
        try {
            await DiscussionService.createDiscussion(title, content, category, userId, userName);
            router.push("/community/discussions");
            router.refresh();
        } catch (error) {
            console.error("Failed to create discussion:", error);
            alert("Failed to create discussion. Please try again.");
        } finally {
            setSubmitting(false);
        }
    };

    if (userLoading || checkingRole) {
        return (
            <main className="min-h-screen bg-[#0B0E14] text-white flex justify-center items-center">
                <div className="animate-pulse text-indigo-400">Checking permissions...</div>
            </main>
        );
    }

    // Show access denied for non-admins
    if (!isAdmin) {
        return (
            <main className="min-h-screen bg-[#0B0E14] text-white">
                <Navbar />
                <div className="pt-32 pb-20 max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="bg-[#151921] border border-red-500/20 rounded-2xl p-8 text-center">
                        <div className="p-4 bg-red-500/10 rounded-full w-fit mx-auto mb-6">
                            <ShieldAlert className="w-12 h-12 text-red-400" />
                        </div>
                        <h1 className="text-2xl font-bold text-white mb-4">Access Restricted</h1>
                        <p className="text-gray-400 mb-6">
                            Only administrators can create new discussion topics.<br />
                            Students can participate by commenting on existing discussions.
                        </p>
                        <Link href="/community/discussions">
                            <button className="px-6 py-2.5 bg-indigo-600 hover:bg-indigo-500 text-white rounded-lg font-semibold transition-colors">
                                Back to Discussions
                            </button>
                        </Link>
                    </div>
                </div>
            </main>
        );
    }

    return (
        <main className="min-h-screen bg-[#0B0E14] text-white">
            <Navbar />

            <div className="pt-32 pb-20 max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
                <Link href="/community/discussions" className="inline-flex items-center gap-2 text-gray-400 hover:text-white mb-8 transition-colors">
                    <ArrowLeft className="w-4 h-4" />
                    Back to Discussions
                </Link>

                <div className="bg-[#151921] border border-white/5 rounded-2xl p-8">
                    <div className="flex items-center gap-3 mb-6">
                        <div className="p-3 bg-indigo-500/10 rounded-xl">
                            <MessageSquare className="w-6 h-6 text-indigo-400" />
                        </div>
                        <div>
                            <h1 className="text-2xl font-bold text-white">Create Discussion Topic</h1>
                            <p className="text-gray-400 text-sm">Start a new discussion for the community</p>
                        </div>
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-6">
                        <div>
                            <label className="block text-sm font-medium text-gray-300 mb-2">
                                Title <span className="text-red-400">*</span>
                            </label>
                            <input
                                type="text"
                                value={title}
                                onChange={(e) => setTitle(e.target.value)}
                                placeholder="e.g., Introduction to Neural Networks"
                                className="w-full bg-[#0B0E14] border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all"
                                required
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-300 mb-2">
                                Category
                            </label>
                            <select
                                value={category}
                                onChange={(e) => setCategory(e.target.value)}
                                className="w-full bg-[#0B0E14] border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all"
                            >
                                <option value="general">General</option>
                                <option value="ai">Artificial Intelligence</option>
                                <option value="robotics">Robotics</option>
                                <option value="science">Pro Science</option>
                                <option value="math">Mathematics</option>
                            </select>
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-300 mb-2">
                                Content <span className="text-red-400">*</span>
                            </label>
                            <textarea
                                value={content}
                                onChange={(e) => setContent(e.target.value)}
                                placeholder="Describe the topic or question in detail..."
                                rows={8}
                                className="w-full bg-[#0B0E14] border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all resize-y"
                                required
                            />
                        </div>

                        <div className="pt-4 border-t border-white/5 flex items-center justify-end gap-4">
                            <Link href="/community/discussions">
                                <button type="button" className="px-6 py-2.5 text-gray-400 hover:text-white transition-colors font-medium">
                                    Cancel
                                </button>
                            </Link>
                            <button
                                type="submit"
                                disabled={submitting}
                                className="px-8 py-2.5 bg-indigo-600 hover:bg-indigo-500 text-white rounded-lg font-semibold shadow-lg shadow-indigo-600/20 transition-all hover:scale-105 flex items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
                            >
                                <Send className="w-4 h-4" />
                                {submitting ? "Publishing..." : "Publish Discussion"}
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </main>
    );
}
