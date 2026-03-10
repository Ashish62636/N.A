import { useState, useEffect } from "react";
import { NewsArticle } from "@/types/index";

export function useNews() {
    const [news, setNews] = useState<NewsArticle[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        async function fetchNews() {
            try {
                const response = await fetch("/api/news");
                if (!response.ok) throw new Error("Failed to fetch news");
                const data = await response.json();
                setNews(data);
            } catch (err) {
                setError(err instanceof Error ? err.message : "Unknown error");
            } finally {
                setLoading(false);
            }
        }

        fetchNews();
    }, []);

    return { news, loading, error };
}
