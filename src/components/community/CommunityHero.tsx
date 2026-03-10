"use client";

import React from "react";
import { Users, Sparkles, ArrowRight, Github, MessageSquare } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

export default function CommunityHero() {
    return (
        <section className="relative pt-32 pb-20 overflow-hidden">
            {/* Background Effects */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-indigo-600/10 rounded-full blur-[120px] -z-10" />
            <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-cyan-600/10 rounded-full blur-[100px] -z-10" />

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <div className="text-center max-w-3xl mx-auto mb-16">
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-sm font-medium mb-6">
                        <Sparkles className="w-4 h-4" />
                        <span>Join 10,000+ Innovators</span>
                    </div>

                    <h1 className="text-5xl md:text-6xl font-bold text-white mb-6 tracking-tight">
                        Where <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 via-purple-400 to-cyan-400">Great Minds</span> <br />
                        Build Together
                    </h1>

                    <p className="text-lg text-gray-400 mb-8 leading-relaxed">
                        Connect with developers, researchers, and students. Share projects, get feedback,
                        and collaborate on the next generation of AI and Robotics innovations.
                    </p>

                    <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                        <Link href="/community/discussions" className="w-full sm:w-auto">
                            <button className="w-full px-8 py-3.5 bg-indigo-600 hover:bg-indigo-500 text-white rounded-full font-semibold transition-all hover:scale-105 flex items-center justify-center gap-2 shadow-lg shadow-indigo-600/25">
                                <MessageSquare className="w-5 h-5" />
                                Join Discussion
                            </button>
                        </Link>
                        <button className="w-full sm:w-auto px-8 py-3.5 bg-white/5 hover:bg-white/10 border border-white/10 text-white rounded-full font-semibold transition-all flex items-center justify-center gap-2">
                            <Github className="w-5 h-5" />
                            Contribute Code
                        </button>
                    </div>
                </div>

                {/* Stats Grid */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto">
                    {[
                        { label: "Members", value: "10k+", icon: Users, color: "text-blue-400" },
                        { label: "Discussions", value: "2.5k+", icon: MessageSquare, color: "text-purple-400" },
                        { label: "Projects", value: "500+", icon: Github, color: "text-emerald-400" },
                        { label: "Events", value: "120+", icon: Sparkles, color: "text-orange-400" },
                    ].map((stat, idx) => (
                        <div key={idx} className="p-4 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-sm hover:bg-white/10 transition-colors text-center">
                            <stat.icon className={`w-6 h-6 mx-auto mb-2 ${stat.color}`} />
                            <div className="text-2xl font-bold text-white mb-1">{stat.value}</div>
                            <div className="text-sm text-gray-400">{stat.label}</div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
