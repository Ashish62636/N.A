"use client";

import React from "react";
import { Users, FileText, Lightbulb, Share2 } from "lucide-react";
import Navbar from "../Navbar";

const STATS = [
    { label: "Researchers", value: "120+", icon: Users, color: "text-blue-400" },
    { label: "Publications", value: "2500+", icon: FileText, color: "text-cyan-400" },
    { label: "Patents", value: "100+", icon: Lightbulb, color: "text-yellow-400" },
    { label: "Tech Transfer", value: "80%", icon: Share2, color: "text-purple-400" },
];

export default function FacultyHero() {
    return (
        <div className="relative w-full bg-[#0B0E14] text-white overflow-hidden pb-20 pt-32">
            {/* Background Gradients */}
            <div className="absolute top-0 left-0 w-full h-[600px] bg-linear-to-b from-slate-900 via-[#0B0E14] to-[#0B0E14] pointer-events-none" />
            <div className="absolute top-0 right-1/4 w-[500px] h-[500px] bg-blue-600/10 blur-[120px] rounded-full pointer-events-none" />
            <div className="absolute bottom-0 left-1/4 w-[500px] h-[500px] bg-cyan-500/5 blur-[100px] rounded-full pointer-events-none" />

            <Navbar />

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 flex flex-col items-center text-center">

                {/* Badge */}
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 mb-8 backdrop-blur-sm">
                    <span className="flex h-2 w-2 relative">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
                        <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-500"></span>
                    </span>
                    <span className="text-blue-400 text-xs font-semibold tracking-wider uppercase">
                        World-Class Mentors
                    </span>
                </div>

                {/* Main Heading */}
                <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-6">
                    Meet Our <span className="text-transparent bg-clip-text bg-linear-to-r from-cyan-400 to-blue-500">Expert Faculty</span>
                </h1>

                {/* Subheading */}
                <p className="text-lg md:text-xl text-gray-400 max-w-2xl mb-12 leading-relaxed">
                    Learn from industry pioneers, leading researchers, and award-winning innovators who are shaping the future of technology.
                </p>

                {/* Stats Row */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-8 w-full max-w-5xl">
                    {STATS.map((stat, index) => (
                        <div key={index} className="flex flex-col items-center justify-center p-6 rounded-2xl bg-white/5 border border-white/5 backdrop-blur-sm hover:bg-white/10 transition-all duration-300 hover:-translate-y-1 hover:border-white/10 group">
                            <div className={`mb-4 p-3 rounded-xl bg-slate-900/50 ${stat.color} group-hover:scale-110 transition-transform shadow-lg`}>
                                <stat.icon className="w-6 h-6" />
                            </div>
                            <div className="text-3xl md:text-4xl font-bold text-white mb-2">{stat.value}</div>
                            <div className="text-sm text-gray-400 font-medium uppercase tracking-wide">{stat.label}</div>
                        </div>
                    ))}
                </div>

            </div>
        </div>
    );
}
