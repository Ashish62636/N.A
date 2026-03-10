"use client";

import React, { useState } from "react";
import { Star, ChevronRight, GraduationCap } from "lucide-react";
import { FacultyMember, FacultyDepartment } from "@/types/index";

const DEPARTMENTS: FacultyDepartment[] = ["All", "AI & ML", "Data Science", "Cyber Security", "Cloud Computing", "Robotics"];

interface FacultyGridProps {
    initialFaculty: FacultyMember[];
}

export default function FacultyGrid({ initialFaculty }: FacultyGridProps) {
    const [activeDept, setActiveDept] = useState<FacultyDepartment>("All");

    const filteredFaculty = activeDept === "All"
        ? initialFaculty
        : initialFaculty.filter(member => member.department === activeDept);

    return (
        <section className="py-20 bg-[#0B0E14] min-h-screen">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

                {/* Filters */}
                <div className="flex flex-wrap gap-3 mb-12 justify-center">
                    {DEPARTMENTS.map((dept) => (
                        <button
                            key={dept}
                            onClick={() => setActiveDept(dept)}
                            className={`px-5 py-2.5 rounded-full text-sm font-semibold transition-all duration-300 ${activeDept === dept
                                ? "bg-blue-600 text-white shadow-lg shadow-blue-500/30 scale-105"
                                : "bg-[#151921] text-gray-400 border border-white/5 hover:bg-white/5 hover:text-white"
                                }`}
                        >
                            {dept}
                        </button>
                    ))}
                </div>

                {/* Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {filteredFaculty.map((member) => (
                        <div key={member.id} className="group bg-[#151921] border border-white/5 rounded-2xl overflow-hidden hover:border-blue-500/30 hover:-translate-y-1 transition-all duration-300 relative flex flex-col">

                            {/* Top Banner (Visual) */}
                            <div className="h-20 bg-linear-to-r from-slate-800 to-slate-900 group-hover:from-blue-900/40 group-hover:to-cyan-900/40 transition-colors" />

                            {/* Avatar */}
                            <div className="absolute top-8 left-6">
                                <div className={`h-20 w-20 rounded-2xl ${member.imageColor} border-4 border-[#151921] shadow-xl flex items-center justify-center text-3xl font-bold text-white`}>
                                    {member.name.charAt(0)}
                                </div>
                            </div>

                            {/* Featured Badge */}
                            {member.featured && (
                                <div className="absolute top-4 right-4 bg-yellow-500/10 border border-yellow-500/20 text-yellow-400 px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wide">
                                    Star Faculty
                                </div>
                            )}

                            {/* Content */}
                            <div className="pt-12 p-6 flex-1 flex flex-col">
                                <div className="mb-4">
                                    <h3 className="text-lg font-bold text-white group-hover:text-blue-400 transition-colors">{member.name}</h3>
                                    <p className="text-sm text-blue-400 font-medium mb-1">{member.role}</p>
                                    <div className="flex items-center gap-1.5 text-xs text-gray-500">
                                        <GraduationCap className="w-3.5 h-3.5" />
                                        {member.university}
                                    </div>
                                </div>

                                {/* Skills Tags */}
                                <div className="flex flex-wrap gap-1.5 mb-6">
                                    {member.skills.map(skill => (
                                        <span key={skill} className="text-[10px] bg-white/5 text-gray-300 px-2 py-1 rounded-md border border-white/5">
                                            {skill}
                                        </span>
                                    ))}
                                </div>

                                <div className="mt-auto pt-4 border-t border-white/5 flex items-center justify-between">
                                    <div className="flex items-center gap-1.5">
                                        <Star className="w-4 h-4 text-yellow-500 fill-current" />
                                        <span className="text-white font-bold text-sm">{member.rating}</span>
                                    </div>
                                    <button className="text-xs font-semibold text-gray-400 group-hover:text-white flex items-center gap-1 transition-colors">
                                        View Profile <ChevronRight className="w-3 h-3" />
                                    </button>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Empty State */}
                {filteredFaculty.length === 0 && (
                    <div className="text-center py-20 text-gray-500">
                        No faculty found in this department.
                    </div>
                )}
            </div>
        </section>
    );
}
