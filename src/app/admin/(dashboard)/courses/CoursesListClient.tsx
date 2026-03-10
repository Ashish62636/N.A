"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { Plus, Pencil, Trash2, Star, Users } from "lucide-react";
import DataTable from "@/components/admin/DataTable";
import DeleteConfirm from "@/components/admin/DeleteConfirm";
import { Course } from "@/types/database.types";
import { UserRole, canPerformAction } from "@/lib/auth/auth";

interface CoursesListClientProps {
    courses: Course[];
    userRole: UserRole;
}

const ITEMS_PER_PAGE = 10;

export default function CoursesListClient({ courses, userRole }: CoursesListClientProps) {
    const router = useRouter();
    const [deleteTarget, setDeleteTarget] = useState<Course | null>(null);
    const [currentPage, setCurrentPage] = useState(1);
    const [error, setError] = useState("");

    // Pagination calculations
    const totalPages = Math.ceil(courses.length / ITEMS_PER_PAGE);
    const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
    const paginatedCourses = courses.slice(startIndex, startIndex + ITEMS_PER_PAGE);

    const canEdit = canPerformAction(userRole, "edit");
    const canDelete = canPerformAction(userRole, "delete");

    const handleDelete = async () => {
        if (!deleteTarget) return;
        setError("");

        try {
            const response = await fetch(`/api/courses/${deleteTarget.id}`, {
                method: "DELETE",
            });

            if (response.ok) {
                router.refresh();
            } else {
                const data = await response.json();
                setError(data.error || "Failed to delete course");
            }
        } catch (err) {
            console.error("Error deleting course:", err);
            setError("Something went wrong. Please try again.");
        } finally {
            setDeleteTarget(null);
        }
    };

    const columns = [
        {
            key: "title",
            label: "Course",
            render: (course: Course) => (
                <div className="max-w-xs">
                    <p className="font-medium text-white truncate">{course.title}</p>
                    <p className="text-xs text-slate-500">{course.category}</p>
                </div>
            ),
        },
        {
            key: "level",
            label: "Level",
            render: (course: Course) => {
                const colors: Record<string, string> = {
                    Beginner: "bg-emerald-500/10 text-emerald-400 border-emerald-500/20",
                    Intermediate: "bg-yellow-500/10 text-yellow-400 border-yellow-500/20",
                    Advanced: "bg-red-500/10 text-red-400 border-red-500/20",
                };
                return (
                    <span className={`px-2 py-1 rounded-full text-xs font-medium border ${colors[course.level]}`}>
                        {course.level}
                    </span>
                );
            },
        },
        {
            key: "rating",
            label: "Rating",
            render: (course: Course) => (
                <span className="flex items-center gap-1 text-slate-300">
                    <Star className="w-4 h-4 text-yellow-400 fill-yellow-400" />
                    {course.rating?.toFixed(1) || "N/A"}
                </span>
            ),
        },
        {
            key: "students",
            label: "Students",
            render: (course: Course) => (
                <span className="flex items-center gap-1 text-slate-400">
                    <Users className="w-4 h-4" />
                    {course.students || 0}
                </span>
            ),
        },
        {
            key: "price",
            label: "Price",
            render: (course: Course) => (
                <span className="text-white font-medium">
                    ${course.price}
                </span>
            ),
        },
    ];

    const actions = (course: Course) => (
        <>
            {canEdit && (
                <button
                    onClick={() => router.push(`/admin/courses/${course.id}`)}
                    className="p-2 rounded-lg hover:bg-slate-800 text-slate-400 hover:text-cyan-400 transition-colors"
                    title="Edit"
                >
                    <Pencil className="w-4 h-4" />
                </button>
            )}
            {canDelete && (
                <button
                    onClick={() => setDeleteTarget(course)}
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
                    <h1 className="text-3xl font-bold text-white">Courses</h1>
                    <p className="text-slate-400 mt-1">{courses.length} courses total</p>
                </div>
                {canEdit && (
                    <button
                        onClick={() => router.push("/admin/courses/new")}
                        className="flex items-center gap-2 px-4 py-2.5 rounded-lg bg-cyan-600 hover:bg-cyan-500 text-white font-medium transition-colors"
                    >
                        <Plus className="w-5 h-5" />
                        Add Course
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
                data={paginatedCourses}
                columns={columns}
                actions={actions}
                keyField="id"
                emptyMessage="No courses found"
                pagination={{
                    currentPage,
                    totalPages,
                    onPageChange: setCurrentPage,
                }}
            />

            <DeleteConfirm
                isOpen={!!deleteTarget}
                title="Delete Course"
                message={`Are you sure you want to delete "${deleteTarget?.title}"? This action cannot be undone.`}
                onConfirm={handleDelete}
                onCancel={() => setDeleteTarget(null)}
            />
        </div>
    );
}
