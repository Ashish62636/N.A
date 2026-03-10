"use client";

import React from "react";
import { Sparkles, Bot, Cpu, Rocket, GraduationCap, Search, TrendingUp } from "lucide-react";

export const CATEGORIES = [
    { id: "all", label: "All", icon: Sparkles },
    { id: "trending", label: "Trending", icon: TrendingUp },
    { id: "ai-ml", label: "AI & ML", icon: Bot },
    { id: "robotics", label: "Robotics", icon: Cpu },
    { id: "space-tech", label: "Space Tech", icon: Rocket },
    { id: "education", label: "Education", icon: GraduationCap },
];

/**
 * Converts a category name to its filter slug ID
 * e.g., "AI & ML" → "ai-ml", "Space Tech" → "space-tech"
 */
export function getCategorySlug(category: string): string {
    return category.toLowerCase().replace(/\s*&\s*/g, "-").replace(/\s+/g, "-");
}

interface NewsFiltersProps {
    activeCategory: string;
    onCategoryChange: (category: string) => void;
    searchQuery: string;
    onSearchChange: (query: string) => void;
}

export default function NewsFilters({ activeCategory, onCategoryChange, searchQuery, onSearchChange }: NewsFiltersProps) {
    return (
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 py-6">
            {/* Category Tabs */}
            <div className="flex items-center gap-2 overflow-x-auto pb-2 md:pb-0">
                {CATEGORIES.map((cat) => {
                    const Icon = cat.icon;
                    const isActive = activeCategory === cat.id;
                    return (
                        <button
                            key={cat.id}
                            onClick={() => onCategoryChange(cat.id)}
                            className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-all ${isActive
                                ? "bg-cyan-500/20 text-cyan-400 border border-cyan-500/50"
                                : "bg-slate-800/50 text-slate-400 border border-slate-700 hover:text-white hover:border-slate-600"
                                }`}
                        >
                            <Icon className="w-4 h-4" />
                            {cat.label}
                        </button>
                    );
                })}
            </div>

            {/* Search */}
            <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
                <input
                    type="text"
                    placeholder="Search articles..."
                    value={searchQuery}
                    onChange={(e) => onSearchChange(e.target.value)}
                    className="w-full md:w-64 pl-10 pr-4 py-2 rounded-full bg-slate-800/50 border border-slate-700 text-white placeholder:text-slate-500 focus:outline-none focus:border-cyan-500/50 transition-colors"
                />
            </div>
        </div>
    );
}
