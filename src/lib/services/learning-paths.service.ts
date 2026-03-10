import { supabaseAdmin } from '@/lib/supabase/server';
import { LearningPath, LearningPathCourse, Course } from '@/types/database.types';

/**
 * LearningPathsService - Service class for CRUD operations on learning paths.
 */
export class LearningPathsService {
    private static readonly TABLE_NAME = 'learning_paths';
    private static readonly JUNCTION_TABLE = 'learning_path_courses';

    /**
     * Get all active learning paths
     */
    static async getAllPaths(includeInactive = false): Promise<LearningPath[]> {
        let query = supabaseAdmin
            .from(this.TABLE_NAME)
            .select('*')
            .order('display_order', { ascending: true });

        if (!includeInactive) {
            query = query.eq('is_active', true);
        }

        const { data, error } = await query;

        if (error) {
            console.error('Error fetching learning paths:', error);
            throw new Error('Failed to fetch learning paths');
        }

        return data as LearningPath[];
    }

    /**
     * Get a single learning path by slug
     */
    static async getPathBySlug(slug: string): Promise<LearningPath | null> {
        const { data, error } = await supabaseAdmin
            .from(this.TABLE_NAME)
            .select('*')
            .eq('slug', slug)
            .single();

        if (error) {
            console.error('Error fetching learning path:', error);
            return null;
        }

        return data as LearningPath;
    }

    /**
     * Get a single learning path by ID
     */
    static async getPathById(id: string): Promise<LearningPath | null> {
        const { data, error } = await supabaseAdmin
            .from(this.TABLE_NAME)
            .select('*')
            .eq('id', id)
            .single();

        if (error) {
            console.error('Error fetching learning path:', error);
            return null;
        }

        return data as LearningPath;
    }

    /**
     * Get courses for a specific learning path
     */
    static async getPathCourses(pathId: string): Promise<Course[]> {
        const { data, error } = await supabaseAdmin
            .from(this.JUNCTION_TABLE)
            .select(`
                display_order,
                course:course_id (*)
            `)
            .eq('learning_path_id', pathId)
            .order('display_order', { ascending: true });

        if (error) {
            console.error('Error fetching path courses:', error);
            throw new Error('Failed to fetch path courses');
        }

        // Extract courses from the joined data
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        return (data || []).map((item: any) => item.course as Course);
    }

    /**
     * Get courses for a learning path by slug
     */
    static async getPathCoursesBySlug(slug: string): Promise<Course[]> {
        const path = await this.getPathBySlug(slug);
        if (!path) {
            return [];
        }
        return this.getPathCourses(path.id);
    }

    /**
     * Create a new learning path
     */
    static async createPath(pathData: Omit<LearningPath, 'id' | 'created_at' | 'updated_at'>): Promise<LearningPath> {
        const { data, error } = await supabaseAdmin
            .from(this.TABLE_NAME)
            .insert(pathData)
            .select()
            .single();

        if (error) {
            console.error('Error creating learning path:', error);
            throw new Error('Failed to create learning path');
        }

        return data as LearningPath;
    }

    /**
     * Update a learning path
     */
    static async updatePath(id: string, updates: Partial<LearningPath>): Promise<LearningPath> {
        const { data, error } = await supabaseAdmin
            .from(this.TABLE_NAME)
            .update({ ...updates, updated_at: new Date().toISOString() })
            .eq('id', id)
            .select()
            .single();

        if (error) {
            console.error('Error updating learning path:', error);
            throw new Error('Failed to update learning path');
        }

        return data as LearningPath;
    }

    /**
     * Delete a learning path
     */
    static async deletePath(id: string): Promise<void> {
        const { error } = await supabaseAdmin
            .from(this.TABLE_NAME)
            .delete()
            .eq('id', id);

        if (error) {
            console.error('Error deleting learning path:', error);
            throw new Error('Failed to delete learning path');
        }
    }

    /**
     * Assign a course to a learning path
     */
    static async assignCourse(pathId: string, courseId: string, displayOrder = 0): Promise<LearningPathCourse> {
        const { data, error } = await supabaseAdmin
            .from(this.JUNCTION_TABLE)
            .insert({ learning_path_id: pathId, course_id: courseId, display_order: displayOrder })
            .select()
            .single();

        if (error) {
            console.error('Error assigning course to path:', error);
            throw new Error('Failed to assign course to path');
        }

        // Update modules count
        await this.updateModulesCount(pathId);

        return data as LearningPathCourse;
    }

    /**
     * Remove a course from a learning path
     */
    static async removeCourse(pathId: string, courseId: string): Promise<void> {
        const { error } = await supabaseAdmin
            .from(this.JUNCTION_TABLE)
            .delete()
            .eq('learning_path_id', pathId)
            .eq('course_id', courseId);

        if (error) {
            console.error('Error removing course from path:', error);
            throw new Error('Failed to remove course from path');
        }

        // Update modules count
        await this.updateModulesCount(pathId);
    }

    /**
     * Get all course IDs assigned to a path
     */
    static async getAssignedCourseIds(pathId: string): Promise<string[]> {
        const { data, error } = await supabaseAdmin
            .from(this.JUNCTION_TABLE)
            .select('course_id')
            .eq('learning_path_id', pathId);

        if (error) {
            console.error('Error fetching assigned courses:', error);
            return [];
        }

        return (data || []).map((item: { course_id: string }) => item.course_id);
    }

    /**
     * Update the modules count for a learning path
     */
    private static async updateModulesCount(pathId: string): Promise<void> {
        const { count, error } = await supabaseAdmin
            .from(this.JUNCTION_TABLE)
            .select('*', { count: 'exact', head: true })
            .eq('learning_path_id', pathId);

        if (!error && count !== null) {
            await supabaseAdmin
                .from(this.TABLE_NAME)
                .update({ modules_count: count })
                .eq('id', pathId);
        }
    }
}
