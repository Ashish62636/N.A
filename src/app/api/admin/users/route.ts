import { NextRequest, NextResponse } from "next/server";
import { getCurrentUser, hasPermission } from "@/lib/auth/auth";
import { AuthService } from "@/lib/services/auth.service";
import { UserRole } from "@/lib/auth/auth";

export async function GET() {
    try {
        const user = await getCurrentUser();

        if (!user || !hasPermission(user.role, "super_admin")) {
            return NextResponse.json({ error: "Unauthorized" }, { status: 403 });
        }

        const users = await AuthService.getAllUsersWithRoles();
        return NextResponse.json(users);
    } catch (error) {
        console.error("API Error:", error);
        return NextResponse.json({ error: "Failed to fetch users" }, { status: 500 });
    }
}

export async function PUT(request: NextRequest) {
    try {
        const user = await getCurrentUser();

        if (!user || !hasPermission(user.role, "super_admin")) {
            return NextResponse.json({ error: "Unauthorized" }, { status: 403 });
        }

        const body = await request.json();
        const { userId, email, role } = body as { userId: string; email: string; role: UserRole };

        if (!userId || !email || !role) {
            return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
        }

        await AuthService.upsertUserRole(userId, email, role);
        return NextResponse.json({ success: true });
    } catch (error) {
        console.error("API Error:", error);
        return NextResponse.json({ error: "Failed to update user role" }, { status: 500 });
    }
}

export async function DELETE(request: NextRequest) {
    try {
        const user = await getCurrentUser();

        if (!user || !hasPermission(user.role, "super_admin")) {
            return NextResponse.json({ error: "Unauthorized" }, { status: 403 });
        }

        const { searchParams } = new URL(request.url);
        const userId = searchParams.get("userId");

        if (!userId) {
            return NextResponse.json({ error: "User ID required" }, { status: 400 });
        }

        await AuthService.deleteUserRole(userId);
        return NextResponse.json({ success: true });
    } catch (error) {
        console.error("API Error:", error);
        return NextResponse.json({ error: "Failed to delete user role" }, { status: 500 });
    }
}
