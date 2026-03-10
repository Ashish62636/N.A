import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import NewsView from "@/components/news/NewsView";
import Footer from "@/components/Footer";
import { getNewsArticles, getTrendingNews, getFeaturedArticles } from "@/lib/data";

export const metadata: Metadata = {
    title: "News | Neos Astra",
    description: "Stay updated with the latest breakthroughs in AI, Robotics, and Space Technology.",
};

export default async function NewsPage() {
    const [articles, trending, featuredArticles] = await Promise.all([
        getNewsArticles(),
        getTrendingNews(),
        getFeaturedArticles(),
    ]);

    return (
        <main className="min-h-screen bg-[#0B0E14] text-white selection:bg-cyan-500/30 font-sans">
            <Navbar />
            <NewsView articles={articles} trending={trending} featuredArticles={featuredArticles} />
            <Footer />
        </main>
    );
}
