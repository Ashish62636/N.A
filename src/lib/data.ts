import { Course, FacultyMember, NewsArticle, TrendingItem } from "@/types/index";
import { CoursesService } from "@/lib/services/courses.service";
import { FacultyService } from "@/lib/services/faculty.service";
import { NewsService } from "@/lib/services/news.service";

// ============================================================================
// SERVICE FUNCTIONS - Fetching from Supabase Database
// ============================================================================

/**
 * Get all courses from the database
 * Maps database fields to the frontend Course type
 */
export async function getCourses(): Promise<Course[]> {
    try {
        const dbCourses = await CoursesService.getAllCourses();

        return dbCourses.map((course, index) => ({
            id: course.id,
            title: course.title,
            category: (course.category || "AI & ML") as Course["category"],
            rating: course.rating || 4.5,
            reviews: Math.floor((course.students || 0) * 0.15), // Estimate reviews from students
            students: formatStudentCount(course.students || 0),
            duration: course.duration || "20h",
            modules: Math.floor(Math.random() * 50) + 30, // TODO: Add to database
            instructor: (course as any).faculty?.name || "Instructor",
            price: course.price || 99,
            originalPrice: course.price ? Math.round(course.price * 1.5) : undefined,
            level: (course.level || "Beginner") as Course["level"],
            imageColor: getGradientColor(index),
            badge: index === 0 ? "Bestseller" : undefined,
        }));
    } catch (error) {
        console.error("Error fetching courses:", error);
        return [];
    }
}

/**
 * Get all faculty members from the database
 * Maps database fields to the frontend FacultyMember type
 */
export async function getFaculty(): Promise<FacultyMember[]> {
    try {
        const dbFaculty = await FacultyService.getAllFaculty();

        return dbFaculty.map((member, index) => ({
            id: member.id,
            name: member.name,
            role: member.title,
            department: (member.department || "AI & ML") as FacultyMember["department"],
            rating: 4.5 + (Math.random() * 0.5), // TODO: Add to database
            students: member.publications ? member.publications * 25 : 500,
            skills: member.specializations || ["Research", "Teaching"],
            imageColor: getBgColor(index),
            featured: index < 3,
            university: `PhD, ${member.department || "University"}`,
        }));
    } catch (error) {
        console.error("Error fetching faculty:", error);
        return [];
    }
}

/**
 * Get all news articles from the database
 * Maps database fields to the frontend NewsArticle type
 */
export async function getNewsArticles(): Promise<NewsArticle[]> {
    try {
        const dbNews = await NewsService.getAllNews();

        return dbNews.map((article, index) => ({
            id: article.id,
            category: article.category.toUpperCase(),
            categoryColor: getCategoryColor(article.category),
            title: article.title,
            excerpt: article.summary || "",
            image: article.image_url || `https://images.unsplash.com/photo-1677442136019-21780ecad995?w=800`,
            author: article.author || "Editorial Team",
            date: formatDate(article.published_date),
            views: formatViews(article.views || 0),
            comments: Math.floor((article.views || 0) * 0.02),
            readTime: `${Math.floor(Math.random() * 5) + 3} min`,
            sourceUrl: article.source_url,
        }));
    } catch (error) {
        console.error("Error fetching news:", error);
        return [];
    }
}

/**
 * Get featured articles for hero carousel (top 10 by views)
 */
export async function getFeaturedArticles(): Promise<NewsArticle[]> {
    try {
        const dbNews = await NewsService.getMostViewedNews(10);

        return dbNews.map((article) => ({
            id: article.id,
            category: article.category.toUpperCase(),
            categoryColor: getCategoryColor(article.category),
            title: article.title,
            excerpt: article.summary || "",
            image: article.image_url || `https://images.unsplash.com/photo-1677442136019-21780ecad995?w=800`,
            author: article.author || "Editorial Team",
            date: formatDate(article.published_date),
            views: formatViews(article.views || 0),
            comments: Math.floor((article.views || 0) * 0.02),
            readTime: `${Math.floor(Math.random() * 5) + 3} min`,
            sourceUrl: article.source_url,
        }));
    } catch (error) {
        console.error("Error fetching featured articles:", error);
        return [];
    }
}

