"use client";

import React, { useState } from "react";
import Image from "next/image";
import { Bookmark, Share2, Eye, MessageCircle, Clock, ArrowRight, Loader2, Bot, Cpu, Rocket, GraduationCap, Newspaper } from "lucide-react";
import { NewsArticle } from "@/types/index";

const CATEGORY_GRADIENTS: Record<string, string> = {
    "AI & ML": "from-purple-900/80 via-indigo-900/60 to-slate-900",
    "Robotics": "from-cyan-900/80 via-teal-900/60 to-slate-900",
    "Space Tech": "from-orange-900/80 via-amber-900/60 to-slate-900",
    "Education": "from-emerald-900/80 via-green-900/60 to-slate-900",
};

const CATEGORY_ICONS: Record<string, React.ElementType> = {
    "AI & ML": Bot,
    "Robotics": Cpu,
    "Space Tech": Rocket,
    "Education": GraduationCap,
};

interface NewsGridProps {
    articles: NewsArticle[];
    initialLimit?: number;
}

function ArticleCard({ article }: { article: NewsArticle }) {
    const [imgError, setImgError] = useState(false);
    const hasValidImage = article.image && article.image !== "/images/placeholder.jpg" && !imgError;
    const gradient = CATEGORY_GRADIENTS[article.category] || "from-slate-800 via-slate-900 to-slate-950";
    const FallbackIcon = CATEGORY_ICONS[article.category] || Newspaper;

    const content = (
        <article className="group bg-slate-900/50 border border-slate-800 rounded-2xl overflow-hidden hover:border-slate-700 transition-all h-full">
            {/* Image / Gradient Fallback */}
            <div className="relative h-48 overflow-hidden">
                {hasValidImage ? (
                    <Image
                        src={article.image}
                        alt={article.title}
                        fill
                        sizes="(max-width: 768px) 100vw, 33vw"
                        className="object-cover transition-transform duration-500 group-hover:scale-110"
                        onError={() => setImgError(true)}
                    />
                ) : (
                    <div className={`absolute inset-0 bg-gradient-to-br ${gradient} flex items-center justify-center`}>
                        <FallbackIcon className="w-12 h-12 text-white/15" />
                    </div>
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 to-transparent" />

                {/* Category & Actions */}
                <div className="absolute top-4 left-4 right-4 flex items-start justify-between">
                    <span className={`px-3 py-1 rounded-full text-xs font-semibold border ${article.categoryColor}`}>
                        {article.category}
                    </span>
                    <div className="flex items-center gap-2" onClick={(e) => e.preventDefault()}>
                        <button className="w-8 h-8 rounded-full bg-slate-800/80 backdrop-blur-sm flex items-center justify-center text-slate-400 hover:text-white transition-colors" aria-label="Save article">
                            <Bookmark className="w-4 h-4" />
                        </button>
                        <button className="w-8 h-8 rounded-full bg-slate-800/80 backdrop-blur-sm flex items-center justify-center text-slate-400 hover:text-white transition-colors" aria-label="Share article">
                            <Share2 className="w-4 h-4" />
                        </button>
                    </div>
                </div>
            </div>

            {/* Content */}
            <div className="p-5">
                <h3 className="text-lg font-bold text-white mb-2 group-hover:text-cyan-400 transition-colors line-clamp-2">
                    {article.title}
                </h3>
                <p className="text-slate-400 text-sm mb-4 line-clamp-2">
                    {article.excerpt}
                </p>

                {/* Stats */}
                <div className="flex items-center gap-4 text-slate-500 text-xs mb-4">
                    <span className="flex items-center gap-1">
                        <Eye className="w-3 h-3" />
                        {article.views}
                    </span>
                    <span className="flex items-center gap-1">
                        <MessageCircle className="w-3 h-3" />
                        {article.comments}
                    </span>
                    <span className="flex items-center gap-1">
                        <Clock className="w-3 h-3" />
                        {article.readTime}
                    </span>
                </div>

                {/* Author */}
                <div className="flex items-center justify-between pt-4 border-t border-slate-800">
                    <span className="text-sm text-slate-300">{article.author}</span>
                    <span className="text-xs text-slate-500">{article.date}</span>
                </div>
            </div>
        </article>
    );

    if (article.sourceUrl) {
        return (
            <a href={article.sourceUrl} target="_blank" rel="noopener noreferrer" className="block">
                {content}
            </a>
        );
    }

    return content;
}

export default function NewsGrid({ articles, initialLimit = 10 }: NewsGridProps) {
    const [visibleCount, setVisibleCount] = useState(initialLimit);
    const [isLoading, setIsLoading] = useState(false);

    const visibleArticles = articles.slice(0, visibleCount);
    const hasMore = visibleCount < articles.length;
    const remainingCount = articles.length - visibleCount;

    const handleLoadMore = () => {
        setIsLoading(true);
        // Simulate a small delay for UX feedback
        setTimeout(() => {
            setVisibleCount((prev) => Math.min(prev + 10, articles.length));
            setIsLoading(false);
        }, 300);
    };

    return (
        <div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {visibleArticles.map((article) => (
                    <ArticleCard key={article.id} article={article} />
                ))}
            </div>

            {/* Load More */}
            {hasMore && (
                <div className="flex justify-center mt-8">
                    <button
                        onClick={handleLoadMore}
                        disabled={isLoading}
                        className="flex items-center gap-2 px-6 py-3 rounded-full border border-slate-700 text-slate-400 hover:text-white hover:border-cyan-500 hover:bg-cyan-500/10 transition-all disabled:opacity-50"
                    >
                        {isLoading ? (
                            <>
                                <Loader2 className="w-4 h-4 animate-spin" />
                                Loading...
                            </>
                        ) : (
                            <>
                                Load More Articles ({remainingCount} more)
                                <ArrowRight className="w-4 h-4" />
                            </>
                        )}
                    </button>
                </div>
            )}

            {/* End message when all loaded */}
            {!hasMore && articles.length > initialLimit && (
                <div className="flex justify-center mt-8">
                    <p className="text-slate-500 text-sm">
                        You&apos;ve reached the end • {articles.length} articles total
                    </p>
                </div>
            )}
        </div>
    );
}
