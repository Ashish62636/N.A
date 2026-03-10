"use client";

import React, { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { DiscussionService } from "@/lib/services/discussion.service";
import { Discussion, DiscussionComment } from "@/types/database.types";
import Navbar from "@/components/Navbar";
import { ArrowLeft, MessageSquare, ThumbsUp, Share2, Pin, Calendar, User, Send, Trash2, Pencil, X, Check } from "lucide-react";
import Link from "next/link";
import { useSession } from "next-auth/react";

// Admin roles that can manage discussions
const ADMIN_ROLES = ["super_admin", "content_admin", "editor"];

// Fallback logic for mock data if DB not ready
const MOCK_DISCUSSIONS: Record<string, Discussion> = {
    "1": {
        id: "1",
        title: "Welcome to the Neo Community!",
        content: "This is the place to discuss tech, share projects, and learn together. We encourage open collaboration and respectful debate. Please make sure to check out our guidelines before posting.",
        category: "general",
        author_id: "admin",
        author_name: "Neo Admin",
        is_pinned: true,
        is_locked: false,
        view_count: 120,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString()
    }
};

const MOCK_COMMENTS: DiscussionComment[] = [
    {
        id: "c1",
        discussion_id: "1",
        content: "Excited to be here! Can't wait to learn about the new robotics curriculum.",
        author_id: "stu1",
        author_name: "Alex Johnson",
        upvotes: 5,
        created_at: new Date(Date.now() - 3600000).toISOString(), // 1 hour ago
        updated_at: new Date().toISOString()
    },
    {
        id: "c2",
        discussion_id: "1",
        content: "Will there be office hours for the AI course?",
        author_id: "stu2",
        author_name: "Maria Garcia",
        upvotes: 2,
        created_at: new Date(Date.now() - 1800000).toISOString(), // 30 mins ago
        updated_at: new Date().toISOString()
    }
];

export default function DiscussionDetailPage() {
    const params = useParams(); // Returns { id: string }
    const router = useRouter();
    const { data: session } = useSession();

    // Explicitly cast params.id to string to avoid TS error
    const id = typeof params?.id === 'string' ? params.id : Array.isArray(params?.id) ? params.id[0] : '';

    const [discussion, setDiscussion] = useState<Discussion | null>(null);
    const [comments, setComments] = useState<DiscussionComment[]>([]);
    const [newComment, setNewComment] = useState("");
    const [loading, setLoading] = useState(true);
    const [submitting, setSubmitting] = useState(false);

    // Editing state
    const [editingCommentId, setEditingCommentId] = useState<string | null>(null);
    const [editContent, setEditContent] = useState("");

    // Reply state
    const [replyingToCommentId, setReplyingToCommentId] = useState<string | null>(null);
    const [replyContent, setReplyContent] = useState("");

    // Admin role state - now from session directly
    const userRole = session?.user?.role || null;

    useEffect(() => {
        if (id) {
            loadData(id);
        }
    }, [id]);

    const isAdmin = userRole && ADMIN_ROLES.includes(userRole);

    async function loadData(targetId: string) {
        setLoading(true);
        try {
            // Parallel fetch
            const [post, coms] = await Promise.all([
                DiscussionService.getDiscussionById(targetId).catch(() => null),
                DiscussionService.getComments(targetId).catch(() => [])
            ]);

            if (post) {
                setDiscussion(post);
                setComments(coms || []);
            } else {
                // Fallback to mock
                const mockParams = MOCK_DISCUSSIONS[targetId];
                if (mockParams) {
                    setDiscussion(mockParams);
                    setComments(MOCK_COMMENTS);
                }
            }
        } catch (error) {
            console.error(error);
        } finally {
            setLoading(false);
        }
    }

    const handleCommentSubmit = async (e: React.FormEvent, parentId?: string) => {
        e.preventDefault();
        const commentContent = parentId ? replyContent : newComment;
        if (!commentContent.trim() || !id) return;

        // Check if discussion is locked
        if (discussion?.is_locked) {
            alert("This discussion is locked. Comments are disabled.");
            return;
        }

        // For demo/dev purposes, allow posting even if not logged in (using fallback)
        // In production, enforce login
        const userId = session?.user?.id || "anon_user";
        const userName = session?.user?.name || "Anonymous Student";

        setSubmitting(true);
        try {
            // Pass parentId for nested replies
            await DiscussionService.createComment(id, commentContent, userId, userName, parentId);
            // Refresh comments (in real app, we'd optimistically update)
            loadData(id);
            setNewComment("");
            setReplyContent("");
            setReplyingToCommentId(null);
        } catch (error) {
            console.error("Failed to post comment:", error);
            alert("Error posting comment. Ensure you are logged in (or DB is ready).");
        } finally {
            setSubmitting(false);
        }
    };

    const handleDeleteDiscussion = async () => {
        if (!id || !confirm("Are you sure you want to delete this discussion?")) return;
        try {
            await DiscussionService.deleteDiscussion(id);
            router.push("/community/discussions");
        } catch (err) {
            console.error(err);
            alert("Failed to delete.");
        }
    };

    const handleDeleteComment = async (commentId: string) => {
        if (!confirm("Are you sure you want to delete this comment?")) return;
        try {
            await DiscussionService.deleteComment(commentId);
            loadData(id);
        } catch (err) {
            console.error(err);
        }
    };

    const handleEditClick = (comment: DiscussionComment) => {
        setEditingCommentId(comment.id);
        setEditContent(comment.content);
    };

    const handleCancelEdit = () => {
        setEditingCommentId(null);
        setEditContent("");
    };

    const handleSaveEdit = async (commentId: string) => {
        if (!editContent.trim()) return;
        try {
            await DiscussionService.updateComment(commentId, editContent);
            setEditingCommentId(null);
            loadData(id);
        } catch (err) {
            console.error("Failed to update comment:", err);
            alert("Failed to update comment.");
        }
    };

    // Helper function to render a single comment (used for both parent and replies)
    const renderComment = (comment: DiscussionComment, isReply: boolean = false, replyingToName?: string) => (
        <div className="flex gap-4 group">
            <div className={`${isReply ? 'w-8 h-8' : 'w-10 h-10'} rounded-full bg-gradient-to-br from-indigo-500 to-purple-500 flex items-center justify-center text-white font-bold shrink-0`}>
                {comment.author_name[0]}
            </div>
            <div className="flex-1">
                <div className="flex items-center gap-2 mb-1">
                    <span className="font-bold text-white">{comment.author_name}</span>
                    <span className="text-xs text-gray-500">
                        {new Date(comment.created_at).toLocaleDateString()}
                    </span>
                </div>
                <div className={`bg-[#151921] border border-white/5 rounded-2xl ${isReply ? 'rounded-tl-lg' : 'rounded-tl-none'} p-4 text-gray-300`}>
                    {editingCommentId === comment.id ? (
                        <div className="space-y-3">
                            <textarea
                                value={editContent}
                                onChange={(e) => setEditContent(e.target.value)}
                                className="w-full bg-[#0B0E14] border border-white/10 rounded-lg p-3 text-white focus:outline-none focus:border-indigo-500 min-h-[80px]"
                            />
                            <div className="flex justify-end gap-2">
                                <button onClick={handleCancelEdit} className="p-1 text-gray-400 hover:text-white transition-colors">
                                    <X className="w-4 h-4" />
                                </button>
                                <button onClick={() => handleSaveEdit(comment.id)} className="p-1 text-emerald-400 hover:text-emerald-300 transition-colors">
                                    <Check className="w-4 h-4" />
                                </button>
                            </div>
                        </div>
                    ) : (
                        <p>
                            {/* Show @mention for replies */}
                            {isReply && replyingToName && (
                                <span className="text-indigo-400 font-medium">@{replyingToName} </span>
                            )}
                            {comment.content}
                        </p>
                    )}
                </div>
                <div className="flex items-center gap-4 mt-2 ml-2">
                    <button className="text-xs text-gray-500 hover:text-white flex items-center gap-1 transition-colors">
                        <ThumbsUp className="w-3 h-3" /> {comment.upvotes || 0}
                    </button>
                    {!discussion?.is_locked && (
                        <button
                            onClick={() => {
                                setReplyingToCommentId(replyingToCommentId === comment.id ? null : comment.id);
                                setReplyContent("");
                            }}
                            className="text-xs text-gray-500 hover:text-white font-medium transition-colors"
                        >
                            {replyingToCommentId === comment.id ? "Cancel" : "Reply"}
                        </button>
                    )}
                    {session?.user?.id === comment.author_id && (
                        <>
                            <button onClick={() => handleEditClick(comment)} className="text-xs text-indigo-400/80 hover:text-indigo-400 font-medium transition-colors flex items-center gap-1">
                                <Pencil className="w-3 h-3" /> Edit
                            </button>
                            <button onClick={() => handleDeleteComment(comment.id)} className="text-xs text-red-500/70 hover:text-red-400 font-medium transition-colors flex items-center gap-1">
                                <Trash2 className="w-3 h-3" /> Delete
                            </button>
                        </>
                    )}
                </div>

                {/* Inline Reply Form */}
                {replyingToCommentId === comment.id && (
                    <form onSubmit={(e) => handleCommentSubmit(e, comment.id)} className="mt-3 bg-[#0B0E14] rounded-lg border border-white/10 p-3">
                        <textarea
                            value={replyContent}
                            onChange={(e) => setReplyContent(e.target.value)}
                            placeholder={`Reply to ${comment.author_name}...`}
                            className="w-full bg-transparent border-none text-white text-sm p-2 focus:ring-0 resize-none min-h-[60px]"
                            autoFocus
                        />
                        <div className="flex justify-end gap-2 mt-2">
                            <button type="button" onClick={() => setReplyingToCommentId(null)} className="px-3 py-1 text-xs text-gray-400 hover:text-white transition-colors">
                                Cancel
                            </button>
                            <button type="submit" disabled={submitting || !replyContent.trim()} className="px-3 py-1 bg-indigo-600 hover:bg-indigo-500 text-white text-xs rounded font-medium disabled:opacity-50">
                                <Send className="w-3 h-3 inline mr-1" /> Reply
                            </button>
                        </div>
                    </form>
                )}
            </div>
        </div>
    );

    // Recursive function to render a comment and all its nested replies
    const renderCommentTree = (comment: DiscussionComment, depth: number): React.ReactNode => {
        // Find parent comment to get the @mention name
        const parentComment = comments.find(c => c.id === comment.parent_id);
        const isReply = depth > 0;

        // Get all direct replies to this comment
        const replies = comments.filter(c => c.parent_id === comment.id);

        // Max indentation at depth 5 to prevent excessive nesting on mobile
        const indentClass = depth > 0 ? `ml-${Math.min(depth * 8, 40)}` : '';

        return (
            <div key={comment.id} className={depth > 0 ? 'mt-4' : ''}>
                {/* The comment itself */}
                <div className={depth > 0 ? 'border-l-2 border-white/10 pl-4' : ''}>
                    {renderComment(comment, isReply, parentComment?.author_name)}
                </div>

                {/* Recursively render replies */}
                {replies.length > 0 && (
                    <div className="ml-10">
                        {replies.map(reply => renderCommentTree(reply, depth + 1))}
                    </div>
                )}
            </div>
        );
    };

    if (loading) {
        return (
            <main className="min-h-screen bg-[#0B0E14] text-white pt-32 flex justify-center">
                <div className="animate-pulse text-indigo-400">Loading discussion...</div>
            </main>
        );
    }

    if (!discussion) {
        return (
            <main className="min-h-screen bg-[#0B0E14] text-white pt-32 flex flex-col items-center">
                <h1 className="text-2xl font-bold mb-4">Discussion Not Found</h1>
                <Link href="/community/discussions" className="text-indigo-400 hover:underline">
                    Back to Discussions
                </Link>
            </main>
        );
    }

    return (
        <main className="min-h-screen bg-[#0B0E14] text-white">
            <Navbar />

            <div className="pt-32 pb-20 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Back Link */}
                <Link href="/community/discussions" className="inline-flex items-center gap-2 text-gray-400 hover:text-white mb-8 transition-colors">
                    <ArrowLeft className="w-4 h-4" />
                    Back to Community
                </Link>

                {/* Main Content */}
                <article className="bg-[#151921] border border-white/5 rounded-2xl overflow-hidden mb-8">
                    {/* Header */}
                    <div className="p-8 border-b border-white/5">
                        <div className="flex items-center gap-3 mb-4">
                            <span className="bg-indigo-500/10 text-indigo-400 text-xs px-2.5 py-1 rounded-full border border-indigo-500/20 uppercase font-bold tracking-wide">
                                {discussion.category}
                            </span>
                            {discussion.is_pinned && (
                                <span className="flex items-center gap-1 text-emerald-400 text-xs font-medium">
                                    <Pin className="w-3 h-3" /> Pinned by Admin
                                </span>
                            )}
                        </div>

                        <h1 className="text-3xl md:text-4xl font-bold text-white mb-6 leading-tight">
                            {discussion.title}
                        </h1>

                        <div className="flex items-center gap-6 text-sm text-gray-400">
                            <div className="flex items-center gap-2">
                                <User className="w-4 h-4" />
                                <span className="text-white font-medium">{discussion.author_name}</span>
                            </div>
                            <div className="flex items-center gap-2">
                                <Calendar className="w-4 h-4" />
                                <span>{new Date(discussion.created_at).toLocaleDateString()}</span>
                            </div>
                        </div>
                    </div>

                    {/* Body */}
                    <div className="p-8 text-gray-300 leading-relaxed space-y-4 text-lg">
                        {discussion.content.split('\n').map((paragraph, idx) => (
                            <p key={idx}>{paragraph}</p>
                        ))}
                    </div>

                    {/* Actions */}
                    <div className="px-8 py-4 bg-black/20 flex items-center gap-4">
                        <button className="flex items-center gap-2 bg-white/5 hover:bg-white/10 px-4 py-2 rounded-lg text-sm font-medium transition-colors">
                            <ThumbsUp className="w-4 h-4" />
                            Upvote
                        </button>
                        <button className="flex items-center gap-2 bg-white/5 hover:bg-white/10 px-4 py-2 rounded-lg text-sm font-medium transition-colors">
                            <Share2 className="w-4 h-4" />
                            Share
                        </button>
                        {/* Only admins can delete discussions */}
                        {isAdmin && (
                            <button
                                onClick={handleDeleteDiscussion}
                                className="flex items-center gap-2 bg-red-500/10 hover:bg-red-500/20 text-red-400 px-4 py-2 rounded-lg text-sm font-medium transition-colors"
                            >
                                <Trash2 className="w-4 h-4" />
                                Delete
                            </button>
                        )}
                    </div>
                </article>

                {/* Comments Section */}
                <section className="max-w-4xl mx-auto">
                    <h3 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
                        <MessageSquare className="w-5 h-5" />
                        Discussion ({comments.length})
                    </h3>

                    {/* Comment Form - Only show if discussion is not locked */}
                    {discussion.is_locked ? (
                        <div className="mb-10 bg-[#151921] p-6 rounded-xl border border-amber-500/20 text-center">
                            <p className="text-amber-400 font-medium">🔒 This discussion is locked</p>
                            <p className="text-gray-500 text-sm mt-1">Comments have been disabled by an administrator.</p>
                        </div>
                    ) : (
                        <form onSubmit={(e) => handleCommentSubmit(e)} className="mb-10 bg-[#151921] p-1 rounded-xl border border-white/10 focus-within:border-indigo-500/50 transition-colors">
                            <textarea
                                value={newComment}
                                onChange={(e) => setNewComment(e.target.value)}
                                placeholder="Add to the discussion..."
                                className="w-full bg-transparent border-none text-white p-4 focus:ring-0 resize-none min-h-[100px]"
                            />
                            <div className="flex justify-between items-center px-4 pb-2">
                                <span className="text-xs text-gray-500">Markdown supported</span>
                                <button
                                    type="submit"
                                    disabled={submitting || !newComment.trim()}
                                    className="bg-indigo-600 hover:bg-indigo-500 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors flex items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
                                >
                                    <Send className="w-4 h-4" />
                                    Post Comment
                                </button>
                            </div>
                        </form>
                    )}

                    {/* Comments List - Recursive Threaded */}
                    <div className="space-y-6">
                        {comments.length === 0 ? (
                            <div className="text-center text-gray-500 py-10">No comments yet. Be the first!</div>
                        ) : (
                            <>
                                {/* Recursive comment tree - starts with top-level comments */}
                                {comments
                                    .filter(c => !c.parent_id)
                                    .map((comment) => renderCommentTree(comment, 0))
                                }
                            </>
                        )}
                    </div>
                </section>
            </div>
        </main>
    );
}
