"use client";

import React, { useState } from "react";
import {
    Brain, Cpu, Atom, Calculator, ChevronDown, ChevronUp,
    Check, Save, MoreHorizontal, LucideIcon, Plus, Pencil, Trash2, X
} from "lucide-react";
import { LearningPath, Course } from "@/types/database.types";

// Icon mapping
const ICON_MAP: Record<string, LucideIcon> = {
    brain: Brain,
    cpu: Cpu,
    atom: Atom,
    calculator: Calculator,
};

const AVAILABLE_ICONS = ["brain", "cpu", "atom", "calculator"];
const AVAILABLE_COLORS = [
    { value: "from-purple-600 to-blue-600", label: "Purple/Blue" },
    { value: "from-cyan-500 to-blue-500", label: "Cyan/Blue" },
    { value: "from-emerald-500 to-teal-500", label: "Emerald/Teal" },
    { value: "from-orange-500 to-red-500", label: "Orange/Red" },
    { value: "from-pink-500 to-rose-500", label: "Pink/Rose" },
];

interface PathWithAssignments extends LearningPath {
    assignedCourseIds: string[];
}

interface Props {
    paths: PathWithAssignments[];
    courses: Course[];
    userRole: string;
}

interface PathFormData {
    title: string;
    slug: string;
    description: string;
    duration: string;
    icon: string;
    color: string;
    is_popular: boolean;
    is_active: boolean;
}

const defaultFormData: PathFormData = {
    title: "",
    slug: "",
    description: "",
    duration: "",
    icon: "brain",
    color: "from-purple-600 to-blue-600",
    is_popular: false,
    is_active: true,
};