/**
 * Get trending news items from the database
 */
export async function getTrendingNews(): Promise<TrendingItem[]> {
    try {
        const dbNews = await NewsService.getTrendingNews(5);

        return dbNews.map((article, index) => ({
            id: index + 1,
            title: article.title,
            views: formatViews(article.views || 0),
            sourceUrl: article.source_url,
        }));
    } catch (error) {
        console.error("Error fetching trending news:", error);
        return [];
    }
}

// Icon mapping for news categories
const CATEGORY_ICON_MAP: Record<string, string> = {
    "ai & ml": "Music",
    "artificial intelligence": "Cpu",
    "robotics": "Bot",
    "space tech": "Rocket",
    "space": "Rocket",
    "technology": "Cpu",
    "education": "Music",
    "stem education": "Music",
    "science": "Sparkles",
    "health technology": "Cpu",
    "trends": "Sparkles",
};

const CATEGORY_COLOR_MAP: Record<string, string> = {
    "ai & ml": "text-pink-400 bg-pink-400/10 border-pink-400/20",
    "artificial intelligence": "text-pink-400 bg-pink-400/10 border-pink-400/20",
    "robotics": "text-green-400 bg-green-400/10 border-green-400/20",
    "space tech": "text-purple-400 bg-purple-400/10 border-purple-400/20",
    "space": "text-purple-400 bg-purple-400/10 border-purple-400/20",
    "technology": "text-orange-400 bg-orange-400/10 border-orange-400/20",
    "education": "text-cyan-400 bg-cyan-400/10 border-cyan-400/20",
    "stem education": "text-cyan-400 bg-cyan-400/10 border-cyan-400/20",
    "science": "text-blue-400 bg-blue-400/10 border-blue-400/20",
    "health technology": "text-orange-400 bg-orange-400/10 border-orange-400/20",
    "trends": "text-blue-400 bg-blue-400/10 border-blue-400/20",
};

export interface HomePageNewsData {
    featured: {
        title: string;
        description: string;
        image: string;
        category: string;
        sourceUrl?: string;
    } | null;
    gridItems: Array<{
        id: string;
        category: string;
        iconName: string;
        color: string;
        title: string;
        description: string;
        readTime: string;
        sourceUrl?: string;
    }>;
}

/**
 * Get news for the home page TechNews section
 * Fetches live Google News RSS articles. Falls back to Supabase if RSS fails.
 */
