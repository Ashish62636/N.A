import { supabaseAdmin } from "@/lib/supabase/server";
import { UserRole } from "@/lib/auth/auth";

export interface UserWithRole {
    id: string;
    user_id: string;
    email: string;
    role: UserRole;
    created_at: string;
    updated_at: string;
}

/**
 * AuthService - Service class for user role management
 */
export class AuthService {
    private static readonly TABLE_NAME = "user_roles";

    /**
     * Get all users with their roles
     */
    static async getAllUsersWithRoles(): Promise<UserWithRole[]> {
        const { data, error } = await supabaseAdmin
            .from(this.TABLE_NAME)
            .select("*")
            .order("created_at", { ascending: false });

        if (error) {
            console.error("Error fetching users:", error);
            throw new Error("Failed to fetch users");
        }

        return data as UserWithRole[];
    }

    /**
     * Get user role by user ID
     */
    static async getUserRole(userId: string): Promise<UserRole | null> {
        const { data, error } = await supabaseAdmin
            .from(this.TABLE_NAME)
            .select("role")
            .eq("user_id", userId)
            .single();

        if (error || !data) {
            return null;
        }

        return data.role as UserRole;
    }

    /**
     * Create or update user role
     */
    static async upsertUserRole(userId: string, email: string, role: UserRole): Promise<void> {
        const { error } = await supabaseAdmin
            .from(this.TABLE_NAME)
            .upsert(
                {
                    user_id: userId,
                    email,
                    role,
                    updated_at: new Date().toISOString(),
                },
                { onConflict: "user_id" }
            );

        if (error) {
            console.error("Error upserting user role:", error);
            throw new Error("Failed to update user role");
        }
    }

    /**
     * Delete user role
     */
    static async deleteUserRole(userId: string): Promise<void> {
        const { error } = await supabaseAdmin
            .from(this.TABLE_NAME)
            .delete()
            .eq("user_id", userId);

        if (error) {
            console.error("Error deleting user role:", error);
            throw new Error("Failed to delete user role");
        }
    }
}
