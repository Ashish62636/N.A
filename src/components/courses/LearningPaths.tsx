"use client";

import React from "react";
import { useRouter } from "next/navigation";
import { Brain, Cpu, Atom, Calculator, ArrowRight, Clock, BookOpen, LucideIcon } from "lucide-react";

// Icon mapping for dynamic rendering
const ICON_MAP: Record<string, LucideIcon> = {
    brain: Brain,
    cpu: Cpu,
    atom: Atom,
    calculator: Calculator,
};

// Static paths data (will be used as fallback)
const PATHS = [
    {
        title: "AI Engineer",
        slug: "ai-engineer",
        duration: "9 Months",
        modules: "12 Modules",
        icon: "brain",
        color: "from-purple-600 to-blue-600",
        description: "Master deep learning, neural networks, and NLP. Build next-gen AI applications.",
        popular: true,
    },
    {
        title: "Robotics Expert",
        slug: "robotics-expert",
        duration: "12 Months",
        modules: "15 Modules",
        icon: "cpu",
        color: "from-cyan-500 to-blue-500",
        description: "Design and program autonomous robots. Learn sensor fusion, kinematics, and ROS.",
        popular: false,
    },
    {
        title: "Advanced Science",
        slug: "advanced-science",
        duration: "10 Months",
        modules: "10 Modules",
        icon: "atom",
        color: "from-emerald-500 to-teal-500",
        description: "Explore cutting-edge research in physics, chemistry, and interdisciplinary sciences.",
        popular: false,
    },
    {
        title: "Applied Mathematics",
        slug: "applied-mathematics",
        duration: "8 Months",
        modules: "8 Modules",
        icon: "calculator",
        color: "from-orange-500 to-red-500",
        description: "Master mathematical modeling, statistics, and computational methods.",
        popular: false,
    },
];

export default function LearningPaths() {
    const router = useRouter();

    const handleStartPath = (slug: string) => {
        router.push(`/courses?path=${slug}#course-list`);
    };

    return (
        <section className="py-20 bg-[#0B0E14] relative overflow-hidden">
            {/* Background Elements */}
            <div className="absolute top-1/2 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-white/10 to-transparent" />

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
                    <div>
                        <h2 className="text-3xl md:text-4xl font-bold text-white mb-2">
                            Structured <span className="text-blue-500">Learning Paths</span>
                        </h2>
                        <p className="text-gray-400 max-w-xl">
                            Follow a guided curriculum designed to take you from beginner to job-ready expert in your chosen field.
                        </p>
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {PATHS.map((path, index) => {
                        const IconComponent = ICON_MAP[path.icon] || Brain;

                        return (
                            <div key={index} className="group relative bg-[#151921] border border-white/5 rounded-2xl overflow-hidden hover:border-white/10 transition-all duration-300 hover:-translate-y-1">
                                {/* Hover Gradient Overlay */}
                                <div className="absolute inset-0 bg-gradient-to-b from-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />

                                {path.popular && (
                                    <div className="absolute top-4 right-4 bg-gradient-to-r from-orange-500 to-red-500 text-white text-xs font-bold px-3 py-1 rounded-full shadow-lg">
                                        MOST POPULAR
                                    </div>
                                )}

                                <div className="p-6">
                                    <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${path.color} flex items-center justify-center mb-5 shadow-lg`}>
                                        <IconComponent className="w-6 h-6 text-white" />
                                    </div>

                                    <h3 className="text-xl font-bold text-white mb-2 group-hover:text-blue-400 transition-colors">
                                        {path.title}
                                    </h3>

                                    <p className="text-gray-400 mb-5 text-sm leading-relaxed line-clamp-3">
                                        {path.description}
                                    </p>

                                    <div className="flex items-center gap-4 text-xs text-gray-500 mb-6">
                                        <div className="flex items-center gap-1.5">
                                            <Clock className="w-3.5 h-3.5" />
                                            <span>{path.duration}</span>
                                        </div>
                                        <div className="flex items-center gap-1.5">
                                            <BookOpen className="w-3.5 h-3.5" />
                                            <span>{path.modules}</span>
                                        </div>
                                    </div>

                                    <button
                                        onClick={() => handleStartPath(path.slug)}
                                        className="w-full flex items-center justify-center gap-2 bg-white/5 hover:bg-white/10 border border-white/10 text-white font-semibold py-2.5 rounded-xl transition-all group-hover:border-blue-500/30 group-hover:bg-blue-500/10 group-hover:text-blue-400"
                                    >
                                        Start Path <ArrowRight className="w-4 h-4" />
                                    </button>
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}
