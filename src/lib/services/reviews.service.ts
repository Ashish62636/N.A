import { supabaseAdmin } from '@/lib/supabase/server';
import { CourseReview } from '@/types/database.types';

/**
 * ReviewsService - Service class for course review operations.
 */
export class ReviewsService {
    private static readonly TABLE_NAME = 'course_reviews';

    /**
     * Get all reviews for a course
     */
    static async getCourseReviews(courseId: string): Promise<CourseReview[]> {
        const { data, error } = await supabaseAdmin
            .from(this.TABLE_NAME)
            .select('*')
            .eq('course_id', courseId)
            .order('created_at', { ascending: false });

        if (error) {
            console.error('Error fetching reviews:', error);
            throw new Error('Failed to fetch reviews');
        }

        return data as CourseReview[];
    }

    /**
     * Create a new review
     */
    static async createReview(reviewData: Omit<CourseReview, 'id' | 'created_at' | 'updated_at'>): Promise<CourseReview> {
        const { data, error } = await supabaseAdmin
            .from(this.TABLE_NAME)
            .insert(reviewData)
            .select()
            .single();

        if (error) {
            console.error('Error creating review:', error);
            throw new Error('Failed to create review');
        }

        return data as CourseReview;
    }

    /**
     * Update a review
     */
    static async updateReview(
        id: string,
        updates: Partial<Pick<CourseReview, 'rating' | 'review_text'>>
    ): Promise<CourseReview> {
        const { data, error } = await supabaseAdmin
            .from(this.TABLE_NAME)
            .update(updates)
            .eq('id', id)
            .select()
            .single();

        if (error) {
            console.error('Error updating review:', error);
            throw new Error('Failed to update review');
        }

        return data as CourseReview;
    }

    /**
     * Delete a review
     */
    static async deleteReview(id: string): Promise<void> {
        const { error } = await supabaseAdmin
            .from(this.TABLE_NAME)
            .delete()
            .eq('id', id);

        if (error) {
            console.error('Error deleting review:', error);
            throw new Error('Failed to delete review');
        }
    }

    /**
     * Get average rating for a course
     */
    static async getAverageRating(courseId: string): Promise<number> {
        const { data, error } = await supabaseAdmin
            .from(this.TABLE_NAME)
            .select('rating')
            .eq('course_id', courseId);

        if (error || !data || data.length === 0) return 0;

        const sum = data.reduce((acc, review) => acc + review.rating, 0);
        return sum / data.length;
    }
}
