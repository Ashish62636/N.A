import { NextResponse } from "next/server";

// ============================================================================
// TYPES
// ============================================================================

export interface RSSArticle {
    title: string;
    link: string;
    source: string;
    pubDate: string;
    description: string;
    imageUrl: string;
    category: string;
}

// ============================================================================
// CONFIG
// ============================================================================

const NEWS_TOPICS = [
    { query: "Artificial Intelligence", category: "Artificial Intelligence" },
    { query: "Science discoveries", category: "Science" },
    { query: "Robotics", category: "Robotics" },
    { query: "STEM Education", category: "STEM Education" },
    { query: "Health Technology", category: "Health Technology" },
    { query: "Space exploration", category: "Space" },
];

const CACHE_DURATION_MS = 10 * 60 * 1000; // 10 minutes
const RESULTS_LIMIT = 9;

// Fallback images per category when RSS has no image
const FALLBACK_IMAGES: Record<string, string> = {
    "Artificial Intelligence":
        "https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&q=80&w=800",
    Science:
        "https://images.unsplash.com/photo-1507413245164-6160d8298b31?auto=format&fit=crop&q=80&w=800",
    Robotics:
        "https://images.unsplash.com/photo-1485827404703-89b55fcc595e?auto=format&fit=crop&q=80&w=800",
    "STEM Education":
        "https://images.unsplash.com/photo-1509228468518-180dd4864904?auto=format&fit=crop&q=80&w=800",
    "Health Technology":
        "https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&q=80&w=800",
    Space:
        "https://images.unsplash.com/photo-1614728894747-a83421e2b9c9?auto=format&fit=crop&q=80&w=800",
};

// ============================================================================
// MEMORY CACHE
// ============================================================================

let cachedArticles: RSSArticle[] | null = null;
let cacheTimestamp = 0;

// ============================================================================
// RSS PARSING HELPERS
// ============================================================================

function extractTagContent(xml: string, tag: string): string {
    // Handle CDATA sections
    const cdataRegex = new RegExp(
        `<${tag}[^>]*>\\s*<!\\[CDATA\\[([\\s\\S]*?)\\]\\]>\\s*</${tag}>`,
        "i"
    );
    const cdataMatch = xml.match(cdataRegex);
    if (cdataMatch) return cdataMatch[1].trim();

    // Plain text content
    const plainRegex = new RegExp(`<${tag}[^>]*>([\\s\\S]*?)</${tag}>`, "i");
    const plainMatch = xml.match(plainRegex);
    return plainMatch ? plainMatch[1].trim() : "";
}

