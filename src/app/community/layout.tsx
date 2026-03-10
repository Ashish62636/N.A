import React from "react";
import { getServerSession } from "next-auth";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";
import { EnrollmentsService } from "@/lib/services/enrollments.service";
import NotEnrolledPage from "@/components/community/NotEnrolledPage";

// Admin roles that can access community without enrollment
const ADMIN_ROLES = ["super_admin", "content_admin", "editor"];

/**
 * Community Layout
 * 
 * This layout wraps all /community/* pages.
 * Access is granted if:
 * 1. User has an admin role (super_admin, content_admin, editor), OR
 * 2. User has at least one course enrollment
 */
export default async function CommunityLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    const session = await getServerSession(authOptions);

    // Middleware ensures user is authenticated, but double-check
    if (!session?.user?.id) {
        return <NotEnrolledPage />;
    }

    // Check 1: Admins can always access community
    const userRole = session.user.role;
    if (userRole && ADMIN_ROLES.includes(userRole)) {
        return <>{children}</>;
    }

    // Check 2: Regular users need at least one enrollment
    const hasEnrollment = await EnrollmentsService.hasAnyEnrollment(session.user.id);

    if (!hasEnrollment) {
        return <NotEnrolledPage />;
    }

    // User is authenticated AND (admin OR enrolled) - show community content
    return <>{children}</>;
}

