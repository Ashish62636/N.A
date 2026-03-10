import { supabaseAdmin } from '@/lib/supabase/server';
import { Enrollment } from '@/types/database.types';

export interface CreateEnrollmentFromRequestData {
    course_id: string;
    enrollment_period: string;
    payment_status: 'paid' | 'unpaid' | 'partial';
    student_name: string;
    student_email: string;
}

/**
 * EnrollmentsService - Service class for user enrollment operations.
 */
export class EnrollmentsService {
    private static readonly TABLE_NAME = 'enrollments';

    /**
     * Create an enrollment from an approved enrollment request (admin action)
     */
    static async createFromRequest(data: CreateEnrollmentFromRequestData): Promise<Enrollment> {
        const { data: enrollment, error } = await supabaseAdmin
            .from(this.TABLE_NAME)
            .insert({
                course_id: data.course_id,
                enrollment_period: data.enrollment_period,
                payment_status: data.payment_status,
                student_name: data.student_name,
                student_email: data.student_email,
                progress: 0,
                completed: false,
            })
            .select()
            .single();

        if (error) {
            console.error('Error creating enrollment from request:', error);
            throw new Error('Failed to create enrollment');
        }

        return enrollment as Enrollment;
    }
    /**
     * Get all enrollments for a user
     */
    static async getUserEnrollments(userId: string): Promise<Enrollment[]> {
        const { data, error } = await supabaseAdmin
            .from(this.TABLE_NAME)
            .select(`
        *,
        course:course_id (
          id,
          title,
          category,
          image_url,
          duration
        )
      `)
            .eq('user_id', userId)
            .order('enrolled_at', { ascending: false });

        if (error) {
            console.error('Error fetching enrollments:', error);
            throw new Error('Failed to fetch enrollments');
        }

        return data as Enrollment[];
    }

    /**
     * Enroll a user in a course
     */
    static async enrollUser(userId: string, courseId: string): Promise<Enrollment> {
        const { data, error } = await supabaseAdmin
            .from(this.TABLE_NAME)
            .insert({ user_id: userId, course_id: courseId })
            .select()
            .single();

        if (error) {
            console.error('Error enrolling user:', error);
            throw new Error('Failed to enroll in course');
        }

        return data as Enrollment;
    }

    /**
     * Update enrollment progress
     */
    static async updateProgress(enrollmentId: string, progress: number): Promise<Enrollment> {
        const completed = progress >= 100;

        const { data, error } = await supabaseAdmin
            .from(this.TABLE_NAME)
            .update({ progress, completed })
            .eq('id', enrollmentId)
            .select()
            .single();

        if (error) {
            console.error('Error updating progress:', error);
            throw new Error('Failed to update progress');
        }

        return data as Enrollment;
    }

    /**
     * Unenroll from a course
     */
    static async unenroll(enrollmentId: string): Promise<void> {
        const { error } = await supabaseAdmin
            .from(this.TABLE_NAME)
            .delete()
            .eq('id', enrollmentId);

        if (error) {
            console.error('Error unenrolling:', error);
            throw new Error('Failed to unenroll from course');
        }
    }

    /**
     * Check if a user is enrolled in a course
     */
    static async isEnrolled(userId: string, courseId: string): Promise<boolean> {
        const { data, error } = await supabaseAdmin
            .from(this.TABLE_NAME)
            .select('id')
            .eq('user_id', userId)
            .eq('course_id', courseId)
            .single();

        if (error) return false;
        return !!data;
    }

    /**
     * Check if a user has any enrollments (for community access)
     */
    static async hasAnyEnrollment(userId: string): Promise<boolean> {
        const { data, error } = await supabaseAdmin
            .from(this.TABLE_NAME)
            .select('id')
            .eq('user_id', userId)
            .limit(1);

        if (error) return false;
        return data && data.length > 0;
    }
}
