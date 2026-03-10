import { supabaseAdmin } from '@/lib/supabase/server';
import { Course, CourseFilters } from '@/types/database.types';

/**
 * CoursesService - Service class for CRUD operations on the courses table.
 * Follows the Repository pattern with static methods for ease of use.
 */
export class CoursesService {
    private static readonly TABLE_NAME = 'courses';

    /**
     * Get all courses with optional filtering
     */
    static async getAllCourses(filters?: CourseFilters): Promise<Course[]> {
        let query = supabaseAdmin
            .from(this.TABLE_NAME)
            .select(`
        *,
        faculty:instructor_id (
          id,
          name,
          title,
          image_url
        )
      `)
            .order('created_at', { ascending: false });

        if (filters?.category) {
            query = query.eq('category', filters.category);
        }

        if (filters?.level) {
            query = query.eq('level', filters.level);
        }

        if (filters?.minRating) {
            query = query.gte('rating', filters.minRating);
        }

        if (filters?.maxPrice) {
            query = query.lte('price', filters.maxPrice);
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
            console.error('Error fetching courses:', error);
            throw new Error('Failed to fetch courses');
        }

        return data as Course[];
    }

    /**
     * Get a single course by ID
     */
    static async getCourseById(id: string): Promise<Course | null> {
        const { data, error } = await supabaseAdmin
            .from(this.TABLE_NAME)
            .select(`
        *,
        faculty:instructor_id (
          id,
          name,
          title,
          bio,
          image_url,
          specializations
        )
      `)
            .eq('id', id)
            .single();

        if (error) {
            console.error('Error fetching course:', error);
            return null;
        }

        return data as Course;
    }

    /**
     * Create a new course
     */
    static async createCourse(courseData: Omit<Course, 'id' | 'created_at' | 'updated_at'>): Promise<Course> {
        const { data, error } = await supabaseAdmin
            .from(this.TABLE_NAME)
            .insert(courseData)
            .select()
            .single();

        if (error) {
            console.error('Error creating course:', error);
            throw new Error('Failed to create course');
        }

        return data as Course;
    }

    /**
     * Update a course
     */
    static async updateCourse(id: string, updates: Partial<Course>): Promise<Course> {
        const { data, error } = await supabaseAdmin
            .from(this.TABLE_NAME)
            .update(updates)
            .eq('id', id)
            .select()
            .single();

        if (error) {
            console.error('Error updating course:', error);
            throw new Error('Failed to update course');
        }

        return data as Course;
    }

    /**
     * Delete a course
     */
    static async deleteCourse(id: string): Promise<void> {
        const { error } = await supabaseAdmin
            .from(this.TABLE_NAME)
            .delete()
            .eq('id', id);

        if (error) {
            console.error('Error deleting course:', error);
            throw new Error('Failed to delete course');
        }
    }

    /**
     * Get popular courses (by rating and students)
     */
    static async getPopularCourses(limit: number = 6): Promise<Course[]> {
        const { data, error } = await supabaseAdmin
            .from(this.TABLE_NAME)
            .select('*')
            .order('rating', { ascending: false })
            .order('students', { ascending: false })
            .limit(limit);

        if (error) {
            console.error('Error fetching popular courses:', error);
            throw new Error('Failed to fetch popular courses');
        }

        return data as Course[];
    }
}
