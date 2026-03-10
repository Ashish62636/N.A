import React from "react";
import Link from "next/link";
import { ArrowUpRight, GraduationCap } from "lucide-react";

// ============================================================================
// STATIC DATA
// ============================================================================

interface LevelCard {
    slug: string;
    title: string;
    grades: string;
    description: string;
    color: string;
    gradientFrom: string;
    gradientTo: string;
    highlightColor: string;
}

const LEVELS: LevelCard[] = [
    {
        slug: "Freshman",
        title: "Freshman",
        grades: "Grades 6–7",
        description: "Begin your STEM journey with foundational AI concepts and creative block-based coding.",
        color: "text-purple-400",
        gradientFrom: "from-purple-500",
        gradientTo: "to-violet-600",
        highlightColor: "group-hover:shadow-purple-500/20",
    },
    {
        slug: "Sophomore",
        title: "Sophomore",
        grades: "Grades 8–9",
        description: "Deepen your understanding with advanced science experiments and data analysis.",
        color: "text-blue-400",
        gradientFrom: "from-blue-500",
        gradientTo: "to-cyan-600",
        highlightColor: "group-hover:shadow-blue-500/20",
    },
    {
        slug: "Junior",
        title: "Junior",
        grades: "Grades 10-12",
        description: "Get hands-on with robotics, IoT devices, and real-world engineering projects.",
        color: "text-green-400",
        gradientFrom: "from-green-500",
        gradientTo: "to-emerald-600",
        highlightColor: "group-hover:shadow-green-500/20",
    },
    {
        slug: "Senior",
        title: "Senior",
        grades: "Grades 12+",
        description: "Master advanced mathematics and its applications in technology and cryptography.",
        color: "text-orange-400",
        gradientFrom: "from-orange-500",
        gradientTo: "to-amber-600",
        highlightColor: "group-hover:shadow-orange-500/20",
    },
];

// ============================================================================
// SUB-COMPONENT
// ============================================================================

function LevelCardItem({ level }: { level: LevelCard }) {
    return (
        <Link
            href={`/courses/${level.slug}`}
            className={`group relative bg-slate-900/50 border border-white/5 rounded-2xl p-6 hover:-translate-y-1 transition-all duration-300 hover:shadow-xl ${level.highlightColor} block`}
        >
            <div className="absolute top-6 right-6 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <ArrowUpRight className="w-5 h-5 text-white/70" />
            </div>

            <div className={`w-12 h-12 rounded-xl bg-linear-to-br ${level.gradientFrom} ${level.gradientTo} flex items-center justify-center mb-6`}>
                <GraduationCap className="w-6 h-6 text-white" />
            </div>

            <div className="mb-3">
                <span className="text-xs font-semibold tracking-wider text-slate-500 uppercase">
                    {level.grades}
                </span>
            </div>

            <h3 className="text-xl font-bold text-white mb-3 group-hover:text-cyan-400 transition-colors">
                {level.title}
            </h3>

            <p className="text-slate-400 text-sm leading-relaxed mb-6">
                {level.description}
            </p>

            <div className="mt-auto">
                <span className="inline-flex items-center text-sm font-medium text-cyan-400 group-hover:text-cyan-300 transition-colors">
                    Explore Program
                    <ArrowUpRight className="w-4 h-4 ml-1" />
                </span>
            </div>
        </Link>
    );
}

// ============================================================================
// MAIN COMPONENT
// ============================================================================

export default function Curriculum() {
    return (
        <section id="curriculum" className="py-20 md:py-32 bg-[#0B0E14] relative overflow-hidden">
            {/* Background Decor */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[500px] bg-cyan-500/5 blur-[120px] rounded-full pointer-events-none" />

            <div className="container mx-auto px-4 md:px-8 lg:px-12 relative z-10">
                <div className="max-w-3xl mb-16">
                    <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">
                        Explore Our <span className="text-transparent bg-clip-text bg-linear-to-r from-cyan-400 to-blue-500">Curriculum</span>
                    </h2>
                    <p className="text-lg text-slate-400 leading-relaxed">
                        From coding your first game to building autonomous robots, our courses are designed to inspire and challenge students at every level.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {LEVELS.map((level) => (
                        <LevelCardItem key={level.slug} level={level} />
                    ))}
                </div>
            </div>
        </section>
    );
}
