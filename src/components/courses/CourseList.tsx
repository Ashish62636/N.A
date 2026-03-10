"use client";

import React, { useState, useEffect } from "react";
import { Star, Clock, BookOpen, User, Heart, ChevronLeft, ChevronRight, Users, Video, Award } from "lucide-react";
import { Course, CourseCategory } from "@/types/index";

const CATEGORIES: CourseCategory[] = ["All", "AI & ML", "Robotics", "Programming", "IoT", "Quantum"];
const ITEMS_PER_PAGE = 10;

const STATS = [
    { label: "Active Students", value: "50K+", icon: Users, color: "text-blue-400" },
    { label: "Expert Instructors", value: "120+", icon: Award, color: "text-cyan-400" },
    { label: "Course Hours", value: "2000+", icon: Video, color: "text-purple-400" },
    { label: "Success Rate", value: "98%", icon: Star, color: "text-yellow-400" },
];

interface CourseListProps {
    initialCourses: Course[];
    searchQuery?: string;
    pathSlug?: string;
    pathCourseIds?: string[];
}

export default function CourseList({
    initialCourses,
    searchQuery = "",
    pathSlug,
    pathCourseIds = []
}: CourseListProps) {
    const [activeCategory, setActiveCategory] = useState<CourseCategory>("All");

    // Filter by learning path first (if provided)
    const pathFiltered = pathSlug && pathCourseIds.length > 0
        ? initialCourses.filter(course => pathCourseIds.includes(course.id))
        : initialCourses;

    // Filter by category
    const categoryFiltered = activeCategory === "All"
        ? pathFiltered
        : pathFiltered.filter(course => course.category === activeCategory);

    // Then filter by search query
    const filteredCourses = searchQuery
        ? categoryFiltered.filter(course =>
            course.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
            course.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
            course.instructor.toLowerCase().includes(searchQuery.toLowerCase())
        )
        : categoryFiltered;

    // Pagination
    const [currentPage, setCurrentPage] = useState(1);
    const totalPages = Math.ceil(filteredCourses.length / ITEMS_PER_PAGE);
    const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
    const paginatedCourses = filteredCourses.slice(startIndex, startIndex + ITEMS_PER_PAGE);

    // Reset to page 1 when filters change
    useEffect(() => {
        setCurrentPage(1);
    }, [activeCategory, searchQuery, pathSlug]);

    return (
        <section id="course-list" className="py-20 bg-[#0B0E14]">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

                {/* Section Header & Filters */}
                <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center mb-12 gap-8">
                    <div>
                        <h2 className="text-3xl font-bold text-white mb-2">Explore Courses</h2>
                        <p className="text-gray-400">Discover extensive curriculum tailored for your goals.</p>
                    </div>

                    <div className="flex flex-wrap gap-2">
                        {CATEGORIES.map((cat) => (
                            <button
                                key={cat}
                                onClick={() => setActiveCategory(cat)}
                                className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 border ${activeCategory === cat
                                    ? "bg-blue-600 border-blue-600 text-white shadow-lg shadow-blue-500/25"
                                    : "bg-white/5 border-white/10 text-gray-400 hover:bg-white/10 hover:text-white"
                                    }`}
                            >
                                {cat}
                            </button>
                        ))}
                    </div>
                </div>

                {/* Course Grid */}
                {filteredCourses.length === 0 ? (
                    <div className="text-center py-20">
                        <p className="text-gray-400 text-lg">No courses found matching your search.</p>
                        <p className="text-gray-500 text-sm mt-2">Try adjusting your search or category filter.</p>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {paginatedCourses.map((course) => (
                            <div key={course.id} className="group bg-[#151921] rounded-2xl border border-white/5 overflow-hidden hover:border-white/10 hover:shadow-2xl hover:shadow-black/50 transition-all duration-300 flex flex-col">

                                {/* Course Image Area */}
                                <div className={`h-48 w-full bg-gradient-to-br ${course.imageColor} relative p-6 flex flex-col justify-between`}>
                                    <div className="flex justify-between items-start">
                                        {course.badge && (
                                            <span className="bg-black/30 backdrop-blur-md text-white text-xs font-bold px-2.5 py-1 rounded-md border border-white/10">
                                                {course.badge}
                                            </span>
                                        )}
                                        <button className="p-2 rounded-full bg-black/20 backdrop-blur-sm text-white hover:bg-white hover:text-red-500 transition-colors ml-auto">
                                            <Heart className="w-4 h-4" />
                                        </button>
                                    </div>
                                    <div className="text-white/90 text-sm font-medium">{course.level}</div>
                                </div>

                                {/* Content */}
                                <div className="p-6 flex-1 flex flex-col">
                                    <div className="flex justify-between items-start mb-3">
                                        <h3 className="text-lg font-bold text-white line-clamp-2 group-hover:text-blue-400 transition-colors">
                                            {course.title}
                                        </h3>
                                    </div>

                                    <div className="flex items-center gap-2 mb-4">
                                        <div className="flex items-center text-yellow-500 gap-0.5">
                                            <Star className="w-4 h-4 fill-current" />
                                            <span className="font-bold text-sm">{course.rating}</span>
                                        </div>
                                        <span className="text-gray-500 text-sm">({course.reviews})</span>
                                        <span className="text-gray-600 text-xs">•</span>
                                        <span className="text-gray-500 text-sm">{course.students} students</span>
                                    </div>

                                    <div className="flex items-center gap-4 text-xs text-gray-400 mb-6 font-medium">
                                        <div className="flex items-center gap-1.5">
                                            <Clock className="w-3.5 h-3.5" />
                                            {course.duration}
                                        </div>
                                        <div className="flex items-center gap-1.5">
                                            <BookOpen className="w-3.5 h-3.5" />
                                            {course.modules} Modules
                                        </div>
                                        <div className="flex items-center gap-1.5 ml-auto">
                                            <User className="w-3.5 h-3.5" />
                                            {course.instructor}
                                        </div>
                                    </div>

                                    <div className="mt-auto pt-4 border-t border-white/5 flex items-center justify-between">
                                        <div className="flex items-center gap-2">
                                            <span className="text-2xl font-bold text-white">₹{course.price}</span>
                                            {course.originalPrice && (
                                                <span className="text-sm text-gray-600 line-through">₹{course.originalPrice}</span>
                                            )}
                                        </div>
                                        <a
                                            href={`/contact?courseId=${course.id}&courseName=${encodeURIComponent(course.title)}`}
                                            className="flex items-center gap-2 bg-white text-black px-4 py-2 rounded-lg font-bold text-sm hover:bg-gray-200 transition-colors"
                                        >
                                            Learn More
                                        </a>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
                {/* Pagination */}
                {totalPages > 1 && (
                    <div className="mt-16 flex items-center justify-center gap-4">
                        <button
                            onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
                            disabled={currentPage === 1}
                            className="flex items-center gap-2 px-4 py-2 border border-white/10 rounded-full text-white font-medium hover:bg-white/5 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                            <ChevronLeft className="w-4 h-4" /> Previous
                        </button>
                        <span className="text-gray-400">
                            Page {currentPage} of {totalPages}
                        </span>
                        <button
                            onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
                            disabled={currentPage === totalPages}
                            className="flex items-center gap-2 px-4 py-2 border border-white/10 rounded-full text-white font-medium hover:bg-white/5 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                            Next <ChevronRight className="w-4 h-4" />
                        </button>
                    </div>
                )}

                {/* Stats Row */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-16">
                    {STATS.map((stat, index) => (
                        <div key={index} className="flex flex-col items-center justify-center p-6 rounded-2xl bg-white/5 border border-white/5 backdrop-blur-sm hover:bg-white/10 transition-colors group">
                            <div className={`mb-3 p-3 rounded-xl bg-slate-900/50 ${stat.color} group-hover:scale-110 transition-transform`}>
                                <stat.icon className="w-6 h-6" />
                            </div>
                            <div className="text-3xl font-bold text-white mb-1">{stat.value}</div>
                            <div className="text-sm text-gray-400 font-medium uppercase tracking-wide">{stat.label}</div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
