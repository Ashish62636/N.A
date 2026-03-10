"use client";

import React from "react";
import { BrainCircuit, Bot, ShieldCheck, ArrowUpRight } from "lucide-react";

const LABS = [
    {
        title: "Advanced AI Research Lab",
        description: "Focusing on Generative AI, Large Language Models, and ethical AI deployment in enterprise systems.",
        icon: BrainCircuit,
        color: "group-hover:text-purple-400",
        borderColor: "group-hover:border-purple-500/50",
        bgGradient: "group-hover:from-purple-500/10",
        stat: "15 Active Projects"
    },
    {
        title: "Autonomous Robotics Workshop",
        description: "Developing next-gen swarm robotics, humanoid kinematics, and sensor fusion algorithms.",
        icon: Bot,
        color: "group-hover:text-blue-400",
        borderColor: "group-hover:border-blue-500/50",
        bgGradient: "group-hover:from-blue-500/10",
        stat: "8 Industry Patents"
    },
    {
        title: "Cyber Defense Center",
        description: "Researching quantum-resistant cryptography, zero-trust architectures, and network anomaly detection.",
        icon: ShieldCheck,
        color: "group-hover:text-red-400",
        borderColor: "group-hover:border-red-500/50",
        bgGradient: "group-hover:from-red-500/10",
        stat: "Top 10 Global Ranking"
    }
];

export default function ResearchSection() {
    return (
        <section className="py-24 bg-[#0B0E14] relative overflow-hidden">
            {/* Background elements */}
            <div className="absolute right-0 top-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-slate-800/20 blur-[100px] rounded-full pointer-events-none" />

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
                    <div>
                        <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">
                            Leading <span className="text-blue-500">Research & Innovation</span>
                        </h2>
                        <p className="text-gray-400 max-w-xl text-lg">
                            Our faculty leads cutting-edge research labs that push the boundaries of what's possible in technology.
                        </p>
                    </div>
                    <button className="flex items-center gap-2 text-white border-b border-white/30 pb-1 hover:border-white transition-all">
                        View All Publications <ArrowUpRight className="w-4 h-4" />
                    </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {LABS.map((lab, index) => (
                        <div key={index} className={`group bg-[#151921] border border-white/5 rounded-2xl p-8 relative overflow-hidden transition-all duration-300 ${lab.borderColor}`}>

                            {/* Hover Gradient */}
                            <div className={`absolute inset-0 bg-linear-to-br from-transparent to-transparent ${lab.bgGradient} opacity-0 group-hover:opacity-100 transition-opacity duration-300`} />

                            <div className="relative z-10">
                                <div className={`w-14 h-14 rounded-xl bg-slate-900 border border-white/10 flex items-center justify-center mb-8 ${lab.color} transition-colors`}>
                                    <lab.icon className="w-7 h-7" />
                                </div>

                                <h3 className="text-2xl font-bold text-white mb-4 group-hover:translate-x-1 transition-transform">{lab.title}</h3>

                                <p className="text-gray-400 mb-8 leading-relaxed">
                                    {lab.description}
                                </p>

                                <div className="inline-block px-3 py-1 bg-white/5 rounded-lg text-xs font-mono text-gray-300 border border-white/5">
                                    {lab.stat}
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
