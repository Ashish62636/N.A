"use client";

import React, { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { DiscussionService } from "@/lib/services/discussion.service";
import { Discussion } from "@/types/database.types";
import { MessageSquare, ThumbsUp, MapPin, Search, Filter, MessageCircle, Pin, Lock, Plus, ArrowRight, Loader2 } from "lucide-react";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import { useSession } from "next-auth/react";

// Admin role IDs that can create discussions (from user_roles table)
const ADMIN_ROLES = ["super_admin", "content_admin", "editor"];
const ITEMS_PER_PAGE = 10;

// Fallback data in case DB is empty or migration hasn't run
const MOCK_DISCUSSIONS: Discussion[] = [
    {
        id: "1",
        title: "Welcome to the Neo Community!",
        content: "This is the place to discuss tech, share projects, and learn together.",
        category: "general",
        author_id: "admin",
        author_name: "Neo Admin",
        is_pinned: true,
        is_locked: false,
        view_count: 120,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString()
    },
    {
        id: "2",
        title: "The Future of Generative AI",
        content: "What are your thoughts on the latest LLM advancements?",
        category: "ai",
        author_id: "admin",
        author_name: "Dr. Sarah Smith",
        is_pinned: false,
        is_locked: false,
        view_count: 45,
        created_at: new Date(Date.now() - 86400000).toISOString(),
        updated_at: new Date().toISOString()
    }
];

export default function DiscussionsPage() {
    const { data: session } = useSession();
    const searchParams = useSearchParams();
    const [discussions, setDiscussions] = useState<Discussion[]>([]);
    const [total, setTotal] = useState(0);
    const [category, setCategory] = useState(searchParams.get("category") || "all");
    const [loading, setLoading] = useState(true);
    const [loadingMore, setLoadingMore] = useState(false);

    // Get role directly from session (set during NextAuth JWT callback)
    const userRole = session?.user?.role || null;

    const hasMore = discussions.length < total;
    const remainingCount = total - discussions.length;

    useEffect(() => {
        // Reset and load when category changes
        setDiscussions([]);
        loadDiscussions(true);
    }, [category]);

    const isAdmin = userRole && ADMIN_ROLES.includes(userRole);

    async function loadDiscussions(initial: boolean = false) {
        const offset = initial ? 0 : discussions.length;

        if (initial) {
            setLoading(true);
        } else {
            setLoadingMore(true);
        }

        try {
            const result = await DiscussionService.getDiscussions({
                category: category === "all" ? undefined : category,
                limit: ITEMS_PER_PAGE,
                offset
            });

            // If API returns empty (no DB setup yet), use mock
            if (!result.discussions || result.discussions.length === 0) {
                if (initial) {
                    setDiscussions(MOCK_DISCUSSIONS);
                    setTotal(MOCK_DISCUSSIONS.length);
                }
            } else {
                if (initial) {
                    setDiscussions(result.discussions);
                } else {
                    // Append to existing discussions (with deduplication to prevent race condition dupes)
                    setDiscussions(prev => {
                        const existingIds = new Set(prev.map(d => d.id));
                        const newDiscussions = result.discussions.filter(d => !existingIds.has(d.id));
                        return [...prev, ...newDiscussions];
                    });
                }
                setTotal(result.total);
            }
        } catch (error) {
            console.error("Failed to load discussions:", error);
            if (initial) {
                setDiscussions(MOCK_DISCUSSIONS);
                setTotal(MOCK_DISCUSSIONS.length);
            }
        } finally {
            setLoading(false);
            setLoadingMore(false);
        }
    }

    const handleLoadMore = () => {
        loadDiscussions(false);
    };

    return (
        <main className="min-h-screen bg-[#0B0E14] text-white">
            <Navbar />

            <div className="pt-32 pb-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Header */}
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-12">
                    <div>
                        <h1 className="text-3xl font-bold mb-2">Community Discussions</h1>
                        <p className="text-gray-400">Join the conversation with students and faculty.</p>
                    </div>
                    <div className="flex items-center gap-3">
                        {/* Only show Post Question button for admins */}
                        {isAdmin && (
                            <Link href="/community/discussions/create">
                                <button className="flex items-center gap-2 px-4 py-2 bg-indigo-600 hover:bg-indigo-500 text-white rounded-lg font-medium transition-colors">
                                    <Plus className="w-4 h-4" />
                                    Post Question
                                </button>
                            </Link>
                        )}
                        <select
                            value={category}
                            onChange={(e) => setCategory(e.target.value)}
                            className="bg-[#151921] border border-white/10 text-white rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                        >
                            <option value="all">All Topics</option>
                            <option value="ai">Artificial Intelligence</option>
                            <option value="robotics">Robotics</option>
                            <option value="science">Pro Science</option>
                            <option value="general">General</option>
                        </select>
                    </div>
                </div>

                {/* Discussions List */}
                <div className="space-y-4">
                    {loading ? (
                        <div className="text-center py-20 text-gray-500">Loading discussions...</div>
                    ) : discussions.map((discussion) => (
                        <Link href={`/community/discussions/${discussion.id}`} key={discussion.id}>
                            <div className="group bg-[#151921] border border-white/5 hover:border-indigo-500/50 rounded-xl p-6 transition-all cursor-pointer hover:shadow-lg hover:shadow-indigo-500/10">
                                <div className="flex items-start gap-4">
                                    {/* Vote Column (Visual-only for list view) */}
                                    <div className="hidden sm:flex flex-col items-center gap-1 text-gray-500 bg-white/5 p-2 rounded-lg min-w-[3rem]">
                                        <ThumbsUp className="w-4 h-4" />
                                        <span className="font-bold text-sm">24</span>
                                    </div>

                                    <div className="flex-1">
                                        <div className="flex items-center gap-2 mb-2">
                                            {discussion.is_pinned && (
                                                <span className="bg-emerald-500/10 text-emerald-400 text-xs px-2 py-0.5 rounded-full flex items-center gap-1 border border-emerald-500/20">
                                                    <Pin className="w-3 h-3" /> Pinned
                                                </span>
                                            )}
                                            <span className="bg-white/5 text-gray-400 text-xs px-2 py-0.5 rounded-full border border-white/10 uppercase font-medium tracking-wide">
                                                {discussion.category}
                                            </span>
                                            <span className="text-gray-500 text-xs">• Posted by {discussion.author_name}</span>
                                            <span className="text-gray-500 text-xs">• {new Date(discussion.created_at).toLocaleDateString()}</span>
                                        </div>

                                        <h3 className="text-xl font-bold text-white mb-2 group-hover:text-indigo-400 transition-colors">
                                            {discussion.title}
                                        </h3>
                                        <p className="text-gray-400 line-clamp-2 mb-4 text-sm">
                                            {discussion.content}
                                        </p>

                                        <div className="flex items-center gap-4 text-sm text-gray-500">
                                            <div className="flex items-center gap-1.5 hover:bg-white/5 px-2 py-1 rounded-md transition-colors">
                                                <MessageCircle className="w-4 h-4" />
                                                <span>12 Comments</span>
                                            </div>
                                            <div className="flex items-center gap-1.5">
                                                <Filter className="w-4 h-4" /> {/* Should be Share or something else */}
                                                <span>Share</span>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </Link>
                    ))}

                    {discussions.length === 0 && !loading && (
                        <div className="text-center py-20 bg-[#151921] rounded-xl border border-white/5">
                            <MessageSquare className="w-12 h-12 text-gray-600 mx-auto mb-4" />
                            <h3 className="text-xl font-bold text-white">No discussions yet</h3>
                            <p className="text-gray-400">Check back later for updates from admins.</p>
                        </div>
                    )}
                </div>

                {/* Load More Button */}
                {hasMore && !loading && (
                    <div className="flex justify-center mt-8">
                        <button
                            onClick={handleLoadMore}
                            disabled={loadingMore}
                            className="flex items-center gap-2 px-6 py-3 rounded-full border border-slate-700 text-slate-400 hover:text-white hover:border-indigo-500 hover:bg-indigo-500/10 transition-all disabled:opacity-50"
                        >
                            {loadingMore ? (
                                <>
                                    <Loader2 className="w-4 h-4 animate-spin" />
                                    Loading...
                                </>
                            ) : (
                                <>
                                    Load More Discussions ({remainingCount} more)
                                    <ArrowRight className="w-4 h-4" />
                                </>
                            )}
                        </button>
                    </div>
                )}

                {/* End message when all loaded */}
                {!hasMore && discussions.length > ITEMS_PER_PAGE && !loading && (
                    <div className="flex justify-center mt-8">
                        <p className="text-slate-500 text-sm">
                            You&apos;ve reached the end • {discussions.length} discussions total
                        </p>
                    </div>
                )}
            </div>
        </main>
    );
}