function extractImageFromDescription(description: string): string {
    // Look for <img> src in the description HTML
    const imgMatch = description.match(/<img[^>]+src=["']([^"']+)["']/i);
    if (imgMatch) return imgMatch[1];

    // Look for <media:content> or <enclosure>
    const mediaMatch = description.match(/url=["']([^"']+\.(?:jpg|jpeg|png|webp|gif)[^"']*)["']/i);
    return mediaMatch ? mediaMatch[1] : "";
}

function extractSourceFromDescription(description: string): string {
    // Google News includes source in <font> or <a> tags inside description
    const sourceMatch = description.match(/<a[^>]*>([^<]+)<\/a>\s*$/i);
    if (sourceMatch) return sourceMatch[1].trim();

    const fontMatch = description.match(/<font[^>]*>([^<]+)<\/font>/i);
    return fontMatch ? fontMatch[1].trim() : "Google News";
}

function stripHtml(html: string): string {
    return html
        .replace(/<[^>]*>/g, " ")
        .replace(/&amp;/g, "&")
        .replace(/&lt;/g, "<")
        .replace(/&gt;/g, ">")
        .replace(/&quot;/g, '"')
        .replace(/&#39;/g, "'")
        .replace(/&nbsp;/g, " ")
        .replace(/\s+/g, " ")
        .trim();
}

function extractCleanDescription(descriptionRaw: string, title: string): string {
    // Google News RSS descriptions are mostly HTML source attribution.
    // They often contain truncated tags like <a href="..." (missing closing >).

    let cleaned = descriptionRaw
        // 1. Strip complete HTML tags
        .replace(/<[^>]*>/g, " ")
        // 2. Strip truncated/incomplete HTML tags (e.g. <a href="...")
        .replace(/<[^>]*$/g, " ")
        .replace(/^[^<]*>/g, " ")
        // 3. Decode HTML entities
        .replace(/&amp;/g, "&")
        .replace(/&lt;/g, "<")
        .replace(/&gt;/g, ">")
        .replace(/&quot;/g, '"')
        .replace(/&#39;/g, "'")
        .replace(/&nbsp;/g, " ");

    // After first entity decode, strip any newly revealed HTML tags
    cleaned = cleaned
        .replace(/<[^>]*>/g, " ")
        .replace(/<[^>]*$/g, " ")
        .replace(/\s+/g, " ")
        .trim();

    // If it still contains URLs or is too short, fall back to title
    if (
        !cleaned ||
        cleaned.length < 30 ||
        cleaned.includes("http://") ||
        cleaned.includes("https://") ||
        cleaned.startsWith("<")
    ) {
        return title;
    }

    return cleaned.substring(0, 200);
}

function optimizeImageUrl(url: string): string {
    if (!url) return "";

    // Already an Unsplash URL — append quality/size params
    if (url.includes("unsplash.com")) {
        const base = url.split("?")[0];
        return `${base}?auto=format&fit=crop&q=75&w=800`;
    }

    return url;
}

function parseRSSItems(xml: string, category: string): RSSArticle[] {
    const articles: RSSArticle[] = [];

    // Split by <item> tags
    const items = xml.split(/<item>/i).slice(1); // skip everything before first <item>

    for (const itemXml of items) {
        const itemEnd = itemXml.indexOf("</item>");
        const item = itemEnd !== -1 ? itemXml.substring(0, itemEnd) : itemXml;

        const title = stripHtml(extractTagContent(item, "title"));
        const link = extractTagContent(item, "link");
        const pubDate = extractTagContent(item, "pubDate");
        const descriptionRaw = extractTagContent(item, "description");

        if (!title || !link) continue;

        const imageUrl = optimizeImageUrl(
            extractImageFromDescription(descriptionRaw) ||
            extractImageFromDescription(item) // also check <media:content>
        );
        const source =
            extractTagContent(item, "source") ||
            extractSourceFromDescription(descriptionRaw) ||
            "Google News";
        const description = extractCleanDescription(descriptionRaw, title);

        articles.push({
            title,
            link,
            source: stripHtml(source),
            pubDate,
            description,
            imageUrl: imageUrl || FALLBACK_IMAGES[category] || FALLBACK_IMAGES["Artificial Intelligence"],
            category,
        });
    }

    return articles;
}

// ============================================================================
// FETCH RSS
// ============================================================================

async function fetchTopicFeed(query: string, category: string): Promise<RSSArticle[]> {
    const encodedQuery = encodeURIComponent(query);
    const url = `https://news.google.com/rss/search?q=${encodedQuery}&hl=en&gl=US&ceid=US:en`;

    try {
        const response = await fetch(url, {
            headers: {
                "User-Agent":
                    "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36",
            },
            next: { revalidate: 600 }, // Next.js fetch cache: 10 min
        });

        if (!response.ok) {
            console.warn(`RSS fetch failed for "${query}": ${response.status}`);
            return [];
        }

        const xml = await response.text();
        return parseRSSItems(xml, category);
    } catch (error) {
        console.error(`RSS fetch error for "${query}":`, error);
        return [];
    }
}

export async function fetchAllNews(): Promise<RSSArticle[]> {
    // Check memory cache
    if (cachedArticles && Date.now() - cacheTimestamp < CACHE_DURATION_MS) {
        return cachedArticles;
    }

    // Fetch all topics in parallel
    const results = await Promise.allSettled(
        NEWS_TOPICS.map((topic) => fetchTopicFeed(topic.query, topic.category))
    );

    // Merge and deduplicate by title
    const seenTitles = new Set<string>();
    const allArticles: RSSArticle[] = [];

    for (const result of results) {
        if (result.status !== "fulfilled") continue;
        for (const article of result.value) {
            const normalizedTitle = article.title.toLowerCase().trim();
            if (!seenTitles.has(normalizedTitle)) {
                seenTitles.add(normalizedTitle);
                allArticles.push(article);
            }
        }
    }

    // Sort by newest first
    allArticles.sort(
        (a, b) => new Date(b.pubDate).getTime() - new Date(a.pubDate).getTime()
    );

    // Limit results
    const limited = allArticles.slice(0, RESULTS_LIMIT);

    // Update cache
    cachedArticles = limited;
    cacheTimestamp = Date.now();

    return limited;
}

// ============================================================================
// ROUTE HANDLER
// ============================================================================

export async function GET() {
    try {
        const articles = await fetchAllNews();

        return NextResponse.json(articles, {
            headers: {
                "Cache-Control": "public, s-maxage=600, stale-while-revalidate=300",
            },
        });
    } catch (error) {
        console.error("Homepage news API error:", error);
        return NextResponse.json(
            { error: "Failed to fetch news" },
            { status: 500 }
        );
    }
}