export async function getHomePageNews(): Promise<HomePageNewsData> {
    try {
        // Try live Google News RSS first
        const { fetchAllNews } = await import("@/app/api/homepage-news/route");
        const rssArticles = await fetchAllNews();

        if (rssArticles.length > 0) {
            // First article → featured hero card
            const first = rssArticles[0];
            const featured = {
                title: first.title,
                description: first.description || first.title,
                image: first.imageUrl,
                category: first.category,
                sourceUrl: first.link,
            };

            // Remaining articles → grid cards (up to 4)
            const gridItems = rssArticles.slice(1, 5).map((article, index) => {
                const categoryKey = article.category.toLowerCase();
                return {
                    id: `rss-${index}`,
                    category: article.category,
                    iconName: CATEGORY_ICON_MAP[categoryKey] || "Cpu",
                    color: CATEGORY_COLOR_MAP[categoryKey] || "text-gray-400 bg-gray-400/10 border-gray-400/20",
                    title: article.title,
                    description: article.description || "",
                    readTime: `${Math.floor(Math.random() * 3) + 2} min`,
                    sourceUrl: article.link,
                };
            });

            return { featured, gridItems };
        }
    } catch (error) {
        console.warn("RSS fetch failed, falling back to Supabase:", error);
    }

    // Fallback: Supabase news
    try {
        const dbNews = await NewsService.getTrendingNews(5);
        if (dbNews.length === 0) return { featured: null, gridItems: [] };

        const featuredArticle = dbNews[0];
        const featured = {
            title: featuredArticle.title,
            description: featuredArticle.summary || featuredArticle.title,
            image: featuredArticle.image_url || "https://images.unsplash.com/photo-1614728894747-a83421e2b9c9?auto=format&fit=crop&q=80&w=1000",
            category: featuredArticle.category,
            sourceUrl: featuredArticle.source_url,
        };

        const gridItems = dbNews.slice(1, 5).map((article) => {
            const categoryKey = article.category.toLowerCase();
            return {
                id: article.id,
                category: article.category,
                iconName: CATEGORY_ICON_MAP[categoryKey] || "Cpu",
                color: CATEGORY_COLOR_MAP[categoryKey] || "text-gray-400 bg-gray-400/10 border-gray-400/20",
                title: article.title,
                description: article.summary || "",
                readTime: `${Math.floor(Math.random() * 3) + 2} min`,
                sourceUrl: article.source_url,
            };
        });

        return { featured, gridItems };
    } catch (error) {
        console.error("Error fetching home page news:", error);
        return { featured: null, gridItems: [] };
    }
}

// ============================================================================
// HELPER FUNCTIONS
// ============================================================================

function formatStudentCount(count: number): string {
    if (count >= 1000) {
        return `${(count / 1000).toFixed(1)}k`.replace(".0k", "k");
    }
    return count.toString();
}

function formatViews(count: number): string {
    if (count >= 1000) {
        return `${(count / 1000).toFixed(1)}K`;
    }
    return count.toString();
}

function formatDate(dateString: string): string {
    const date = new Date(dateString);
    const now = new Date();
    const diffDays = Math.floor((now.getTime() - date.getTime()) / (1000 * 60 * 60 * 24));

    if (diffDays === 0) return "Today";
    if (diffDays === 1) return "1 day ago";
    if (diffDays < 7) return `${diffDays} days ago`;
    if (diffDays < 30) return `${Math.floor(diffDays / 7)} weeks ago`;
    return `${Math.floor(diffDays / 30)} months ago`;
}

const GRADIENT_COLORS = [
    "from-blue-600 to-indigo-600",
    "from-cyan-600 to-blue-600",
    "from-emerald-600 to-teal-600",
    "from-purple-600 to-pink-600",
    "from-orange-500 to-red-500",
    "from-indigo-900 to-purple-900",
];

function getGradientColor(index: number): string {
    return GRADIENT_COLORS[index % GRADIENT_COLORS.length];
}

const BG_COLORS = [
    "bg-purple-500",
    "bg-blue-500",
    "bg-cyan-500",
    "bg-red-500",
    "bg-orange-500",
    "bg-indigo-500",
    "bg-emerald-500",
    "bg-pink-500",
];

function getBgColor(index: number): string {
    return BG_COLORS[index % BG_COLORS.length];
}

function getCategoryColor(category: string): string {
    const colors: Record<string, string> = {
        education: "bg-emerald-500/20 text-emerald-400 border-emerald-500/30",
        "ai & ml": "bg-blue-500/20 text-blue-400 border-blue-500/30",
        robotics: "bg-purple-500/20 text-purple-400 border-purple-500/30",
        "space tech": "bg-orange-500/20 text-orange-400 border-orange-500/30",
        technology: "bg-cyan-500/20 text-cyan-400 border-cyan-500/30",
        trends: "bg-pink-500/20 text-pink-400 border-pink-500/30",
        "success stories": "bg-green-500/20 text-green-400 border-green-500/30",
    };

    return colors[category.toLowerCase()] || "bg-gray-500/20 text-gray-400 border-gray-500/30";
}
