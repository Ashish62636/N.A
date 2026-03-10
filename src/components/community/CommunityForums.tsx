"use client";

import React from "react";
import { Brain, Cpu, Atom, Calculator, MessageSquare, ArrowUpRight, Users } from "lucide-react";
import Link from "next/link";

const TOPICS = [
    {
        id: "ai",
        name: "Artificial Intelligence",
        description: "Deep learning, LLMs, and neural networks discussions.",
        icon: Brain,
        color: "bg-purple-500",
        members: 4200,
        active: 156
    },
    {
        id: "robotics",
        name: "Robotics Engineering",
        description: "ROS, kinematics, and hardware control systems.",
        icon: Cpu,
        color: "bg-blue-500",
        members: 3100,
        active: 89
    },
    {
        id: "science",
        name: "Advanced Sciences",
        description: "Physics simulations and computational chemistry.",
        icon: Atom,
        color: "bg-emerald-500",
        members: 1800,
        active: 45
    },
    {
        id: "math",
        name: "Applied Mathematics",
        description: "Algorithm analysis and cryptography puzzles.",
        icon: Calculator,
        color: "bg-orange-500",
        members: 1200,
        active: 32
    }
];

export default function CommunityForums() {
    return (
        <section className="py-12 bg-[#0B0E14]">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between mb-8">
                    <div>
                        <h2 className="text-2xl font-bold text-white">Active Hubs</h2>
                        <p className="text-gray-400">Join focused discussions in your field of interest.</p>
                    </div>
                    <Link
                        href="/community/discussions"
                        className="text-indigo-400 hover:text-indigo-300 font-medium flex items-center gap-2 transition-colors"
                    >
                        View All <ArrowUpRight className="w-4 h-4" />
                    </Link>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {TOPICS.map((topic) => (
                        <Link
                            key={topic.id}
                            href={`/community/discussions?category=${topic.id}`}
                            className="group bg-[#151921] hover:bg-[#1A1F29] border border-white/5 hover:border-white/10 p-6 rounded-2xl transition-all cursor-pointer block"
                        >
                            <div className="flex items-start gap-5">
                                <div className={`w-12 h-12 rounded-xl ${topic.color}/10 flex items-center justify-center shrink-0`}>
                                    <topic.icon className={`w-6 h-6 ${topic.color.replace('bg-', 'text-')}`} />
                                </div>
                                <div className="flex-1">
                                    <div className="flex items-center justify-between mb-2">
                                        <h3 className="text-lg font-bold text-white group-hover:text-indigo-400 transition-colors">
                                            {topic.name}
                                        </h3>
                                        <div className="flex items-center gap-2 text-xs font-medium text-emerald-400 bg-emerald-500/10 px-2 py-1 rounded-full">
                                            <div className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                                            {topic.active} online
                                        </div>
                                    </div>
                                    <p className="text-gray-400 text-sm mb-4 line-clamp-2">
                                        {topic.description}
                                    </p>
                                    <div className="flex items-center gap-4 text-xs text-gray-500">
                                        <div className="flex items-center gap-1.5">
                                            <Users className="w-3.5 h-3.5" />
                                            {topic.members.toLocaleString()} members
                                        </div>
                                        <div className="flex items-center gap-1.5">
                                            <MessageSquare className="w-3.5 h-3.5" />
                                            Daily discussions
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </Link>
                    ))}
                </div>
            </div>
        </section>
    );
}
