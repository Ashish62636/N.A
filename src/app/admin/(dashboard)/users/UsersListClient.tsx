"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { Shield, Pencil, Trash2, Check, X, Loader2 } from "lucide-react";
import DataTable from "@/components/admin/DataTable";
import DeleteConfirm from "@/components/admin/DeleteConfirm";
import { UserRole } from "@/lib/auth/auth";

interface UserWithRole {
    id: string;
    user_id: string;
    email: string;
    role: UserRole;
    created_at: string;
    updated_at: string;
}

interface UsersListClientProps {
    users: UserWithRole[];
}

const ROLES: UserRole[] = ["super_admin", "content_admin", "editor", "viewer"];

const roleColors: Record<UserRole, string> = {
    super_admin: "bg-red-500/10 text-red-400 border-red-500/20",
    content_admin: "bg-purple-500/10 text-purple-400 border-purple-500/20",
    editor: "bg-cyan-500/10 text-cyan-400 border-cyan-500/20",
    viewer: "bg-slate-500/10 text-slate-400 border-slate-500/20",
};

export default function UsersListClient({ users }: UsersListClientProps) {
    const router = useRouter();
    const [editingUser, setEditingUser] = useState<string | null>(null);
    const [editRole, setEditRole] = useState<UserRole>("viewer");
    const [isSaving, setIsSaving] = useState(false);
    const [deleteTarget, setDeleteTarget] = useState<UserWithRole | null>(null);

    const handleEdit = (user: UserWithRole) => {
        setEditingUser(user.user_id);
        setEditRole(user.role);
    };

    const handleSave = async (userId: string, email: string) => {
        setIsSaving(true);
        try {
            const response = await fetch("/api/admin/users", {
                method: "PUT",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ userId, email, role: editRole }),
            });

            if (response.ok) {
                router.refresh();
            }
        } catch (error) {
            console.error("Error updating role:", error);
        } finally {
            setIsSaving(false);
            setEditingUser(null);
        }
    };

    const handleDelete = async () => {
        if (!deleteTarget) return;

        try {
            const response = await fetch(`/api/admin/users?userId=${deleteTarget.user_id}`, {
                method: "DELETE",
            });

            if (response.ok) {
                router.refresh();
            }
        } catch (error) {
            console.error("Error deleting user:", error);
        } finally {
            setDeleteTarget(null);
        }
    };

    const columns = [
        {
            key: "email",
            label: "Email",
            render: (user: UserWithRole) => (
                <span className="text-white font-medium">{user.email}</span>
            ),
        },
        {
            key: "role",
            label: "Role",
            render: (user: UserWithRole) => {
                if (editingUser === user.user_id) {
                    return (
                        <select
                            value={editRole}
                            onChange={(e) => setEditRole(e.target.value as UserRole)}
                            className="px-3 py-1.5 rounded-lg bg-slate-800 border border-slate-700 text-white text-sm focus:outline-none focus:border-cyan-500"
                        >
                            {ROLES.map((role) => (
                                <option key={role} value={role}>
                                    {role.replace("_", " ")}
                                </option>
                            ))}
                        </select>
                    );
                }
                return (
                    <span className={`px-2 py-1 rounded-full text-xs font-medium border capitalize ${roleColors[user.role]}`}>
                        {user.role.replace("_", " ")}
                    </span>
                );
            },
        },
        {
            key: "created_at",
            label: "Added",
            render: (user: UserWithRole) => (
                <span className="text-slate-400">
                    {new Date(user.created_at).toLocaleDateString()}
                </span>
            ),
        },
    ];

    const actions = (user: UserWithRole) => {
        if (editingUser === user.user_id) {
            return (
                <>
                    <button
                        onClick={() => handleSave(user.user_id, user.email)}
                        disabled={isSaving}
                        className="p-2 rounded-lg hover:bg-slate-800 text-emerald-400 hover:text-emerald-300 transition-colors disabled:opacity-50"
                        title="Save"
                    >
                        {isSaving ? <Loader2 className="w-4 h-4 animate-spin" /> : <Check className="w-4 h-4" />}
                    </button>
                    <button
                        onClick={() => setEditingUser(null)}
                        className="p-2 rounded-lg hover:bg-slate-800 text-slate-400 hover:text-white transition-colors"
                        title="Cancel"
                    >
                        <X className="w-4 h-4" />
                    </button>
                </>
            );
        }
        return (
            <>
                <button
                    onClick={() => handleEdit(user)}
                    className="p-2 rounded-lg hover:bg-slate-800 text-slate-400 hover:text-cyan-400 transition-colors"
                    title="Edit role"
                >
                    <Pencil className="w-4 h-4" />
                </button>
                <button
                    onClick={() => setDeleteTarget(user)}
                    className="p-2 rounded-lg hover:bg-slate-800 text-slate-400 hover:text-red-400 transition-colors"
                    title="Remove user"
                >
                    <Trash2 className="w-4 h-4" />
                </button>
            </>
        );
    };

    return (
        <div>
            <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-3">
                    <div className="p-2 rounded-lg bg-purple-500/10">
                        <Shield className="w-6 h-6 text-purple-400" />
                    </div>
                    <div>
                        <h1 className="text-3xl font-bold text-white">User Management</h1>
                        <p className="text-slate-400 mt-1">{users.length} users with roles</p>
                    </div>
                </div>
            </div>

            <div className="mb-6 p-4 rounded-lg bg-amber-500/10 border border-amber-500/20">
                <p className="text-sm text-amber-400">
                    <strong>Note:</strong> Users are added automatically when they first log in via Auth0.
                    You can only manage roles for existing users here.
                </p>
            </div>

            <DataTable
                data={users}
                columns={columns}
                actions={actions}
                keyField="user_id"
                emptyMessage="No users found"
            />

            <DeleteConfirm
                isOpen={!!deleteTarget}
                title="Remove User Role"
                message={`Are you sure you want to remove "${deleteTarget?.email}" from the admin panel? They won't be able to access the admin area.`}
                onConfirm={handleDelete}
                onCancel={() => setDeleteTarget(null)}
            />
        </div>
    );
}
