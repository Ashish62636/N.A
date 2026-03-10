import React from "react";
import Image from "next/image";
import { Brain, Cpu, Rocket, Code2, Users, ShieldCheck, Zap, Globe } from "lucide-react";
import type { Feature, SecondaryFeature } from "../types";

// ============================================================================
// STATIC DATA - Extracted outside component to prevent recreation on render
// ============================================================================

const FEATURES: Feature[] = [
    {
        title: "Think Creatively",
        description: "Unlock potential with creative coding.",
        iconName: "Brain",
        gradient: "from-pink-500 to-purple-600",
        image: "https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&q=80&w=600",
    },
    {
        title: "Hands-on Experiential Learning",
        description: "Build robots, circuits, and IoT devices.",
        iconName: "Cpu",
        gradient: "from-cyan-500 to-blue-600",
        image: "https://images.unsplash.com/photo-1581092160562-40aa08e78837?auto=format&fit=crop&q=80&w=600",
    },
    {
        title: "Building Confidence",
        description: "Present projects to global peers.",
        iconName: "Rocket",
        gradient: "from-violet-500 to-fuchsia-600",
        image: "https://images.unsplash.com/photo-1517048676732-d65bc937f952?auto=format&fit=crop&q=80&w=600",
    },
    {
        title: "Specialized Learning Infrastructure",
        description: "Access advanced tools and platforms for AI, robotics, and more.",
        iconName: "Code2",
        gradient: "from-blue-500 to-indigo-600",
        image: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&q=80&w=600",
    },
    {
        title: "Certified & Expert Mentors",
        description: "Learn from certified instructors and industry experts who bring real-world experience to every session.",
        iconName: "ShieldCheck",
        gradient: "from-emerald-500 to-teal-600",
        image: "https://images.unsplash.com/photo-1524178232363-1fb2b075b655?auto=format&fit=crop&q=80&w=600",
    },
    {
        title: "Advanced Curriculum",
        description: "Structured programs in AI, robotics, and coding designed to stay ahead of the technology curve.",
        iconName: "Brain",
        gradient: "from-amber-500 to-orange-600",
        image: "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&q=80&w=600",
    },
    {
        title: "Identifying Inner Talents & Strengths",
        description: "Personalized assessments and mentoring to discover each student's unique abilities and passions.",
        iconName: "Users",
        gradient: "from-rose-500 to-pink-600",
        image: "https://images.unsplash.com/photo-1529390079861-591de354faf5?auto=format&fit=crop&q=80&w=600",
    },
    {
        title: "Sci-Tech Equipments",
        description: "State-of-the-art lab kits, sensors, and development boards for immersive hands-on learning.",
        iconName: "Zap",
        gradient: "from-yellow-500 to-lime-600",
        image: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&q=80&w=600",
    },
];

const SECONDARY_FEATURES: SecondaryFeature[] = [
    { title: "Cognitive Skills", iconName: "Zap", color: "bg-blue-500/10 text-blue-400" },
    { title: "Collaborative Execution", iconName: "Globe", color: "bg-purple-500/10 text-purple-400" },
    { title: "Communication Skills", iconName: "Users", color: "bg-pink-500/10 text-pink-400" },
    { title: "Digital & Technical Fluency", iconName: "ShieldCheck", color: "bg-green-500/10 text-green-400" },
];

const STAT_IMAGES = {
    code: "https://images.unsplash.com/photo-1504639725590-34d0984388bd?auto=format&fit=crop&q=80&w=400",
    robot: "https://images.unsplash.com/photo-1485827404703-89b55fcc595e?auto=format&fit=crop&q=80&w=400",
};

// ============================================================================
// ICON MAP - Maps string names to components (avoids JSX in data)
// ============================================================================

const ICON_MAP: Record<string, React.ComponentType<{ className?: string }>> = {
    Brain,
    Cpu,
    Rocket,
    Code2,
    Zap,
    Globe,
    Users,
    ShieldCheck,
};

// ============================================================================
// SUB-COMPONENTS
// ============================================================================

interface FeatureCardProps {
    feature: Feature;
}

function FeatureCard({ feature }: FeatureCardProps) {
    const IconComponent = ICON_MAP[feature.iconName];
    return (
        <div className="group relative flex flex-col rounded-2xl bg-slate-900 border border-white/10 hover:border-white/20 transition-all duration-300 hover:-translate-y-2 overflow-hidden h-[320px]">
            {/* Content Section */}
            <div className="p-6 relative z-10">
                <div className={`inline-flex p-3 rounded-xl bg-linear-to-br ${feature.gradient} mb-4 shadow-lg`}>
                    {IconComponent && <IconComponent className="w-8 h-8 text-white" />}
                </div>
                <h3 className="text-xl font-bold text-white mb-2">{feature.title}</h3>
                <p className="text-gray-400 text-sm">{feature.description}</p>
            </div>

            {/* Image Section */}
            <div className="mt-auto relative h-32 overflow-hidden">
                <div className="absolute inset-0 bg-linear-to-t from-slate-900 via-transparent to-transparent z-10" />
                <Image
                    src={feature.image}
                    alt={feature.title}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-110 opacity-60 group-hover:opacity-100"
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
                />
            </div>

            {/* Decorative Glow */}
            <div className={`absolute top-0 right-0 w-full h-full bg-linear-to-br ${feature.gradient} opacity-0 group-hover:opacity-5 transition-opacity duration-300 pointer-events-none`} />
        </div>
    );
}

