import { supabaseAdmin } from '@/lib/supabase/server';
import { FacultyMember } from '@/types/database.types';

/**
 * FacultyService - Service class for CRUD operations on the faculty table.
 */
export class FacultyService {
    private static readonly TABLE_NAME = 'faculty';

    /**
     * Get all faculty members
     */
    static async getAllFaculty(department?: string): Promise<FacultyMember[]> {
        let query = supabaseAdmin
            .from(this.TABLE_NAME)
            .select('*')
            .order('name', { ascending: true });

        if (department) {
            query = query.eq('department', department);
        }

        const { data, error } = await query;

        if (error) {
            console.error('Error fetching faculty:', error);
            throw new Error('Failed to fetch faculty');
        }

        return data as FacultyMember[];
    }

    /**
     * Get a single faculty member by ID
     */
    static async getFacultyById(id: string): Promise<FacultyMember | null> {
        const { data, error } = await supabaseAdmin
            .from(this.TABLE_NAME)
            .select('*')
            .eq('id', id)
            .single();

        if (error) {
            console.error('Error fetching faculty member:', error);
            return null;
        }

        return data as FacultyMember;
    }

    /**
     * Create a new faculty member
     */
    static async createFaculty(facultyData: Omit<FacultyMember, 'id' | 'created_at' | 'updated_at'>): Promise<FacultyMember> {
        const { data, error } = await supabaseAdmin
            .from(this.TABLE_NAME)
            .insert(facultyData)
            .select()
            .single();

        if (error) {
            console.error('Error creating faculty:', error);
            throw new Error('Failed to create faculty member');
        }

        return data as FacultyMember;
    }

    /**
     * Update a faculty member
     */
    static async updateFaculty(id: string, updates: Partial<FacultyMember>): Promise<FacultyMember> {
        const { data, error } = await supabaseAdmin
            .from(this.TABLE_NAME)
            .update(updates)
            .eq('id', id)
            .select()
            .single();

        if (error) {
            console.error('Error updating faculty:', error);
            throw new Error('Failed to update faculty member');
        }

        return data as FacultyMember;
    }

    /**
     * Delete a faculty member
     */
    static async deleteFaculty(id: string): Promise<void> {
        const { error } = await supabaseAdmin
            .from(this.TABLE_NAME)
            .delete()
            .eq('id', id);

        if (error) {
            console.error('Error deleting faculty:', error);
            if (error.code === '23503') {
                throw new Error('Cannot delete this faculty member because they are assigned to one or more courses. Please reassign or remove their courses first.');
            }
            throw new Error('Failed to delete faculty member');
        }
    }

    /**
     * Get faculty WITH their courses (JOIN)
     */
    static async getFacultyWithCourses(id: string) {
        const { data, error } = await supabaseAdmin
            .from(this.TABLE_NAME)
            .select(`
        *,
        courses (
          id,
          title,
          category,
          rating,
          students
        )
      `)
            .eq('id', id)
            .single();

        if (error) {
            console.error('Error fetching faculty with courses:', error);
            return null;
        }

        return data;
    }
}
