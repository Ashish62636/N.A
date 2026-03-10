"use client";

import React from "react";
import Image from "next/image";
import {
    Bot,
    Rocket,
    Music,
    Cpu,
    Sparkles,
    Newspaper,
    ArrowRight,
} from "lucide-react";
import { HomePageNewsData } from "@/lib/data";

// ============================================================================
// TYPES
// ============================================================================

interface NewsGridItemData {
    id: string;
    category: string;
    iconName: string;
    color: string;
    title: string;
    description: string;
    readTime: string;
    sourceUrl?: string;
}

interface Props {
    newsData: HomePageNewsData;
}

// ============================================================================
// FALLBACK DATA (when database is empty)
// ============================================================================

const FALLBACK_FEATURED = {
    title: "Robots Help Scientists Explore Mars!",
    description: "Little robots are now helping scientists look for water and signs of life on the red planet. These rovers are smart enough to navigate rocks and storms!",
    image: "https://images.unsplash.com/photo-1614728894747-a83421e2b9c9?auto=format&fit=crop&q=80&w=1000",
    category: "Space Tech",
    sourceUrl: undefined as string | undefined,
};

const FALLBACK_ITEMS: NewsGridItemData[] = [
    {
        id: "1",
        category: "AI & Arts",
        iconName: "Music",
        color: "text-pink-400 bg-pink-400/10 border-pink-400/20",
        title: "AI Creates New Music!",
        description: "Computers are learning to write their own songs and melodies. Listen to the first AI symphony!",
        readTime: "2 min"
    },
    {
        id: "2",
        category: "Robotics",
        iconName: "Bot",
        color: "text-green-400 bg-green-400/10 border-green-400/20",
        title: "Tiny Robots Fix Pipes",
        description: "Small cute robots can crawl inside pipes to find leaks without digging up the ground.",
        readTime: "3 min"
    },
    {
        id: "3",
        category: "Space",
        iconName: "Rocket",
        color: "text-purple-400 bg-purple-400/10 border-purple-400/20",
        title: "New Telescope Finds Planets",
        description: "A powerful new space telescope can see planets far away that might have water.",
        readTime: "4 min"
    },
    {
        id: "4",
        category: "Health Tech",
        iconName: "Cpu",
        color: "text-orange-400 bg-orange-400/10 border-orange-400/20",
        title: "Smart Clothes for Health",
        description: "Clothes that can check your heart rate and tell if you're healthy while you run.",
        readTime: "3 min"
    }
];

// ============================================================================
// ICON MAP
// ============================================================================

const ICON_MAP: Record<string, React.ComponentType<{ className?: string }>> = {
    Music,
    Bot,
    Rocket,
    Cpu,
    Sparkles,
};

// ============================================================================
// SUB-COMPONENTS
// ============================================================================

function NewsGridItem({ item }: { item: NewsGridItemData }) {
    const Icon = ICON_MAP[item.iconName] || Bot;

    const content = (
        <div className="bg-slate-800/40 border border-white/5 rounded-2xl p-5 hover:bg-slate-800/80 transition-all duration-300 group cursor-pointer hover:shadow-lg hover:shadow-cyan-900/10 hover:-translate-y-1 h-full">
            <div className="flex justify-between items-start mb-4">
                <div className={`w-10 h-10 rounded-xl ${item.color} border flex items-center justify-center`}>
                    <Icon className="w-5 h-5" />
                </div>
                <span className="text-[10px] uppercase font-bold tracking-wider text-gray-500 bg-slate-950/50 px-2 py-1 rounded border border-white/5">
                    {item.category}
                </span>
            </div>
            <h4 className="text-lg font-bold text-white mb-2 group-hover:text-cyan-400 transition-colors">
                {item.title}
            </h4>
            <p className="text-sm text-gray-400 mb-4 line-clamp-2 leading-relaxed">
                {item.description}
            </p>
            <div className="flex items-center justify-between mt-auto pt-4 border-t border-white/5">
                <span className="text-xs text-gray-500 font-medium">{item.readTime} read</span>
                <span className="text-xs font-bold text-cyan-400 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300 flex items-center gap-1">
                    Read More <ArrowRight className="w-3 h-3" />
                </span>
            </div>
        </div>
    );

    if (item.sourceUrl) {
        return (
            <a href={item.sourceUrl} target="_blank" rel="noopener noreferrer" className="block">
                {content}
            </a>
        );
    }

    return content;
}



// ============================================================================
// MAIN COMPONENT
// ============================================================================