interface SecondaryFeatureBadgeProps {
    feature: SecondaryFeature;
}

function SecondaryFeatureBadge({ feature }: SecondaryFeatureBadgeProps) {
    const IconComponent = ICON_MAP[feature.iconName];
    return (
        <div className="flex items-center gap-4 p-4 rounded-xl bg-slate-900 border border-white/5 hover:border-white/20 transition-colors">
            <div className={`p-2 rounded-lg ${feature.color}`}>
                {IconComponent && <IconComponent className="h-4 w-4" />}
            </div>
            <span className="font-semibold text-gray-200">{feature.title}</span>
        </div>
    );
}

interface StatCardProps {
    value: string;
    label: string;
    gradient?: string;
    textColor?: string;
}

function StatCard({ value, label, gradient, textColor = "text-white" }: StatCardProps) {
    const valueClass = gradient
        ? `text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r ${gradient}`
        : `text-4xl font-bold ${textColor}`;
    return (
        <div className="h-40 rounded-2xl bg-slate-800/50 border border-white/10 backdrop-blur-md p-6 flex flex-col justify-end transform hover:scale-105 transition-transform duration-500">
            <span className={valueClass}>{value}</span>
            <span className="text-sm text-gray-400">{label}</span>
        </div>
    );
}

// ============================================================================
// MAIN COMPONENT - Server Component (no 'use client' needed)
// ============================================================================

export default function Features() {
    return (
        <section className="py-20 w-full bg-slate-950 relative">
            <div className="container mx-auto px-4 md:px-8 lg:px-12">
                <div className="mb-12">
                    <h2 className="text-3xl font-bold text-white mb-2">How We Help You Become NEXT-GEN Innovators</h2>
                    <div className="h-1 w-20 bg-cyan-500 rounded-full" />
                </div>

                {/* Top Grid: Feature Cards */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-20">
                    {FEATURES.map((feature) => (
                        <FeatureCard key={feature.title} feature={feature} />
                    ))}
                </div>

                {/* Bottom Split Section */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                    <div>
                        <h2 className="text-3xl font-bold text-white mb-4">Future-Ready Skills</h2>
                        <p className="text-gray-400 mb-8 leading-relaxed">
                            Our curriculum is designed to go beyond textbooks. We focus on applied mathematics,
                            algorithmic thinking, and the ethical use of technology to shape the leaders of tomorrow.
                        </p>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            {SECONDARY_FEATURES.map((f) => (
                                <SecondaryFeatureBadge key={f.title} feature={f} />
                            ))}
                        </div>
                    </div>

                    {/* Visual Abstract graphic */}
                    <div className="relative">
                        <div className="absolute inset-0 bg-linear-to-r from-cyan-500 to-purple-600 rounded-full blur-[100px] opacity-20" />
                        <div className="relative grid grid-cols-2 gap-4">
                            <div className="space-y-4 translate-y-8">
                                <StatCard value="100%" label="Parent Satisfaction Guaranteed" gradient="from-cyan-400 to-blue-500" />
                                <div className="h-56 rounded-2xl bg-slate-800/80 border border-white/10 backdrop-blur-md overflow-hidden relative">
                                    <Image
                                        src={STAT_IMAGES.code}
                                        alt="Code"
                                        fill
                                        className="object-cover opacity-60"
                                        sizes="(max-width: 768px) 50vw, 25vw"
                                    />
                                </div>
                            </div>
                            <div className="space-y-4">
                                <div className="h-56 rounded-2xl bg-slate-800/80 border border-white/10 backdrop-blur-md overflow-hidden relative">
                                    <Image
                                        src={STAT_IMAGES.robot}
                                        alt="Robot"
                                        fill
                                        className="object-cover opacity-60"
                                        sizes="(max-width: 768px) 50vw, 25vw"
                                    />
                                </div>
                                <div className="h-40 rounded-2xl bg-linear-to-br from-purple-900/50 to-slate-900/50 border border-white/10 backdrop-blur-md p-6 flex flex-col justify-end transform hover:scale-105 transition-transform duration-500">
                                    <span className="text-5xl font-bold text-white">10+</span>
                                    <span className="text-sm text-gray-400">Innovative Products Developed</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