export default function LearningPathsListClient({ paths, courses, userRole }: Props) {
    const [expandedPath, setExpandedPath] = useState<string | null>(null);
    const [assignments, setAssignments] = useState<Record<string, string[]>>(
        Object.fromEntries(paths.map(p => [p.id, p.assignedCourseIds]))
    );
    const [saving, setSaving] = useState<string | null>(null);
    const [showCreateModal, setShowCreateModal] = useState(false);
    const [editingPath, setEditingPath] = useState<PathWithAssignments | null>(null);
    const [formData, setFormData] = useState<PathFormData>(defaultFormData);
    const [deleting, setDeleting] = useState<string | null>(null);

    const canEdit = userRole === "super_admin" || userRole === "content_admin" || userRole === "editor";

    const toggleExpand = (pathId: string) => {
        setExpandedPath(expandedPath === pathId ? null : pathId);
    };

    const toggleCourseAssignment = (pathId: string, courseId: string) => {
        if (!canEdit) return;
        setAssignments((prev) => {
            const current = prev[pathId] || [];
            const isAssigned = current.includes(courseId);
            return {
                ...prev,
                [pathId]: isAssigned
                    ? current.filter((id) => id !== courseId)
                    : [...current, courseId],
            };
        });
    };

    const saveAssignments = async (pathId: string, pathSlug: string) => {
        setSaving(pathId);
        try {
            const originalAssignments = paths.find(p => p.id === pathId)?.assignedCourseIds || [];
            const currentAssignments = assignments[pathId] || [];

            const toAdd = currentAssignments.filter(id => !originalAssignments.includes(id));
            const toRemove = originalAssignments.filter(id => !currentAssignments.includes(id));

            for (const courseId of toAdd) {
                await fetch(`/api/learning-paths/${pathSlug}/courses`, {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({ courseId }),
                });
            }

            for (const courseId of toRemove) {
                await fetch(`/api/learning-paths/${pathSlug}/courses`, {
                    method: "DELETE",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({ courseId }),
                });
            }

            window.location.reload();
        } catch (error) {
            console.error("Error saving assignments:", error);
            alert("Failed to save assignments");
        } finally {
            setSaving(null);
        }
    };

    const hasChanges = (pathId: string): boolean => {
        const original = paths.find(p => p.id === pathId)?.assignedCourseIds || [];
        const current = assignments[pathId] || [];
        return JSON.stringify([...original].sort()) !== JSON.stringify([...current].sort());
    };

    // Generate slug from title
    const generateSlug = (title: string) => {
        return title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
    };

    // Handle form input changes
    const handleFormChange = (field: keyof PathFormData, value: string | boolean) => {
        setFormData(prev => {
            const updated = { ...prev, [field]: value };
            if (field === "title") {
                updated.slug = generateSlug(value as string);
            }
            return updated;
        });
    };

    // Open create modal
    const openCreateModal = () => {
        setFormData(defaultFormData);
        setEditingPath(null);
        setShowCreateModal(true);
    };

    // Open edit modal
    const openEditModal = (path: PathWithAssignments) => {
        setFormData({
            title: path.title,
            slug: path.slug,
            description: path.description || "",
            duration: path.duration || "",
            icon: path.icon,
            color: path.color,
            is_popular: path.is_popular,
            is_active: path.is_active,
        });
        setEditingPath(path);
        setShowCreateModal(true);
    };

    // Close modal
    const closeModal = () => {
        setShowCreateModal(false);
        setEditingPath(null);
        setFormData(defaultFormData);
    };

    // Create new path
    const handleCreate = async () => {
        if (!formData.title || !formData.slug) {
            alert("Title and slug are required");
            return;
        }

        setSaving("create");
        try {
            const response = await fetch("/api/learning-paths", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    ...formData,
                    modules_count: 0,
                    display_order: paths.length + 1,
                }),
            });

            if (!response.ok) throw new Error("Failed to create");
            window.location.reload();
        } catch (error) {
            console.error("Error creating path:", error);
            alert("Failed to create learning path");
        } finally {
            setSaving(null);
        }
    };

    // Update existing path
    const handleUpdate = async () => {
        if (!editingPath || !formData.title || !formData.slug) return;

        setSaving("update");
        try {
            const response = await fetch(`/api/learning-paths/${editingPath.slug}`, {
                method: "PATCH",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(formData),
            });

            if (!response.ok) throw new Error("Failed to update");
            window.location.reload();
        } catch (error) {
            console.error("Error updating path:", error);
            alert("Failed to update learning path");
        } finally {
            setSaving(null);
        }
    };

    // Delete path
    const handleDelete = async (path: PathWithAssignments) => {
        if (!confirm(`Are you sure you want to delete "${path.title}"? This cannot be undone.`)) {
            return;
        }

        setDeleting(path.id);
        try {
            const response = await fetch(`/api/learning-paths/${path.slug}`, {
                method: "DELETE",
            });

            if (!response.ok) throw new Error("Failed to delete");
            window.location.reload();
        } catch (error) {
            console.error("Error deleting path:", error);
            alert("Failed to delete learning path");
        } finally {
            setDeleting(null);
        }
    };

    return (
        <div className="p-6">
            <div className="flex items-center justify-between mb-8">
                <div>
                    <h1 className="text-2xl font-bold text-white">Learning Paths</h1>
                    <p className="text-gray-400 mt-1">Manage courses assigned to each learning path</p>
                </div>
                {canEdit && (
                    <button
                        onClick={openCreateModal}
                        className="flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-500 text-white rounded-lg transition-colors"
                    >
                        <Plus className="w-5 h-5" />
                        Add Learning Path
                    </button>
                )}
            </div>

            <div className="space-y-4">
                {paths.map((path) => {
                    const IconComponent = ICON_MAP[path.icon] || Brain;
                    const isExpanded = expandedPath === path.id;
                    const pathAssignments = assignments[path.id] || [];

                    return (
                        <div
                            key={path.id}
                            className="bg-[#151921] border border-white/5 rounded-xl overflow-hidden"
                        >
                            {/* Path Header */}
                            <div
                                className="flex items-center justify-between p-4 cursor-pointer hover:bg-white/5 transition-colors"
                                onClick={() => toggleExpand(path.id)}
                            >
                                <div className="flex items-center gap-4">
                                    <div className={`w-10 h-10 rounded-lg bg-gradient-to-br ${path.color} flex items-center justify-center`}>
                                        <IconComponent className="w-5 h-5 text-white" />
                                    </div>
                                    <div>
                                        <h3 className="font-semibold text-white">{path.title}</h3>
                                        <p className="text-sm text-gray-400">
                                            {pathAssignments.length} courses assigned · {path.duration}
                                        </p>
                                    </div>
                                </div>
                                <div className="flex items-center gap-3">
                                    {canEdit && (
                                        <>
                                            <button
                                                onClick={(e) => {
                                                    e.stopPropagation();
                                                    openEditModal(path);
                                                }}
                                                className="p-2 text-gray-400 hover:text-white hover:bg-white/10 rounded-lg transition-colors"
                                                title="Edit"
                                            >
                                                <Pencil className="w-4 h-4" />
                                            </button>
                                            <button
                                                onClick={(e) => {
                                                    e.stopPropagation();
                                                    handleDelete(path);
                                                }}
                                                disabled={deleting === path.id}
                                                className="p-2 text-gray-400 hover:text-red-400 hover:bg-red-500/10 rounded-lg transition-colors disabled:opacity-50"
                                                title="Delete"
                                            >
                                                <Trash2 className="w-4 h-4" />
                                            </button>
                                        </>
                                    )}
                                    {hasChanges(path.id) && (
                                        <button
                                            onClick={(e) => {
                                                e.stopPropagation();
                                                saveAssignments(path.id, path.slug);
                                            }}
                                            disabled={saving === path.id}
                                            className="flex items-center gap-2 px-3 py-1.5 bg-blue-600 hover:bg-blue-500 text-white text-sm rounded-lg transition-colors disabled:opacity-50"
                                        >
                                            <Save className="w-4 h-4" />
                                            {saving === path.id ? "Saving..." : "Save Changes"}
                                        </button>
                                    )}
                                    {path.is_popular && (
                                        <span className="px-2 py-1 bg-orange-500/20 text-orange-400 text-xs rounded-full">
                                            Popular
                                        </span>
                                    )}
                                    {!path.is_active && (
                                        <span className="px-2 py-1 bg-red-500/20 text-red-400 text-xs rounded-full">
                                            Inactive
                                        </span>
                                    )}
                                    {isExpanded ? (
                                        <ChevronUp className="w-5 h-5 text-gray-400" />
                                    ) : (
                                        <ChevronDown className="w-5 h-5 text-gray-400" />
                                    )}
                                </div>
                            </div>

                            {/* Course Assignments */}
                            {isExpanded && (
                                <div className="border-t border-white/5 p-4">
                                    <p className="text-sm text-gray-400 mb-4">
                                        Select courses to include in this learning path:
                                    </p>
                                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
                                        {courses.map((course) => {
                                            const isAssigned = pathAssignments.includes(course.id);
                                            return (
                                                <button
                                                    key={course.id}
                                                    onClick={() => toggleCourseAssignment(path.id, course.id)}
                                                    disabled={!canEdit}
                                                    className={`flex items-center gap-3 p-3 rounded-lg border transition-colors text-left ${isAssigned
                                                        ? "bg-blue-500/10 border-blue-500/30 text-white"
                                                        : "bg-white/5 border-white/10 text-gray-400 hover:bg-white/10"
                                                        } ${!canEdit ? "cursor-not-allowed opacity-50" : ""}`}
                                                >
                                                    <div className={`w-5 h-5 rounded flex items-center justify-center ${isAssigned ? "bg-blue-600" : "bg-white/10"
                                                        }`}>
                                                        {isAssigned && <Check className="w-3 h-3 text-white" />}
                                                    </div>
                                                    <div className="flex-1 min-w-0">
                                                        <p className="font-medium truncate">{course.title}</p>
                                                        <p className="text-xs text-gray-500">{course.category} · {course.level}</p>
                                                    </div>
                                                </button>
                                            );
                                        })}
                                    </div>
                                    {courses.length === 0 && (
                                        <p className="text-gray-500 text-sm text-center py-8">
                                            No courses available. Create some courses first.
                                        </p>
                                    )}
                                </div>
                            )}
                        </div>
                    );
                })}
            </div>

            {paths.length === 0 && (
                <div className="text-center py-16 text-gray-400">
                    <MoreHorizontal className="w-12 h-12 mx-auto mb-4 opacity-50" />
                    <p>No learning paths found.</p>
                    <p className="text-sm mt-2">Click &quot;Add Learning Path&quot; to create one.</p>
                </div>
            )}

            {/* Create/Edit Modal */}
            {showCreateModal && (
                <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
                    <div className="bg-[#151921] border border-white/10 rounded-2xl w-full max-w-lg max-h-[90vh] overflow-y-auto">
                        <div className="flex items-center justify-between p-4 border-b border-white/10">
                            <h2 className="text-xl font-bold text-white">
                                {editingPath ? "Edit Learning Path" : "Create Learning Path"}
                            </h2>
                            <button
                                onClick={closeModal}
                                className="p-2 text-gray-400 hover:text-white hover:bg-white/10 rounded-lg"
                            >
                                <X className="w-5 h-5" />
                            </button>
                        </div>

                        <div className="p-4 space-y-4">
                            {/* Title */}
                            <div>
                                <label className="block text-sm font-medium text-gray-300 mb-1">Title *</label>
                                <input
                                    type="text"
                                    value={formData.title}
                                    onChange={(e) => handleFormChange("title", e.target.value)}
                                    className="w-full px-3 py-2 bg-white/5 border border-white/10 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                                    placeholder="e.g., Data Science Expert"
                                />
                            </div>

                            {/* Slug */}
                            <div>
                                <label className="block text-sm font-medium text-gray-300 mb-1">Slug *</label>
                                <input
                                    type="text"
                                    value={formData.slug}
                                    onChange={(e) => handleFormChange("slug", e.target.value)}
                                    className="w-full px-3 py-2 bg-white/5 border border-white/10 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                                    placeholder="e.g., data-science-expert"
                                />
                            </div>

                            {/* Description */}
                            <div>
                                <label className="block text-sm font-medium text-gray-300 mb-1">Description</label>
                                <textarea
                                    value={formData.description}
                                    onChange={(e) => handleFormChange("description", e.target.value)}
                                    rows={3}
                                    className="w-full px-3 py-2 bg-white/5 border border-white/10 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
                                    placeholder="Brief description of this learning path..."
                                />
                            </div>

                            {/* Duration */}
                            <div>
                                <label className="block text-sm font-medium text-gray-300 mb-1">Duration</label>
                                <input
                                    type="text"
                                    value={formData.duration}
                                    onChange={(e) => handleFormChange("duration", e.target.value)}
                                    className="w-full px-3 py-2 bg-white/5 border border-white/10 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                                    placeholder="e.g., 6 Months"
                                />
                            </div>

                            {/* Icon */}
                            <div>
                                <label className="block text-sm font-medium text-gray-300 mb-2">Icon</label>
                                <div className="flex gap-2">
                                    {AVAILABLE_ICONS.map((icon) => {
                                        const Icon = ICON_MAP[icon];
                                        return (
                                            <button
                                                key={icon}
                                                onClick={() => handleFormChange("icon", icon)}
                                                className={`p-3 rounded-lg border transition-colors ${formData.icon === icon
                                                    ? "bg-blue-500/20 border-blue-500"
                                                    : "bg-white/5 border-white/10 hover:bg-white/10"
                                                    }`}
                                            >
                                                <Icon className="w-5 h-5 text-white" />
                                            </button>
                                        );
                                    })}
                                </div>
                            </div>

                            {/* Color */}
                            <div>
                                <label className="block text-sm font-medium text-gray-300 mb-2">Color</label>
                                <div className="flex flex-wrap gap-2">
                                    {AVAILABLE_COLORS.map((color) => (
                                        <button
                                            key={color.value}
                                            onClick={() => handleFormChange("color", color.value)}
                                            className={`w-10 h-10 rounded-lg bg-gradient-to-br ${color.value} border-2 transition-all ${formData.color === color.value
                                                ? "border-white scale-110"
                                                : "border-transparent hover:scale-105"
                                                }`}
                                            title={color.label}
                                        />
                                    ))}
                                </div>
                            </div>

                            {/* Toggles */}
                            <div className="flex gap-6">
                                <label className="flex items-center gap-2 cursor-pointer">
                                    <input
                                        type="checkbox"
                                        checked={formData.is_popular}
                                        onChange={(e) => handleFormChange("is_popular", e.target.checked)}
                                        className="w-4 h-4 rounded border-white/20 bg-white/5 text-blue-600 focus:ring-blue-500"
                                    />
                                    <span className="text-sm text-gray-300">Mark as Popular</span>
                                </label>
                                <label className="flex items-center gap-2 cursor-pointer">
                                    <input
                                        type="checkbox"
                                        checked={formData.is_active}
                                        onChange={(e) => handleFormChange("is_active", e.target.checked)}
                                        className="w-4 h-4 rounded border-white/20 bg-white/5 text-blue-600 focus:ring-blue-500"
                                    />
                                    <span className="text-sm text-gray-300">Active</span>
                                </label>
                            </div>
                        </div>

                        <div className="flex justify-end gap-3 p-4 border-t border-white/10">
                            <button
                                onClick={closeModal}
                                className="px-4 py-2 text-gray-400 hover:text-white transition-colors"
                            >
                                Cancel
                            </button>
                            <button
                                onClick={editingPath ? handleUpdate : handleCreate}
                                disabled={saving === "create" || saving === "update"}
                                className="flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-500 text-white rounded-lg transition-colors disabled:opacity-50"
                            >
                                <Save className="w-4 h-4" />
                                {saving ? "Saving..." : editingPath ? "Update" : "Create"}
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
