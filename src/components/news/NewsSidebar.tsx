"use client";

import React from "react";
import { TrendingUp, Mail, ArrowRight } from "lucide-react";
import { TrendingItem } from "@/types/index";

interface NewsSidebarProps {
    trending: TrendingItem[];
}

const POPULAR_TAGS = [
    "#AI", "#Robotics", "#SpaceTech", "#Quantum", "#BioTech",
    "#CleanEnergy", "#VR", "#Blockchain", "#IoT", "#5G",
];

// Sub-components
function TrendingWidget({ trending }: { trending: TrendingItem[] }) {
    return (
        <div className="bg-slate-900/50 border border-slate-800 rounded-2xl p-6">
            <div className="flex items-center gap-2 mb-6">
                <TrendingUp className="w-5 h-5 text-cyan-400" />
                <h3 className="text-lg font-bold text-white">Trending Now</h3>
            </div>

            <div className="space-y-4">
                {trending.map((item, index) => {
                    const content = (
                        <div className="flex items-start gap-3 group cursor-pointer">
                            <span className="flex items-center justify-center w-6 h-6 rounded-full bg-cyan-500/20 text-cyan-400 text-xs font-bold shrink-0">
                                {index + 1}
                            </span>
                            <div className="flex-1 min-w-0">
                                <h4 className="text-sm text-slate-300 group-hover:text-cyan-400 transition-colors line-clamp-2">
                                    {item.title}
                                </h4>
                                <span className="text-xs text-slate-500">{item.views} views</span>
                            </div>
                        </div>
                    );

                    if (item.sourceUrl) {
                        return (
                            <a key={item.id} href={item.sourceUrl} target="_blank" rel="noopener noreferrer" className="block">
                                {content}
                            </a>
                        );
                    }

                    return <div key={item.id}>{content}</div>;
                })}
            </div>
        </div>
    );
}

function NewsletterWidget() {
    return (
        <div className="bg-gradient-to-br from-slate-900 to-slate-800 border border-slate-700 rounded-2xl p-6">
            <div className="flex items-center gap-2 mb-4">
                <Mail className="w-5 h-5 text-cyan-400" />
                <h3 className="text-lg font-bold text-white">Stay Informed</h3>
            </div>
            <p className="text-sm text-slate-400 mb-4">
                Get the latest tech news delivered to your inbox weekly.
            </p>
            <div className="space-y-3">
                <input
                    type="email"
                    placeholder="Your email address"
                    className="w-full px-4 py-3 rounded-xl bg-slate-800 border border-slate-700 text-white placeholder:text-slate-500 focus:outline-none focus:border-cyan-500/50 transition-colors"
                />
                <button className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white font-semibold px-4 py-3 rounded-xl transition-all hover:scale-[1.02]">
                    Subscribe Now
                    <ArrowRight className="w-4 h-4" />
                </button>
            </div>
        </div>
    );
}

function TagsWidget() {
    return (
        <div className="bg-slate-900/50 border border-slate-800 rounded-2xl p-6">
            <h3 className="text-lg font-bold text-white mb-4">Popular Tags</h3>
            <div className="flex flex-wrap gap-2">
                {POPULAR_TAGS.map((tag) => (
                    <span
                        key={tag}
                        className="px-3 py-1.5 rounded-full bg-slate-800 border border-slate-700 text-slate-400 text-sm hover:text-cyan-400 hover:border-cyan-500/50 transition-colors cursor-pointer"
                    >
                        {tag}
                    </span>
                ))}
            </div>
        </div>
    );
}

export default function NewsSidebar({ trending }: NewsSidebarProps) {
    return (
        <aside className="space-y-6">
            <TrendingWidget trending={trending} />
            <NewsletterWidget />
            <TagsWidget />
        </aside>
    );
}
