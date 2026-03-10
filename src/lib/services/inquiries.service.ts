import { supabaseAdmin } from "@/lib/supabase/server";
import { CourseInquiry } from "@/types/database.types";

export type { CourseInquiry };

export interface CreateInquiryData {
    name: string;
    phone: string;
    email?: string;
    message?: string;
}

export class InquiriesService {
    private static readonly TABLE_NAME = "course_inquiries";

    /**
     * Get all inquiries (for admin panel)
     */
    static async getAllInquiries(): Promise<CourseInquiry[]> {
        const { data, error } = await supabaseAdmin
            .from(this.TABLE_NAME)
            .select("*")
            .order("created_at", { ascending: false });

        if (error) {
            console.error("Error fetching inquiries:", error);
            throw new Error("Failed to fetch inquiries");
        }

        return data as CourseInquiry[];
    }

    /**
     * Get inquiry by ID
     */
    static async getInquiryById(id: string): Promise<CourseInquiry | null> {
        const { data, error } = await supabaseAdmin
            .from(this.TABLE_NAME)
            .select("*")
            .eq("id", id)
            .single();

        if (error) {
            return null;
        }

        return data as CourseInquiry;
    }

    /**
     * Create a new inquiry (from contact form)
     */
    static async createInquiry(inquiry: CreateInquiryData): Promise<CourseInquiry> {
        const { data, error } = await supabaseAdmin
            .from(this.TABLE_NAME)
            .insert({
                ...inquiry,
                status: "pending",
            })
            .select()
            .single();

        if (error) {
            console.error("Error creating inquiry:", error);
            throw new Error("Failed to submit inquiry");
        }

        return data as CourseInquiry;
    }

    /**
     * Update inquiry status
     */
    static async updateInquiryStatus(id: string, status: CourseInquiry["status"]): Promise<CourseInquiry> {
        const { data, error } = await supabaseAdmin
            .from(this.TABLE_NAME)
            .update({ status, updated_at: new Date().toISOString() })
            .eq("id", id)
            .select()
            .single();

        if (error) {
            console.error("Error updating inquiry:", error);
            throw new Error("Failed to update inquiry");
        }

        return data as CourseInquiry;
    }

    /**
     * Delete inquiry
     */
    static async deleteInquiry(id: string): Promise<void> {
        const { error } = await supabaseAdmin
            .from(this.TABLE_NAME)
            .delete()
            .eq("id", id);

        if (error) {
            console.error("Error deleting inquiry:", error);
            throw new Error("Failed to delete inquiry");
        }
    }
}
