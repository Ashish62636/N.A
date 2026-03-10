import { supabaseAdmin } from '@/lib/supabase/server';
import { NewsArticle, NewsFilters } from '@/types/database.types';

/**
 * NewsService - Service class for CRUD operations on the news_articles table.
 */
export class NewsService {
    private static readonly TABLE_NAME = 'news_articles';

    /**
     * Get all news articles
     */
    static async getAllNews(filters?: NewsFilters): Promise<NewsArticle[]> {
        let query = supabaseAdmin
            .from(this.TABLE_NAME)
            .select('*')
            .order('published_date', { ascending: false });

        if (filters?.category) {
            query = query.eq('category', filters.category);
        }

        if (filters?.search) {
            query = query.ilike('title', `%${filters.search}%`);
        }

        if (filters?.limit) {
            query = query.limit(filters.limit);
        }

        if (filters?.offset) {
            query = query.range(filters.offset, filters.offset + (filters.limit || 10) - 1);
        }

        const { data, error } = await query;

        if (error) {
            console.error('Error fetching news:', error);
            throw new Error('Failed to fetch news');
        }

        return data as NewsArticle[];
    }

    /**
     * Get most viewed news articles (for hero carousel)
     */
    static async getMostViewedNews(limit: number = 10): Promise<NewsArticle[]> {
        const { data, error } = await supabaseAdmin
            .from(this.TABLE_NAME)
            .select('*')
            .order('views', { ascending: false })
            .limit(limit);

        if (error) {
            console.error('Error fetching most viewed news:', error);
            throw new Error('Failed to fetch most viewed news');
        }

        return data as NewsArticle[];
    }

    /**
     * Get a single news article by ID
     */
    static async getNewsById(id: string): Promise<NewsArticle | null> {
        const { data, error } = await supabaseAdmin
            .from(this.TABLE_NAME)
            .select('*')
            .eq('id', id)
            .single();

        if (error) {
            console.error('Error fetching news article:', error);
            return null;
        }

        // Increment view count asynchronously
        this.incrementViews(id);

        return data as NewsArticle;
    }

    /**
     * Create a new news article
     */
    static async createNews(newsData: Omit<NewsArticle, 'id' | 'created_at' | 'updated_at'>): Promise<NewsArticle> {
        const { data, error } = await supabaseAdmin
            .from(this.TABLE_NAME)
            .insert(newsData)
            .select()
            .single();

        if (error) {
            console.error('Error creating news:', error);
            throw new Error('Failed to create news article');
        }

        return data as NewsArticle;
    }

    /**
     * Update a news article
     */
    static async updateNews(id: string, updates: Partial<NewsArticle>): Promise<NewsArticle> {
        const { data, error } = await supabaseAdmin
            .from(this.TABLE_NAME)
            .update(updates)
            .eq('id', id)
            .select()
            .single();

        if (error) {
            console.error('Error updating news:', error);
            throw new Error('Failed to update news article');
        }

        return data as NewsArticle;
    }

    /**
     * Delete a news article
     */
    static async deleteNews(id: string): Promise<void> {
        const { error } = await supabaseAdmin
            .from(this.TABLE_NAME)
            .delete()
            .eq('id', id);

        if (error) {
            console.error('Error deleting news:', error);
            throw new Error('Failed to delete news article');
        }
    }

    /**
     * Increment view count for an article
     */
    static async incrementViews(id: string): Promise<void> {
        const { error } = await supabaseAdmin.rpc('increment_news_views', { article_id: id });

        if (error) {
            console.error('Error incrementing views:', error);
        }
    }

    /**
     * Get trending news (by views in last 7 days)
     */
    static async getTrendingNews(limit: number = 5): Promise<NewsArticle[]> {
        const sevenDaysAgo = new Date();
        sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7);

        const { data, error } = await supabaseAdmin
            .from(this.TABLE_NAME)
            .select('*')
            .gte('published_date', sevenDaysAgo.toISOString())
            .order('views', { ascending: false })
            .limit(limit);

        if (error) {
            console.error('Error fetching trending news:', error);
            throw new Error('Failed to fetch trending news');
        }

        return data as NewsArticle[];
    }
}
