import { getServerSession } from "next-auth";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";
import { supabaseAdmin } from "@/lib/supabase/server";

export type UserRole = "super_admin" | "content_admin" | "editor" | "viewer";

export interface AuthUser {
    id: string;
    email: string;
    role: UserRole;
}

/**
 * Get the current authenticated session
 */
export async function getSession() {
    return await getServerSession(authOptions);
}

/**
 * Get the current user with their role
 * Returns null if user is not authenticated OR has no role assigned
 * Only users explicitly added to user_roles table can access admin
 */
export async function getCurrentUser(): Promise<AuthUser | null> {
    const session = await getSession();

    if (!session?.user?.id) {
        return null;
    }

    const role = await getUserRole(session.user.id);

    // SECURITY: If no role is assigned, deny access
    // Only users with explicit roles in user_roles table can access admin
    if (!role) {
        return null;
    }

    return {
        id: session.user.id,
        email: session.user.email || "",
        role,
    };
}

/**
 * Get user role from database
 */
export async function getUserRole(userId: string): Promise<UserRole | null> {
    const { data, error } = await supabaseAdmin
        .from("user_roles")
        .select("role")
        .eq("user_id", userId)
        .single();

    if (error || !data) {
        return null;
    }

    return data.role as UserRole;
}

/**
 * Check if user has required role or higher
 */
export function hasPermission(userRole: UserRole | null, requiredRole: UserRole): boolean {
    if (!userRole) return false;

    const roleHierarchy: Record<UserRole, number> = {
        super_admin: 4,
        content_admin: 3,
        editor: 2,
        viewer: 1,
    };

    return roleHierarchy[userRole] >= roleHierarchy[requiredRole];
}

/**
 * Check if user can perform action based on role
 */
export function canPerformAction(role: UserRole | null, action: "create" | "edit" | "delete"): boolean {
    if (!role) return false;

    switch (action) {
        case "create":
        case "edit":
            return hasPermission(role, "editor");
        case "delete":
            return hasPermission(role, "content_admin");
        default:
            return false;
    }
}
