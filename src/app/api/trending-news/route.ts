import { NextResponse } from "next/server";

interface GoogleNewsItem {
    title: string;
    link: string;
    pubDate: string;
    source: string;
}

const TOPICS = ["AI artificial intelligence", "Robotics", "Space exploration", "Education technology"];

async function fetchGoogleNewsRSS(query: string): Promise<GoogleNewsItem[]> {
    try {
        const encodedQuery = encodeURIComponent(query);
        const url = `https://news.google.com/rss/search?q=${encodedQuery}&hl=en-IN&gl=IN&ceid=IN:en`;

        const res = await fetch(url, {
            next: { revalidate: 1800 }, // Cache for 30 minutes
        });

        if (!res.ok) return [];

        const xml = await res.text();

        // Parse RSS XML items
        const items: GoogleNewsItem[] = [];
        const itemRegex = /<item>([\s\S]*?)<\/item>/g;
        let match;

        while ((match = itemRegex.exec(xml)) !== null && items.length < 4) {
            const itemXml = match[1];
            const title = itemXml.match(/<title>([\s\S]*?)<\/title>/)?.[1]?.replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, "$1") || "";
            const link = itemXml.match(/<link>([\s\S]*?)<\/link>/)?.[1] || "";
            const pubDate = itemXml.match(/<pubDate>([\s\S]*?)<\/pubDate>/)?.[1] || "";
            const source = itemXml.match(/<source[^>]*>([\s\S]*?)<\/source>/)?.[1]?.replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, "$1") || "";

            if (title) {
                items.push({ title, link, pubDate, source });
            }
        }

        return items;
    } catch (error) {
        console.error(`Error fetching news for "${query}":`, error);
        return [];
    }
}

function getCategoryFromTopic(topic: string): { category: string; categoryColor: string } {
    if (topic.includes("AI")) return { category: "AI & ML", categoryColor: "bg-purple-500/10 text-purple-400 border-purple-500/20" };
    if (topic.includes("Robotics")) return { category: "Robotics", categoryColor: "bg-cyan-500/10 text-cyan-400 border-cyan-500/20" };
    if (topic.includes("Space")) return { category: "Space Tech", categoryColor: "bg-orange-500/10 text-orange-400 border-orange-500/20" };
    return { category: "Education", categoryColor: "bg-emerald-500/10 text-emerald-400 border-emerald-500/20" };
}

function formatTimeAgo(dateStr: string): string {
    const date = new Date(dateStr);
    const now = new Date();
    const diffMs = now.getTime() - date.getTime();
    const diffMins = Math.floor(diffMs / 60000);
    const diffHours = Math.floor(diffMs / 3600000);
    const diffDays = Math.floor(diffMs / 86400000);

    if (diffMins < 60) return `${diffMins}m ago`;
    if (diffHours < 24) return `${diffHours}h ago`;
    return `${diffDays}d ago`;
}

// GET - Fetch trending news from Google News RSS
export async function GET() {
    try {
        const allResults = await Promise.all(
            TOPICS.map(async (topic) => {
                const items = await fetchGoogleNewsRSS(topic);
                const { category, categoryColor } = getCategoryFromTopic(topic);

                return items.map((item, index) => ({
                    id: `trending-${topic.replace(/\s+/g, "-").toLowerCase()}-${index}`,
                    category,
                    categoryColor,
                    title: item.title,
                    excerpt: `Source: ${item.source}`,
                    image: "/images/placeholder.jpg",
                    author: item.source || "Google News",
                    date: formatTimeAgo(item.pubDate),
                    views: "Trending",
                    comments: 0,
                    readTime: "2 min read",
                    sourceUrl: item.link,
                }));
            })
        );

        // Interleave results from different topics for variety
        const maxLen = Math.max(...allResults.map((r) => r.length));
        const interleaved = [];
        for (let i = 0; i < maxLen; i++) {
            for (const results of allResults) {
                if (results[i]) interleaved.push(results[i]);
            }
        }

        return NextResponse.json(interleaved);
    } catch (error) {
        console.error("Error fetching trending news:", error);
        return NextResponse.json([], { status: 200 });
    }
}
