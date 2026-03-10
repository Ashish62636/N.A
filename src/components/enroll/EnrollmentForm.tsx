"use client";

import React, { useState } from "react";
import Link from "next/link";
import { GraduationCap, Loader2, CheckCircle2, Check } from "lucide-react";

const GENDER_OPTIONS = ["Male", "Female"];
const CLASS_OPTIONS = ["6th", "7th", "8th", "9th"];
const COURSE_LEVELS = [
    { id: "freshman", title: "Freshman", grades: "Grades 6–7" },
    { id: "sophomore", title: "Sophomore", grades: "Grades 8–9" },
    { id: "junior", title: "Junior", grades: "Grades 10–12" },
    { id: "senior", title: "Senior", grades: "Grades 12+" },
];

export default function EnrollmentForm() {
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [isSuccess, setIsSuccess] = useState(false);
    const [error, setError] = useState("");
    const [selectedCourses, setSelectedCourses] = useState<string[]>([]);

    const [formData, setFormData] = useState({
        name: "",
        dob: "",
        gender: "",
        class: "",
        phone: "",
        email: "",
        school: "",
        guardian_name: "",
        message: "",
    });

    const calculateAge = (dob: string): number => {
        if (!dob) return 0;
        const birthDate = new Date(dob);
        const today = new Date();
        let age = today.getFullYear() - birthDate.getFullYear();
        const monthDiff = today.getMonth() - birthDate.getMonth();
        if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
            age--;
        }
        return age;
    };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
        setFormData((prev) => ({
            ...prev,
            [e.target.name]: e.target.value,
        }));
        setError("");
    };

    const toggleCourse = (courseId: string) => {
        setSelectedCourses((prev) =>
            prev.includes(courseId)
                ? prev.filter((id) => id !== courseId)
                : [...prev, courseId]
        );
        setError("");
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError("");

        if (selectedCourses.length === 0) {
            setError("Please select at least one course to enroll in.");
            return;
        }

        setIsSubmitting(true);

        try {
            const age = calculateAge(formData.dob);
            const selectedLevelTitles = COURSE_LEVELS
                .filter((l) => selectedCourses.includes(l.id))
                .map((l) => l.title);

            const response = await fetch("/api/enroll", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    ...formData,
                    age,
                    course_ids: selectedCourses,
                    course_titles: selectedLevelTitles,
                }),
            });

            if (!response.ok) {
                const data = await response.json();
                throw new Error(data.error || "Failed to submit enrollment");
            }

            setIsSuccess(true);
            setFormData({
                name: "",
                dob: "",
                gender: "",
                class: "",
                phone: "",
                email: "",
                school: "",
                guardian_name: "",
                message: "",
            });
            setSelectedCourses([]);
        } catch (err) {
            setError(err instanceof Error ? err.message : "Something went wrong");
        } finally {
            setIsSubmitting(false);
        }
    };

    if (isSuccess) {
        return (
            <div className="bg-slate-900/50 border border-slate-800 rounded-2xl p-8 text-center">
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-emerald-500/10 mb-6">
                    <CheckCircle2 className="w-8 h-8 text-emerald-400" />
                </div>
                <h3 className="text-2xl font-bold text-white mb-2">Enrollment Submitted!</h3>
                <p className="text-slate-400 mb-6">
                    We&apos;ve received your enrollment request. Our team will reach out to
                    confirm the details within 24 hours.
                </p>
                <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
                    <button
                        onClick={() => setIsSuccess(false)}
                        className="px-6 py-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-medium transition-colors"
                    >
                        Submit Another
                    </button>
                    <Link
                        href="/courses"
                        className="px-6 py-3 rounded-xl bg-linear-to-r from-emerald-500 to-cyan-600 hover:from-emerald-400 hover:to-cyan-500 text-white font-medium transition-all"
                    >
                        Explore Courses
                    </Link>
                </div>
            </div>
        );
    }

    const inputClasses =
        "w-full px-4 py-3 rounded-xl bg-slate-800 border border-slate-700 text-white placeholder:text-slate-500 focus:outline-none focus:border-emerald-500 transition-colors";

    return (
        <form onSubmit={handleSubmit} className="bg-slate-900/50 border border-slate-800 rounded-2xl p-8">
            <h2 className="text-2xl font-bold text-white mb-6">Student Enrollment</h2>

            {/* Error */}
            {error && (
                <div className="mb-6 p-4 rounded-lg bg-red-500/10 border border-red-500/20 text-red-400 text-sm">
                    {error}
                </div>
            )}

            <div className="space-y-5">
                {/* Full Name */}
                <div>
                    <label htmlFor="enroll-name" className="block text-sm font-medium text-slate-300 mb-2">
                        Student Full Name *
                    </label>
                    <input
                        type="text"
                        id="enroll-name"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                        className={inputClasses}
                        placeholder="Enter student name"
                    />
                </div>

                {/* DOB and Gender */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                        <label htmlFor="enroll-dob" className="block text-sm font-medium text-slate-300 mb-2">
                            Date of Birth *
                        </label>
                        <input
                            type="date"
                            id="enroll-dob"
                            name="dob"
                            value={formData.dob}
                            onChange={handleChange}
                            required
                            className={inputClasses}
                        />
                        {formData.dob && (
                            <p className="text-xs text-slate-500 mt-1">Age: {calculateAge(formData.dob)} years</p>
                        )}
                    </div>
                    <div>
                        <label htmlFor="enroll-gender" className="block text-sm font-medium text-slate-300 mb-2">
                            Gender *
                        </label>
                        <select
                            id="enroll-gender"
                            name="gender"
                            value={formData.gender}
                            onChange={handleChange}
                            required
                            className={inputClasses}
                        >
                            <option value="">Select gender</option>
                            {GENDER_OPTIONS.map((opt) => (
                                <option key={opt} value={opt}>{opt}</option>
                            ))}
                        </select>
                    </div>
                </div>

                {/* Class and School */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                        <label htmlFor="enroll-class" className="block text-sm font-medium text-slate-300 mb-2">
                            Class / Grade *
                        </label>
                        <select
                            id="enroll-class"
                            name="class"
                            value={formData.class}
                            onChange={handleChange}
                            required
                            className={inputClasses}
                        >
                            <option value="">Select class</option>
                            {CLASS_OPTIONS.map((opt) => (
                                <option key={opt} value={opt}>{opt}</option>
                            ))}
                        </select>
                    </div>
                    <div>
                        <label htmlFor="enroll-school" className="block text-sm font-medium text-slate-300 mb-2">
                            School / Institution
                        </label>
                        <input
                            type="text"
                            id="enroll-school"
                            name="school"
                            value={formData.school}
                            onChange={handleChange}
                            className={inputClasses}
                            placeholder="Enter school name"
                        />
                    </div>
                </div>

                {/* Phone and Email */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                        <label htmlFor="enroll-phone" className="block text-sm font-medium text-slate-300 mb-2">
                            Phone Number *
                        </label>
                        <input
                            type="tel"
                            id="enroll-phone"
                            name="phone"
                            value={formData.phone}
                            onChange={handleChange}
                            required
                            className={inputClasses}
                            placeholder="+91 98765 43210"
                        />
                    </div>
                    <div>
                        <label htmlFor="enroll-email" className="block text-sm font-medium text-slate-300 mb-2">
                            Email Address *
                        </label>
                        <input
                            type="email"
                            id="enroll-email"
                            name="email"
                            value={formData.email}
                            onChange={handleChange}
                            required
                            className={inputClasses}
                            placeholder="parent@example.com"
                        />
                    </div>
                </div>

                {/* Guardian Name */}
                <div>
                    <label htmlFor="enroll-guardian" className="block text-sm font-medium text-slate-300 mb-2">
                        Parent / Guardian Name *
                    </label>
                    <input
                        type="text"
                        id="enroll-guardian"
                        name="guardian_name"
                        value={formData.guardian_name}
                        onChange={handleChange}
                        required
                        className={inputClasses}
                        placeholder="Enter guardian name"
                    />
                </div>

                {/* Course Selection */}
                <div>
                    <label className="block text-sm font-medium text-slate-300 mb-3">
                        Select Courses * <span className="text-slate-500">(pick one or more)</span>
                    </label>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        {COURSE_LEVELS.map((level) => {
                            const isSelected = selectedCourses.includes(level.id);
                            return (
                                <button
                                    key={level.id}
                                    type="button"
                                    onClick={() => toggleCourse(level.id)}
                                    className={`relative flex items-start gap-3 p-4 rounded-xl border text-left transition-all ${isSelected
                                        ? "bg-emerald-500/10 border-emerald-500/40 ring-1 ring-emerald-500/20"
                                        : "bg-slate-800/50 border-slate-700 hover:border-slate-600"
                                        }`}
                                >
                                    {/* Checkbox Indicator */}
                                    <div
                                        className={`shrink-0 mt-0.5 w-5 h-5 rounded-md border-2 flex items-center justify-center transition-colors ${isSelected
                                            ? "bg-emerald-500 border-emerald-500"
                                            : "border-slate-600"
                                            }`}
                                    >
                                        {isSelected && <Check className="w-3 h-3 text-white" />}
                                    </div>
                                    <div className="min-w-0">
                                        <p className="text-sm font-medium text-white truncate">{level.title}</p>
                                        <p className="text-xs text-slate-500 mt-1">{level.grades}</p>
                                    </div>
                                </button>
                            );
                        })}
                    </div>
                    {selectedCourses.length > 0 && (
                        <p className="text-xs text-emerald-400 mt-2">
                            {selectedCourses.length} course{selectedCourses.length > 1 ? "s" : ""} selected
                        </p>
                    )}
                </div>

                {/* Message (Optional) */}
                <div>
                    <label htmlFor="enroll-message" className="block text-sm font-medium text-slate-300 mb-2">
                        Additional Message <span className="text-slate-500">(Optional)</span>
                    </label>
                    <textarea
                        id="enroll-message"
                        name="message"
                        value={formData.message}
                        onChange={handleChange}
                        rows={3}
                        className={`${inputClasses} resize-none`}
                        placeholder="Any specific questions or requirements..."
                    />
                </div>

                {/* Submit */}
                <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full flex items-center justify-center gap-2 px-6 py-4 rounded-xl bg-linear-to-r from-emerald-500 to-cyan-600 hover:from-emerald-400 hover:to-cyan-500 text-white font-semibold transition-all disabled:opacity-50"
                >
                    {isSubmitting ? (
                        <>
                            <Loader2 className="w-5 h-5 animate-spin" />
                            Submitting Enrollment...
                        </>
                    ) : (
                        <>
                            <GraduationCap className="w-5 h-5" />
                            Submit Enrollment
                        </>
                    )}
                </button>
            </div>

            <p className="mt-4 text-xs text-slate-500 text-center">
                By submitting, you agree to our terms and privacy policy.
            </p>
        </form>
    );
}
