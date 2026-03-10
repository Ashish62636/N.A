import { supabaseAdmin } from "@/lib/supabase/server";
import { EnrollmentRequest } from "@/types/database.types";

export type { EnrollmentRequest };

export interface CreateEnrollmentRequestData {
    name: string;
    dob?: string;
    age?: number;
    gender?: string;
    class?: string;
    phone: string;
    email: string;
    school?: string;
    guardian_name?: string;
    course_title?: string;
    course_ids?: string[];
    message?: string;
}

export class EnrollmentRequestsService {
    private static readonly TABLE_NAME = "enrollment_requests";

    /**
     * Get all enrollment requests (for admin panel)
     */
    static async getAll(): Promise<EnrollmentRequest[]> {
        const { data, error } = await supabaseAdmin
            .from(this.TABLE_NAME)
            .select("*")
            .order("created_at", { ascending: false });

        if (error) {
            console.error("Error fetching enrollment requests:", error);
            throw new Error("Failed to fetch enrollment requests");
        }

        return data as EnrollmentRequest[];
    }

    /**
     * Get enrollment request by ID
     */
    static async getById(id: string): Promise<EnrollmentRequest | null> {
        const { data, error } = await supabaseAdmin
            .from(this.TABLE_NAME)
            .select("*")
            .eq("id", id)
            .single();

        if (error) {
            return null;
        }

        return data as EnrollmentRequest;
    }

    /**
     * Create a new enrollment request (from public enrollment form)
     */
    static async create(requestData: CreateEnrollmentRequestData): Promise<EnrollmentRequest> {
        const { data, error } = await supabaseAdmin
            .from(this.TABLE_NAME)
            .insert({
                ...requestData,
                status: "pending",
            })
            .select()
            .single();

        if (error) {
            console.error("Error creating enrollment request:", error);
            throw new Error("Failed to submit enrollment request");
        }

        return data as EnrollmentRequest;
    }

    /**
     * Update enrollment request status
     */
    static async updateStatus(
        id: string,
        status: EnrollmentRequest["status"],
        enrollmentId?: string
    ): Promise<EnrollmentRequest> {
        const updateData: Record<string, unknown> = {
            status,
            updated_at: new Date().toISOString(),
        };

        // Link to actual enrollment when status is 'enrolled'
        if (enrollmentId) {
            updateData.enrollment_id = enrollmentId;
        }

        const { data, error } = await supabaseAdmin
            .from(this.TABLE_NAME)
            .update(updateData)
            .eq("id", id)
            .select()
            .single();

        if (error) {
            console.error("Error updating enrollment request:", error);
            throw new Error("Failed to update enrollment request");
        }

        return data as EnrollmentRequest;
    }

    /**
     * Delete enrollment request
     */
    static async delete(id: string): Promise<void> {
        const { error } = await supabaseAdmin
            .from(this.TABLE_NAME)
            .delete()
            .eq("id", id);

        if (error) {
            console.error("Error deleting enrollment request:", error);
            throw new Error("Failed to delete enrollment request");
        }
    }
}