export default function TechNews({ newsData }: Props) {
    // Use database data or fallback to static data
    const featured = newsData.featured || FALLBACK_FEATURED;
    const gridItems = newsData.gridItems.length > 0 ? newsData.gridItems : FALLBACK_ITEMS;

    return (
        <div id="news" className="py-20 bg-[#0B1121] relative overflow-hidden">
            {/* Background Decorative Elements */}
            <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-blue-600/10 rounded-full blur-3xl pointer-events-none"></div>
            <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-purple-600/10 rounded-full blur-3xl pointer-events-none"></div>

            <div className="container mx-auto px-4 md:px-8 lg:px-12 relative z-10">
                {/* Header - Centered */}
                <div className="text-center mb-12">
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 mb-6">
                        <Newspaper className="w-4 h-4 text-cyan-400" />
                        <span className="text-xs font-medium text-cyan-200 uppercase tracking-wider">EdTech Weekly</span>
                    </div>

                    <h2 className="text-4xl md:text-6xl font-bold text-white mb-6 leading-tight">
                        Today in AI{" "}
                        <span className="text-transparent bg-clip-text bg-linear-to-r from-cyan-400 to-purple-500">
                            & Technology
                        </span>
                    </h2>

                    <p className="text-lg text-gray-400 mb-8 max-w-2xl mx-auto">
                        Daily AI, Robotics & Tech news explained simply for young minds. Stay curious and explore the future!
                    </p>

                    <div className="flex flex-wrap gap-4 justify-center">
                        {['Updated Daily', 'Student-Friendly', 'Safe Content'].map((tag, i) => (
                            <div key={i} className="flex items-center gap-2 px-4 py-2 rounded-full bg-slate-800 border border-white/5 text-sm text-gray-300 hover:border-cyan-500/30 transition-colors">
                                <span className="w-1.5 h-1.5 rounded-full bg-cyan-500 shadow-[0_0_10px_rgba(6,182,212,0.8)]"></span>
                                {tag}
                            </div>
                        ))}
                    </div>
                </div>

                {/* Featured Card - Full Width Hero */}
                <div className="mb-10">
                    {featured.sourceUrl ? (
                        <a href={featured.sourceUrl} target="_blank" rel="noopener noreferrer" className="relative group block">
                            <div className="absolute inset-0 bg-linear-to-r from-blue-600 to-purple-600 rounded-3xl blur opacity-20 group-hover:opacity-30 transition-opacity duration-500"></div>
                            <div className="relative rounded-3xl bg-linear-to-br from-slate-800 to-slate-900 border border-white/10 p-1 overflow-hidden transform transition-all duration-300 hover:-translate-y-1">
                                <div className="grid grid-cols-1 lg:grid-cols-5">
                                    {/* Image Section */}
                                    <div className="relative h-64 sm:h-72 lg:h-auto lg:col-span-3 overflow-hidden rounded-t-[20px] lg:rounded-l-[20px] lg:rounded-tr-none">
                                        <Image
                                            src={featured.image}
                                            alt={featured.title}
                                            fill
                                            sizes="(max-width: 1024px) 100vw, 60vw"
                                            className="object-cover transition-transform duration-700 group-hover:scale-105"
                                        />
                                        <div className="absolute inset-0 bg-linear-to-t lg:bg-linear-to-r from-slate-900/80 via-transparent to-transparent"></div>
                                        <div className="absolute top-4 left-4 px-3 py-1 bg-blue-600/90 backdrop-blur-md border border-white/10 text-white text-xs font-bold rounded-full shadow-lg">
                                            {featured.category || "Today's Big Tech Update"}
                                        </div>
                                    </div>
                                    {/* Text Section */}
                                    <div className="p-6 sm:p-8 lg:p-10 lg:col-span-2 flex flex-col justify-center">
                                        <h3 className="text-2xl lg:text-3xl font-bold text-white mb-4 group-hover:text-cyan-400 transition-colors leading-tight">
                                            {featured.title}
                                        </h3>
                                        <p className="text-gray-400 mb-6 leading-relaxed line-clamp-3 lg:line-clamp-4">
                                            {featured.description}
                                        </p>
                                        <span className="inline-flex items-center gap-2 text-sm font-bold text-white bg-white/5 hover:bg-white/10 border border-white/10 px-5 py-2.5 rounded-xl transition-all hover:border-cyan-500/50 hover:shadow-[0_0_20px_rgba(6,182,212,0.1)] group/btn w-fit">
                                            Read Full Story <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
                                        </span>
                                    </div>
                                </div>
                            </div>
                        </a>
                    ) : (
                        <div className="relative group">
                            <div className="absolute inset-0 bg-linear-to-r from-blue-600 to-purple-600 rounded-3xl blur opacity-20 group-hover:opacity-30 transition-opacity duration-500"></div>
                            <div className="relative rounded-3xl bg-linear-to-br from-slate-800 to-slate-900 border border-white/10 p-1 overflow-hidden transform transition-all duration-300 hover:-translate-y-1">
                                <div className="grid grid-cols-1 lg:grid-cols-5">
                                    <div className="relative h-64 sm:h-72 lg:h-auto lg:col-span-3 overflow-hidden rounded-t-[20px] lg:rounded-l-[20px] lg:rounded-tr-none">
                                        <Image
                                            src={featured.image}
                                            alt={featured.title}
                                            fill
                                            sizes="(max-width: 1024px) 100vw, 60vw"
                                            className="object-cover transition-transform duration-700 group-hover:scale-105"
                                        />
                                        <div className="absolute inset-0 bg-linear-to-t lg:bg-linear-to-r from-slate-900/80 via-transparent to-transparent"></div>
                                        <div className="absolute top-4 left-4 px-3 py-1 bg-blue-600/90 backdrop-blur-md border border-white/10 text-white text-xs font-bold rounded-full shadow-lg">
                                            {featured.category || "Today's Big Tech Update"}
                                        </div>
                                    </div>
                                    <div className="p-6 sm:p-8 lg:p-10 lg:col-span-2 flex flex-col justify-center">
                                        <h3 className="text-2xl lg:text-3xl font-bold text-white mb-4 group-hover:text-cyan-400 transition-colors leading-tight">
                                            {featured.title}
                                        </h3>
                                        <p className="text-gray-400 mb-6 leading-relaxed line-clamp-3 lg:line-clamp-4">
                                            {featured.description}
                                        </p>
                                        <button className="flex items-center gap-2 text-sm font-bold text-white bg-white/5 hover:bg-white/10 border border-white/10 px-5 py-2.5 rounded-xl transition-all hover:border-cyan-500/50 hover:shadow-[0_0_20px_rgba(6,182,212,0.1)] group/btn w-fit">
                                            Read Full Story <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}
                </div>

                {/* News Grid - 4 columns */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                    {gridItems.map((item) => (
                        <NewsGridItem key={item.id} item={item} />
                    ))}
                </div>
            </div>
        </div>
    );
}
