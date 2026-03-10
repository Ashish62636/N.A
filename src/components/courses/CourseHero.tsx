"use client";

import React, { useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Search } from "lucide-react";
import Navbar from "../Navbar";


export default function CourseHero() {
    const router = useRouter();
    const searchParams = useSearchParams();
    const [searchQuery, setSearchQuery] = useState(searchParams.get("search") || "");

    const handleSearch = (e: React.FormEvent) => {
        e.preventDefault();
        const params = new URLSearchParams();
        if (searchQuery.trim()) {
            params.set("search", searchQuery.trim());
        }
        router.push(`/courses${params.toString() ? `?${params.toString()}` : ""}`);
    };

    return (
        <div className="relative w-full bg-[#0B0E14] text-white overflow-hidden pb-20 pt-32">
            {/* Background Gradients - Matching the global theme */}
            <div className="absolute top-0 left-0 w-full h-[500px] bg-gradient-to-b from-blue-900/20 to-transparent pointer-events-none" />
            <div className="absolute top-20 right-0 w-[500px] h-[500px] bg-cyan-500/10 blur-[100px] rounded-full pointer-events-none" />

            <Navbar />

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 flex flex-col items-center text-center">

                {/* Badge */}
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 mb-8 backdrop-blur-sm">
                    <span className="flex h-2 w-2 relative">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75"></span>
                        <span className="relative inline-flex rounded-full h-2 w-2 bg-cyan-500"></span>
                    </span>
                    <span className="text-cyan-400 text-xs font-semibold tracking-wider uppercase">
                        World Class Education
                    </span>
                </div>

                {/* Main Heading */}
                <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-6">
                    Master <span className="bg-gradient-to-r from-cyan-400 to-blue-600 bg-clip-text text-transparent">AI & Robotics</span>
                </h1>

                {/* Subheading */}
                <p className="text-lg md:text-xl text-gray-400 max-w-2xl mb-10 leading-relaxed">
                    Join the future of tech with industry-led courses. Hands-on projects, expert mentorship, and lifetime access to cutting-edge curriculum.
                </p>

                {/* Search Bar */}
                <form onSubmit={handleSearch} className="w-full max-w-2xl relative group">
                    <div className="absolute -inset-1 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-full opacity-30 group-hover:opacity-50 blur transition duration-200"></div>
                    <div className="relative flex items-center bg-[#151921] border border-white/10 rounded-full p-2 shadow-2xl">
                        <Search className="ml-4 w-6 h-6 text-gray-400" />
                        <input
                            type="text"
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            placeholder="Search for courses, skills, or topics..."
                            className="w-full bg-transparent border-none focus:ring-0 focus:outline-none text-white placeholder-gray-500 px-4 py-2 text-lg"
                        />
                        <button
                            type="submit"
                            className="bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-500 hover:to-cyan-400 text-white px-8 py-3 rounded-full font-semibold transition-all shadow-lg shadow-cyan-500/20"
                        >
                            Search
                        </button>
                    </div>
                </form>


            </div>
        </div>
    );
}
