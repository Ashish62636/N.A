"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { Plus, Pencil, Trash2, Pin, MessageSquare, Eye, Loader2 } from "lucide-react";
import DataTable from "@/components/admin/DataTable";
import DeleteConfirm from "@/components/admin/DeleteConfirm";
import { Discussion } from "@/types/database.types";
import { UserRole, canPerformAction } from "@/lib/auth/auth";

interface DiscussionsListClientProps {
    initialDiscussions: Discussion[];
    initialTotal: number;
    userRole: UserRole;
}

const ITEMS_PER_PAGE = 10;

const CATEGORY_COLORS: Record<string, string> = {
    ai: "bg-purple-500/10 text-purple-400 border-purple-500/20",
    robotics: "bg-cyan-500/10 text-cyan-400 border-cyan-500/20",
    science: "bg-emerald-500/10 text-emerald-400 border-emerald-500/20",
    math: "bg-amber-500/10 text-amber-400 border-amber-500/20",
    general: "bg-slate-500/10 text-slate-400 border-slate-500/20",
};

export default function DiscussionsListClient({ initialDiscussions, initialTotal, userRole }: DiscussionsListClientProps) {
    const router = useRouter();
    const [discussions, setDiscussions] = useState<Discussion[]>(initialDiscussions);
    const [total, setTotal] = useState(initialTotal);
    const [deleteTarget, setDeleteTarget] = useState<Discussion | null>(null);
    const [currentPage, setCurrentPage] = useState(1);
    const [loading, setLoading] = useState(false);

    // Calculate total pages
    const totalPages = Math.ceil(total / ITEMS_PER_PAGE);

    // Fetch discussions when page changes (except first page which is pre-loaded)
    useEffect(() => {
        if (currentPage === 1) {
            setDiscussions(initialDiscussions);
            setTotal(initialTotal);
            return;
        }

        async function fetchPage() {
            setLoading(true);
            try {
                const offset = (currentPage - 1) * ITEMS_PER_PAGE;
                const response = await fetch(`/api/discussions?limit=${ITEMS_PER_PAGE}&offset=${offset}`);
                if (response.ok) {
                    const data = await response.json();
                    setDiscussions(data.discussions);
                    setTotal(data.total);
                }
            } catch (error) {
                console.error("Failed to fetch discussions:", error);
            } finally {
                setLoading(false);
            }
        }

        fetchPage();
    }, [currentPage, initialDiscussions, initialTotal]);

    const canEdit = canPerformAction(userRole, "edit");
    const canDelete = canPerformAction(userRole, "delete");

    const handleDelete = async () => {
        if (!deleteTarget) return;

        try {
            const response = await fetch(`/api/discussions/${deleteTarget.id}`, {
                method: "DELETE",
            });

            if (response.ok) {
                // Refresh current page
                router.refresh();
            }
        } catch (error) {
            console.error("Error deleting discussion:", error);
        } finally {
            setDeleteTarget(null);
        }
    };

    const columns = [
        {
            key: "title",
            label: "Title",
            render: (discussion: Discussion) => (
                <div className="max-w-xs">
                    <div className="flex items-center gap-2">
                        {discussion.is_pinned && (
                            <Pin className="w-3 h-3 text-emerald-400 shrink-0" />
                        )}
                        <p className="font-medium text-white truncate">{discussion.title}</p>
                    </div>
                    <p className="text-xs text-slate-500 truncate mt-1">{discussion.content.substring(0, 60)}...</p>
                </div>
            ),
        },
        {
            key: "category",
            label: "Category",
            render: (discussion: Discussion) => (
                <span className={`px-2 py-1 rounded-full text-xs font-medium border ${CATEGORY_COLORS[discussion.category] || CATEGORY_COLORS.general}`}>
                    {discussion.category}
                </span>
            ),
        },
        {
            key: "author",
            label: "Author",
            render: (discussion: Discussion) => (
                <span className="text-slate-400">{discussion.author_name}</span>
            ),
        },
        {
            key: "views",
            label: "Views",
            render: (discussion: Discussion) => (
                <span className="flex items-center gap-1 text-slate-400">
                    <Eye className="w-4 h-4" />
                    {discussion.view_count || 0}
                </span>
            ),
        },
        {
            key: "created_at",
            label: "Created",
            render: (discussion: Discussion) => (
                <span className="text-slate-400">
                    {new Date(discussion.created_at).toLocaleDateString()}
                </span>
            ),
        },
    ];

    const actions = (discussion: Discussion) => (
        <>
            <a
                href={`/community/discussions/${discussion.id}`}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-lg hover:bg-slate-800 text-slate-400 hover:text-white transition-colors"
                title="View on site"
            >
                <MessageSquare className="w-4 h-4" />
            </a>
            {canEdit && (
                <button
                    onClick={() => router.push(`/admin/discussions/${discussion.id}`)}
                    className="p-2 rounded-lg hover:bg-slate-800 text-slate-400 hover:text-cyan-400 transition-colors"
                    title="Edit"
                >
                    <Pencil className="w-4 h-4" />
                </button>
            )}
            {canDelete && (
                <button
                    onClick={() => setDeleteTarget(discussion)}
                    className="p-2 rounded-lg hover:bg-slate-800 text-slate-400 hover:text-red-400 transition-colors"
                    title="Delete"
                >
                    <Trash2 className="w-4 h-4" />
                </button>
            )}
        </>
    );

    return (
        <div>
            {/* Header */}
            <div className="flex items-center justify-between mb-6">
                <div>
                    <h1 className="text-3xl font-bold text-white">Community Discussions</h1>
                    <p className="text-slate-400 mt-1">{discussions.length} discussions total</p>
                </div>
                {canEdit && (
                    <button
                        onClick={() => router.push("/admin/discussions/new")}
                        className="flex items-center gap-2 px-4 py-2.5 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white font-medium transition-colors"
                    >
                        <Plus className="w-5 h-5" />
                        New Discussion
                    </button>
                )}
            </div>

            {/* Table */}
            <DataTable
                data={discussions}
                columns={columns}
                actions={actions}
                keyField="id"
                emptyMessage="No discussions found"
                pagination={{
                    currentPage,
                    totalPages,
                    onPageChange: setCurrentPage,
                }}
            />

            {/* Delete Confirmation */}
            <DeleteConfirm
                isOpen={!!deleteTarget}
                title="Delete Discussion"
                message={`Are you sure you want to delete "${deleteTarget?.title}"? This will also delete all comments. This action cannot be undone.`}
                onConfirm={handleDelete}
                onCancel={() => setDeleteTarget(null)}
            />
        </div>
    );
}
