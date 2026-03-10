"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowLeft, Save, Loader2 } from "lucide-react";
import { FacultyMember } from "@/types/database.types";

interface Props {
    member?: FacultyMember;
    isNew?: boolean;
}

const DEPARTMENTS = [
    "AI & Machine Learning",
    "Robotics",
    "Space Sciences",
    "Mathematics",
    "Computer Science",
    "Physics",
    "Engineering",
    "Other",
];

export default function FacultyForm({ member, isNew = false }: Props) {
    const router = useRouter();
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [formData, setFormData] = useState({
        name: member?.name || "",
        title: member?.title || "",
        department: member?.department || DEPARTMENTS[0],
        email: member?.email || "",
        bio: member?.bio || "",
        image_url: member?.image_url || "",
        publications: member?.publications || 0,
        specializations: member?.specializations?.join(", ") || "",
        research_areas: member?.research_areas?.join(", ") || "",
    });

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsSubmitting(true);

        try {
            const url = isNew ? "/api/faculty" : `/api/faculty/${member?.id}`;
            const method = isNew ? "POST" : "PATCH";

            // Parse comma-separated fields into arrays
            const payload = {
                ...formData,
                publications: Number(formData.publications),
                specializations: formData.specializations
                    ? formData.specializations.split(",").map((s) => s.trim()).filter(Boolean)
                    : [],
                research_areas: formData.research_areas
                    ? formData.research_areas.split(",").map((s) => s.trim()).filter(Boolean)
                    : [],
            };

            const response = await fetch(url, {
                method,
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(payload),
            });

            if (response.ok) {
                router.push("/admin/faculty");
                router.refresh();
            }
        } catch (error) {
            console.error("Error saving faculty member:", error);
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
                        {isNew ? "Add Faculty Member" : "Edit Faculty Member"}
                    </h1>
                    <p className="text-slate-400 mt-1">
                        {isNew ? "Create a new faculty profile" : `Editing: ${member?.name}`}
                    </p>
                </div>
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit} className="max-w-3xl">
                <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 space-y-6">
                    {/* Name & Title */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                            <label htmlFor="name" className="block text-sm font-medium text-slate-300 mb-2">
                                Name *
                            </label>
                            <input
                                id="name"
                                type="text"
                                name="name"
                                value={formData.name}
                                onChange={handleChange}
                                required
                                className="w-full px-4 py-3 rounded-lg bg-slate-800 border border-slate-700 text-white placeholder:text-slate-500 focus:outline-none focus:border-cyan-500 transition-colors"
                                placeholder="Dr. John Doe"
                            />
                        </div>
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
                                className="w-full px-4 py-3 rounded-lg bg-slate-800 border border-slate-700 text-white placeholder:text-slate-500 focus:outline-none focus:border-cyan-500 transition-colors"
                                placeholder="Professor of Computer Science"
                            />
                        </div>
                    </div>

                    {/* Department & Email */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                            <label htmlFor="department" className="block text-sm font-medium text-slate-300 mb-2">
                                Department
                            </label>
                            <select
                                id="department"
                                name="department"
                                value={formData.department}
                                onChange={handleChange}
                                className="w-full px-4 py-3 rounded-lg bg-slate-800 border border-slate-700 text-white focus:outline-none focus:border-cyan-500 transition-colors"
                            >
                                {DEPARTMENTS.map((dept) => (
                                    <option key={dept} value={dept}>
                                        {dept}
                                    </option>
                                ))}
                            </select>
                        </div>
                        <div>
                            <label htmlFor="email" className="block text-sm font-medium text-slate-300 mb-2">
                                Email
                            </label>
                            <input
                                id="email"
                                type="email"
                                name="email"
                                value={formData.email}
                                onChange={handleChange}
                                className="w-full px-4 py-3 rounded-lg bg-slate-800 border border-slate-700 text-white placeholder:text-slate-500 focus:outline-none focus:border-cyan-500 transition-colors"
                                placeholder="john.doe@example.com"
                            />
                        </div>
                    </div>

                    {/* Image URL & Publications */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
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
                                className="w-full px-4 py-3 rounded-lg bg-slate-800 border border-slate-700 text-white placeholder:text-slate-500 focus:outline-none focus:border-cyan-500 transition-colors"
                                placeholder="https://..."
                            />
                        </div>
                        <div>
                            <label htmlFor="publications" className="block text-sm font-medium text-slate-300 mb-2">
                                Publications
                            </label>
                            <input
                                id="publications"
                                type="number"
                                name="publications"
                                value={formData.publications}
                                onChange={handleChange}
                                min={0}
                                className="w-full px-4 py-3 rounded-lg bg-slate-800 border border-slate-700 text-white focus:outline-none focus:border-cyan-500 transition-colors"
                            />
                        </div>
                    </div>

                    {/* Bio */}
                    <div>
                        <label htmlFor="bio" className="block text-sm font-medium text-slate-300 mb-2">
                            Bio
                        </label>
                        <textarea
                            id="bio"
                            name="bio"
                            value={formData.bio}
                            onChange={handleChange}
                            rows={4}
                            className="w-full px-4 py-3 rounded-lg bg-slate-800 border border-slate-700 text-white placeholder:text-slate-500 focus:outline-none focus:border-cyan-500 transition-colors resize-none"
                            placeholder="Brief biography..."
                        />
                    </div>

                    {/* Specializations */}
                    <div>
                        <label htmlFor="specializations" className="block text-sm font-medium text-slate-300 mb-2">
                            Specializations
                        </label>
                        <input
                            id="specializations"
                            type="text"
                            name="specializations"
                            value={formData.specializations}
                            onChange={handleChange}
                            className="w-full px-4 py-3 rounded-lg bg-slate-800 border border-slate-700 text-white placeholder:text-slate-500 focus:outline-none focus:border-cyan-500 transition-colors"
                            placeholder="Machine Learning, Deep Learning, NLP"
                        />
                        <p className="text-xs text-slate-500 mt-1">Comma-separated values</p>
                    </div>

                    {/* Research Areas */}
                    <div>
                        <label htmlFor="research_areas" className="block text-sm font-medium text-slate-300 mb-2">
                            Research Areas
                        </label>
                        <input
                            id="research_areas"
                            type="text"
                            name="research_areas"
                            value={formData.research_areas}
                            onChange={handleChange}
                            className="w-full px-4 py-3 rounded-lg bg-slate-800 border border-slate-700 text-white placeholder:text-slate-500 focus:outline-none focus:border-cyan-500 transition-colors"
                            placeholder="Computer Vision, Autonomous Systems"
                        />
                        <p className="text-xs text-slate-500 mt-1">Comma-separated values</p>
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
                                {isNew ? "Create Member" : "Save Changes"}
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
