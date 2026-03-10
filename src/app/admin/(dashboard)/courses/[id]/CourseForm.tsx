"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowLeft, Save, Loader2 } from "lucide-react";
import { Course, FacultyMember } from "@/types/database.types";

interface Props {
    course?: Course;
    isNew?: boolean;
    faculty: FacultyMember[];
}

const CATEGORIES = [
    "AI & Machine Learning",
    "Robotics & IoT",
    "Advanced Science",
    "Applied Mathematics",
    "Computer Science",
    "Data Science",
    "Other",
];

const LEVELS: Course["level"][] = ["Beginner", "Intermediate", "Advanced"];

export default function CourseForm({ course, isNew = false, faculty }: Props) {
    const router = useRouter();
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [error, setError] = useState("");
    const [formData, setFormData] = useState({
        title: course?.title || "",
        description: course?.description || "",
        category: course?.category || CATEGORIES[0],
        level: course?.level || LEVELS[0],
        duration: course?.duration || "",
        price: course?.price || 0,
        rating: course?.rating || 0,
        students: course?.students || 0,
        image_url: course?.image_url || "",
        instructor_id: course?.instructor_id || "",
    });

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsSubmitting(true);
        setError("");

        try {
            const url = isNew ? "/api/courses" : `/api/courses/${course?.id}`;
            const method = isNew ? "POST" : "PATCH";

            const payload = {
                ...formData,
                price: Number(formData.price),
                rating: Number(formData.rating),
                students: Number(formData.students),
                instructor_id: formData.instructor_id || null,
            };

            const response = await fetch(url, {
                method,
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(payload),
            });

            if (response.ok) {
                router.push("/admin/courses");
                router.refresh();
            } else {
                const data = await response.json();
                setError(data.error || "Failed to save course");
            }
        } catch (err) {
            console.error("Error saving course:", err);
            setError("Something went wrong. Please try again.");
        } finally {
            setIsSubmitting(false);
        }
    };

    const handleChange = (
        e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
    ) => {
        setFormData((prev) => ({
            ...prev,
            [e.target.name]: e.target.value,
        }));
    };

    const inputClasses =
        "w-full px-4 py-3 rounded-lg bg-slate-800 border border-slate-700 text-white placeholder:text-slate-500 focus:outline-none focus:border-cyan-500 transition-colors";

    return (
        <div>
            {/* Header */}
            <div className="flex items-center gap-4 mb-8">
                <button
                    onClick={() => router.back()}
                    className="p-2 rounded-lg hover:bg-slate-800 text-slate-400 hover:text-white transition-colors"
                    aria-label="Go back"
                >
                    <ArrowLeft className="w-5 h-5" />
                </button>
                <div>
                    <h1 className="text-3xl font-bold text-white">
                        {isNew ? "Add Course" : "Edit Course"}
                    </h1>
                    <p className="text-slate-400 mt-1">
                        {isNew ? "Create a new course" : `Editing: ${course?.title}`}
                    </p>
                </div>
            </div>

            {/* Error */}
            {error && (
                <div className="mb-6 p-4 rounded-lg bg-red-500/10 border border-red-500/20 text-red-400 text-sm">
                    {error}
                </div>
            )}

            {/* Form */}
            <form onSubmit={handleSubmit} className="max-w-3xl">
                <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 space-y-6">
                    {/* Title & Category */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                            <label htmlFor="title" className="block text-sm font-medium text-slate-300 mb-2">
                                Title *
                            </label>
                            <input
                                id="title"
                                type="text"
                                name="title"
                                value={formData.title}
                                onChange={handleChange}
                                required
                                className={inputClasses}
                                placeholder="Introduction to AI"
                            />
                        </div>
                        <div>
                            <label htmlFor="category" className="block text-sm font-medium text-slate-300 mb-2">
                                Category
                            </label>
                            <select
                                id="category"
                                name="category"
                                value={formData.category}
                                onChange={handleChange}
                                className={inputClasses}
                            >
                                {CATEGORIES.map((cat) => (
                                    <option key={cat} value={cat}>
                                        {cat}
                                    </option>
                                ))}
                            </select>
                        </div>
                    </div>

                    {/* Level & Duration */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                            <label htmlFor="level" className="block text-sm font-medium text-slate-300 mb-2">
                                Level
                            </label>
                            <select
                                id="level"
                                name="level"
                                value={formData.level}
                                onChange={handleChange}
                                className={inputClasses}
                            >
                                {LEVELS.map((lvl) => (
                                    <option key={lvl} value={lvl}>
                                        {lvl}
                                    </option>
                                ))}
                            </select>
                        </div>
                        <div>
                            <label htmlFor="duration" className="block text-sm font-medium text-slate-300 mb-2">
                                Duration
                            </label>
                            <input
                                id="duration"
                                type="text"
                                name="duration"
                                value={formData.duration}
                                onChange={handleChange}
                                className={inputClasses}
                                placeholder="8 weeks"
                            />
                        </div>
                    </div>

                    {/* Price & Instructor */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                            <label htmlFor="price" className="block text-sm font-medium text-slate-300 mb-2">
                                Price ($)
                            </label>
                            <input
                                id="price"
                                type="number"
                                name="price"
                                value={formData.price}
                                onChange={handleChange}
                                min={0}
                                step="0.01"
                                className={inputClasses}
                            />
                        </div>
                        <div>
                            <label htmlFor="instructor_id" className="block text-sm font-medium text-slate-300 mb-2">
                                Instructor
                            </label>
                            <select
                                id="instructor_id"
                                name="instructor_id"
                                value={formData.instructor_id}
                                onChange={handleChange}
                                className={inputClasses}
                            >
                                <option value="">No instructor assigned</option>
                                {faculty.map((member) => (
                                    <option key={member.id} value={member.id}>
                                        {member.name} — {member.department || "General"}
                                    </option>
                                ))}
                            </select>
                        </div>
                    </div>

                    {/* Rating & Students */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                            <label htmlFor="rating" className="block text-sm font-medium text-slate-300 mb-2">
                                Rating (0–5)
                            </label>
                            <input
                                id="rating"
                                type="number"
                                name="rating"
                                value={formData.rating}
                                onChange={handleChange}
                                min={0}
                                max={5}
                                step="0.1"
                                className={inputClasses}
                            />
                        </div>
                        <div>
                            <label htmlFor="students" className="block text-sm font-medium text-slate-300 mb-2">
                                Students Enrolled
                            </label>
                            <input
                                id="students"
                                type="number"
                                name="students"
                                value={formData.students}
                                onChange={handleChange}
                                min={0}
                                className={inputClasses}
                            />
                        </div>
                    </div>

                    {/* Image URL */}
                    <div>
                        <label htmlFor="image_url" className="block text-sm font-medium text-slate-300 mb-2">
                            Image URL
                        </label>
                        <input
                            id="image_url"
                            type="url"
                            name="image_url"
                            value={formData.image_url}
                            onChange={handleChange}
                            className={inputClasses}
                            placeholder="https://..."
                        />
                    </div>

                    {/* Description */}
                    <div>
                        <label htmlFor="description" className="block text-sm font-medium text-slate-300 mb-2">
                            Description
                        </label>
                        <textarea
                            id="description"
                            name="description"
                            value={formData.description}
                            onChange={handleChange}
                            rows={4}
                            className={`${inputClasses} resize-none`}
                            placeholder="Course description..."
                        />
                    </div>
                </div>

                {/* Actions */}
                <div className="flex items-center gap-4 mt-6">
                    <button
                        type="submit"
                        disabled={isSubmitting}
                        className="flex items-center gap-2 px-6 py-3 rounded-lg bg-cyan-600 hover:bg-cyan-500 text-white font-medium transition-colors disabled:opacity-50"
                    >
                        {isSubmitting ? (
                            <>
                                <Loader2 className="w-5 h-5 animate-spin" />
                                Saving...
                            </>
                        ) : (
                            <>
                                <Save className="w-5 h-5" />
                                {isNew ? "Create Course" : "Save Changes"}
                            </>
                        )}
                    </button>
                    <button
                        type="button"
                        onClick={() => router.back()}
                        className="px-6 py-3 rounded-lg border border-slate-700 text-slate-300 hover:bg-slate-800 transition-colors"
                    >
                        Cancel
                    </button>
                </div>
            </form>
        </div>
    );
}
