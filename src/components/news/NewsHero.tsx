"use client";

import React, { useState, useEffect, useCallback } from "react";
import Image from "next/image";
import { Eye, Clock, MessageCircle, ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import { NewsArticle } from "@/types/index";

interface NewsHeroProps {
    articles: NewsArticle[];
}

export default function NewsHero({ articles }: NewsHeroProps) {
    const [currentIndex, setCurrentIndex] = useState(0);

    const goToNext = useCallback(() => {
        setCurrentIndex((prev) => (prev + 1) % articles.length);
    }, [articles.length]);

    const goToPrev = useCallback(() => {
        setCurrentIndex((prev) => (prev - 1 + articles.length) % articles.length);
    }, [articles.length]);

    // Auto-advance carousel every 5 seconds
    useEffect(() => {
        const timer = setInterval(goToNext, 5000);
        return () => clearInterval(timer);
    }, [goToNext]);

    if (articles.length === 0) return null;

    const article = articles[currentIndex];

    return (
        <section className="relative w-full rounded-3xl overflow-hidden bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 border border-slate-700/50">
            {/* Background Image */}
            <div className="absolute inset-0">
                <Image
                    src={article.image}
                    alt={article.title}
                    fill
                    sizes="100vw"
                    className="object-cover opacity-30 transition-opacity duration-500"
                    priority
                />
                <div className="absolute inset-0 bg-gradient-to-r from-slate-900 via-slate-900/80 to-transparent" />
            </div>

            {/* Content */}
            <div className="relative z-10 p-8 md:p-12 lg:p-16">
                <div className="max-w-2xl">
                    {/* Category Tag */}
                    <span className={`inline-block px-4 py-1.5 rounded-full border text-xs font-semibold tracking-wider mb-6 ${article.categoryColor}`}>
                        {article.category}
                    </span>

                    {/* Title */}
                    <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white leading-tight mb-4">
                        {article.title}
                    </h1>

                    {/* Excerpt */}
                    <p className="text-slate-400 text-lg mb-6 leading-relaxed line-clamp-3">
                        {article.excerpt}
                    </p>

                    {/* Stats */}
                    <div className="flex items-center gap-6 text-slate-400 text-sm mb-8">
                        <span className="flex items-center gap-2">
                            <Eye className="w-4 h-4" />
                            {article.views}
                        </span>
                        <span className="flex items-center gap-2">
                            <Clock className="w-4 h-4" />
                            {article.readTime}
                        </span>
                        <span className="flex items-center gap-2">
                            <MessageCircle className="w-4 h-4" />
                            {article.comments}
                        </span>
                    </div>

                    {/* CTA Button */}
                    {article.sourceUrl ? (
                        <a
                            href={article.sourceUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white font-semibold px-6 py-3 rounded-full transition-all hover:scale-105 shadow-lg shadow-cyan-500/25"
                        >
                            Read Full Article
                            <ArrowRight className="w-4 h-4" />
                        </a>
                    ) : (
                        <button className="flex items-center gap-2 bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white font-semibold px-6 py-3 rounded-full transition-all hover:scale-105 shadow-lg shadow-cyan-500/25">
                            Read Full Article
                            <ArrowRight className="w-4 h-4" />
                        </button>
                    )}
                </div>
            </div>

            {/* Carousel Controls */}
            <div className="absolute bottom-8 right-8 z-20 flex items-center gap-4">
                <button
                    onClick={goToPrev}
                    className="w-10 h-10 rounded-full border border-slate-600 bg-slate-800/50 backdrop-blur-sm flex items-center justify-center text-slate-400 hover:text-white hover:border-slate-500 transition-colors"
                    aria-label="Previous article"
                >
                    <ChevronLeft className="w-5 h-5" />
                </button>
                <div className="flex items-center gap-2">
                    {articles.map((_, index) => (
                        <button
                            key={index}
                            onClick={() => setCurrentIndex(index)}
                            className={`w-2 h-2 rounded-full transition-colors ${index === currentIndex ? "bg-cyan-400" : "bg-slate-600 hover:bg-slate-500"
                                }`}
                            aria-label={`Go to article ${index + 1}`}
                        />
                    ))}
                </div>
                <button
                    onClick={goToNext}
                    className="w-10 h-10 rounded-full border border-slate-600 bg-slate-800/50 backdrop-blur-sm flex items-center justify-center text-slate-400 hover:text-white hover:border-slate-500 transition-colors"
                    aria-label="Next article"
                >
                    <ChevronRight className="w-5 h-5" />
                </button>
            </div>
        </section>
    );
}
