"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { Plus, Pencil, Trash2, Mail, BookOpen } from "lucide-react";
import DataTable from "@/components/admin/DataTable";
import DeleteConfirm from "@/components/admin/DeleteConfirm";
import { FacultyMember } from "@/types/database.types";
import { UserRole, canPerformAction } from "@/lib/auth/auth";

interface FacultyListClientProps {
    faculty: FacultyMember[];
    userRole: UserRole;
}

export default function FacultyListClient({ faculty, userRole }: FacultyListClientProps) {
    const router = useRouter();
    const [deleteTarget, setDeleteTarget] = useState<FacultyMember | null>(null);
    const [error, setError] = useState("");

    const canEdit = canPerformAction(userRole, "edit");
    const canDelete = canPerformAction(userRole, "delete");

    const handleDelete = async () => {
        if (!deleteTarget) return;
        setError("");

        try {
            const response = await fetch(`/api/faculty/${deleteTarget.id}`, {
                method: "DELETE",
            });

            if (response.ok) {
                router.refresh();
            } else {
                const data = await response.json();
                setError(data.error || "Failed to delete faculty member");
            }
        } catch (error) {
            console.error("Error deleting faculty:", error);
            setError("Something went wrong. Please try again.");
        } finally {
            setDeleteTarget(null);
        }
    };

    const columns = [
        {
            key: "name",
            label: "Name",
            render: (member: FacultyMember) => (
                <div>
                    <p className="font-medium text-white">{member.name}</p>
                    <p className="text-xs text-slate-500">{member.title}</p>
                </div>
            ),
        },
        {
            key: "department",
            label: "Department",
            render: (member: FacultyMember) => (
                <span className="px-2 py-1 rounded-full text-xs font-medium bg-purple-500/10 text-purple-400 border border-purple-500/20">
                    {member.department || "N/A"}
                </span>
            ),
        },
        {
            key: "email",
            label: "Email",
            render: (member: FacultyMember) => (
                <span className="flex items-center gap-1 text-slate-400">
                    <Mail className="w-4 h-4" />
                    {member.email || "N/A"}
                </span>
            ),
        },
        {
            key: "publications",
            label: "Publications",
            render: (member: FacultyMember) => (
                <span className="flex items-center gap-1 text-slate-300">
                    <BookOpen className="w-4 h-4" />
                    {member.publications || 0}
                </span>
            ),
        },
    ];

    const actions = (member: FacultyMember) => (
        <>
            {canEdit && (
                <button
                    onClick={() => router.push(`/admin/faculty/${member.id}`)}
                    className="p-2 rounded-lg hover:bg-slate-800 text-slate-400 hover:text-cyan-400 transition-colors"
                    title="Edit"
                >
                    <Pencil className="w-4 h-4" />
                </button>
            )}
            {canDelete && (
                <button
                    onClick={() => setDeleteTarget(member)}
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
            <div className="flex items-center justify-between mb-6">
                <div>
                    <h1 className="text-3xl font-bold text-white">Faculty</h1>
                    <p className="text-slate-400 mt-1">{faculty.length} members total</p>
                </div>
                {canEdit && (
                    <button
                        onClick={() => router.push("/admin/faculty/new")}
                        className="flex items-center gap-2 px-4 py-2.5 rounded-lg bg-cyan-600 hover:bg-cyan-500 text-white font-medium transition-colors"
                    >
                        <Plus className="w-5 h-5" />
                        Add Faculty
                    </button>
                )}
            </div>

            {error && (
                <div className="mb-6 p-4 rounded-lg bg-red-500/10 border border-red-500/20 text-red-400 text-sm flex items-center justify-between">
                    <span>{error}</span>
                    <button onClick={() => setError("")} className="text-red-400 hover:text-red-300 ml-4 shrink-0" aria-label="Dismiss error">✕</button>
                </div>
            )}

            <DataTable
                data={faculty}
                columns={columns}
                actions={actions}
                keyField="id"
                emptyMessage="No faculty members found"
            />

            <DeleteConfirm
                isOpen={!!deleteTarget}
                title="Delete Faculty Member"
                message={`Are you sure you want to delete "${deleteTarget?.name}"? This action cannot be undone.`}
                onConfirm={handleDelete}
                onCancel={() => setDeleteTarget(null)}
            />
        </div >
    );
}
