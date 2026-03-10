"use client";

import React, { useState, useEffect } from "react";
import NewsHero from "./NewsHero";
import NewsFilters, { getCategorySlug } from "./NewsFilters";
import NewsGrid from "./NewsGrid";
import { NewsArticle } from "@/types/index";
import { Loader2 } from "lucide-react";

interface NewsViewProps {
    articles: NewsArticle[];
    trending: unknown[];
    featuredArticles: NewsArticle[];
}

export default function NewsView({ articles, featuredArticles }: NewsViewProps) {
    const [activeCategory, setActiveCategory] = useState("all");
    const [searchQuery, setSearchQuery] = useState("");
    const [trendingArticles, setTrendingArticles] = useState<NewsArticle[]>([]);
    const [trendingLoading, setTrendingLoading] = useState(false);
    const [trendingFetched, setTrendingFetched] = useState(false);

    // Fetch trending articles on demand when "trending" tab is selected
    useEffect(() => {
        if (activeCategory === "trending" && !trendingFetched) {
            setTrendingLoading(true);
            fetch("/api/trending-news")
                .then((res) => res.json())
                .then((data: NewsArticle[]) => {
                    setTrendingArticles(data);
                    setTrendingFetched(true);
                })
                .catch((err) => {
                    console.error("Failed to fetch trending news:", err);
                })
                .finally(() => setTrendingLoading(false));
        }
    }, [activeCategory, trendingFetched]);

    // Determine which articles to display
    const displayArticles =
        activeCategory === "trending"
            ? trendingArticles
            : articles
                .filter(
                    (article) =>
                        activeCategory === "all" ||
                        getCategorySlug(article.category) === activeCategory
                )
                .filter(
                    (article) =>
                        searchQuery === "" ||
                        article.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                        article.excerpt.toLowerCase().includes(searchQuery.toLowerCase())
                );

    return (
        <div className="min-h-screen bg-[#0B0E14] pt-24 pb-20">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Featured Hero Carousel */}
                {featuredArticles.length > 0 && <NewsHero articles={featuredArticles} />}

                {/* Filter Tabs */}
                <NewsFilters
                    activeCategory={activeCategory}
                    onCategoryChange={setActiveCategory}
                    searchQuery={searchQuery}
                    onSearchChange={setSearchQuery}
                />

                {/* Loading state for trending */}
                {activeCategory === "trending" && trendingLoading ? (
                    <div className="flex flex-col items-center justify-center py-20 gap-4">
                        <Loader2 className="w-8 h-8 text-cyan-400 animate-spin" />
                        <p className="text-slate-400 text-sm">
                            Fetching trending news...
                        </p>
                    </div>
                ) : (
                    /* Articles Grid — full width, 3 columns */
                    <NewsGrid articles={displayArticles} />
                )}
            </div>
        </div>
    );
}
