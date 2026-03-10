"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { Plus, Pencil, Trash2, ExternalLink, Eye } from "lucide-react";
import DataTable from "@/components/admin/DataTable";
import DeleteConfirm from "@/components/admin/DeleteConfirm";
import { NewsArticle } from "@/types/database.types";
import { UserRole, canPerformAction } from "@/lib/auth/auth";

interface NewsListClientProps {
    articles: NewsArticle[];
    userRole: UserRole;
}

const ITEMS_PER_PAGE = 10;

export default function NewsListClient({ articles, userRole }: NewsListClientProps) {
    const router = useRouter();
    const [deleteTarget, setDeleteTarget] = useState<NewsArticle | null>(null);
    const [currentPage, setCurrentPage] = useState(1);

    // Pagination calculations
    const totalPages = Math.ceil(articles.length / ITEMS_PER_PAGE);
    const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
    const paginatedArticles = articles.slice(startIndex, startIndex + ITEMS_PER_PAGE);

    const canEdit = canPerformAction(userRole, "edit");
    const canDelete = canPerformAction(userRole, "delete");

    const handleDelete = async () => {
        if (!deleteTarget) return;

        try {
            const response = await fetch(`/api/news/${deleteTarget.id}`, {
                method: "DELETE",
            });

            if (response.ok) {
                router.refresh();
            }
        } catch (error) {
            console.error("Error deleting article:", error);
        } finally {
            setDeleteTarget(null);
        }
    };

    const columns = [
        {
            key: "title",
            label: "Title",
            render: (article: NewsArticle) => (
                <div className="max-w-xs">
                    <p className="font-medium text-white truncate">{article.title}</p>
                    <p className="text-xs text-slate-500 truncate">{article.summary}</p>
                </div>
            ),
        },
        {
            key: "category",
            label: "Category",
            render: (article: NewsArticle) => (
                <span className="px-2 py-1 rounded-full text-xs font-medium bg-cyan-500/10 text-cyan-400 border border-cyan-500/20">
                    {article.category}
                </span>
            ),
        },
        {
            key: "views",
            label: "Views",
            render: (article: NewsArticle) => (
                <span className="flex items-center gap-1 text-slate-400">
                    <Eye className="w-4 h-4" />
                    {article.views}
                </span>
            ),
        },
        {
            key: "published_date",
            label: "Published",
            render: (article: NewsArticle) => (
                <span className="text-slate-400">
                    {new Date(article.published_date).toLocaleDateString()}
                </span>
            ),
        },
    ];

    const actions = (article: NewsArticle) => (
        <>
            {article.source_url && (
                <a
                    href={article.source_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2 rounded-lg hover:bg-slate-800 text-slate-400 hover:text-white transition-colors"
                    title="View source"
                >
                    <ExternalLink className="w-4 h-4" />
                </a>
            )}
            {canEdit && (
                <button
                    onClick={() => router.push(`/admin/news/${article.id}`)}
                    className="p-2 rounded-lg hover:bg-slate-800 text-slate-400 hover:text-cyan-400 transition-colors"
                    title="Edit"
                >
                    <Pencil className="w-4 h-4" />
                </button>
            )}
            {canDelete && (
                <button
                    onClick={() => setDeleteTarget(article)}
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
                    <h1 className="text-3xl font-bold text-white">News Articles</h1>
                    <p className="text-slate-400 mt-1">{articles.length} articles total</p>
                </div>
                {canEdit && (
                    <button
                        onClick={() => router.push("/admin/news/new")}
                        className="flex items-center gap-2 px-4 py-2.5 rounded-lg bg-cyan-600 hover:bg-cyan-500 text-white font-medium transition-colors"
                    >
                        <Plus className="w-5 h-5" />
                        Add Article
                    </button>
                )}
            </div>

            {/* Table */}
            <DataTable
                data={paginatedArticles}
                columns={columns}
                actions={actions}
                keyField="id"
                emptyMessage="No news articles found"
                pagination={{
                    currentPage,
                    totalPages,
                    onPageChange: setCurrentPage,
                }}
            />

            {/* Delete Confirmation */}
            <DeleteConfirm
                isOpen={!!deleteTarget}
                title="Delete Article"
                message={`Are you sure you want to delete "${deleteTarget?.title}"? This action cannot be undone.`}
                onConfirm={handleDelete}
                onCancel={() => setDeleteTarget(null)}
            />
        </div>
    );
}
