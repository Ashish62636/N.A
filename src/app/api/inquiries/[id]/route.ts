import { NextRequest, NextResponse } from "next/server";
import { getCurrentUser, hasPermission } from "@/lib/auth/auth";
import { InquiriesService, CourseInquiry } from "@/lib/services/inquiries.service";

interface RouteParams {
    params: Promise<{ id: string }>;
}

// GET - Get single inquiry
export async function GET(request: NextRequest, { params }: RouteParams) {
    try {
        const { id } = await params;
        const inquiry = await InquiriesService.getInquiryById(id);

        if (!inquiry) {
            return NextResponse.json({ error: "Inquiry not found" }, { status: 404 });
        }

        return NextResponse.json(inquiry);
    } catch (error) {
        console.error("API Error:", error);
        return NextResponse.json(
            { error: "Failed to fetch inquiry" },
            { status: 500 }
        );
    }
}

// PATCH - Update inquiry status
export async function PATCH(request: NextRequest, { params }: RouteParams) {
    try {
        const user = await getCurrentUser();

        if (!user || !hasPermission(user.role, "editor")) {
            return NextResponse.json({ error: "Unauthorized" }, { status: 403 });
        }

        const { id } = await params;
        const body = await request.json();
        const { status } = body as { status: CourseInquiry["status"] };

        if (!status || !["pending", "contacted", "resolved"].includes(status)) {
            return NextResponse.json({ error: "Invalid status" }, { status: 400 });
        }

        const inquiry = await InquiriesService.updateInquiryStatus(id, status);
        return NextResponse.json(inquiry);
    } catch (error) {
        console.error("API Error:", error);
        return NextResponse.json(
            { error: "Failed to update inquiry" },
            { status: 500 }
        );
    }
}

// DELETE - Delete inquiry
export async function DELETE(request: NextRequest, { params }: RouteParams) {
    try {
        const user = await getCurrentUser();

        if (!user || !hasPermission(user.role, "content_admin")) {
            return NextResponse.json({ error: "Unauthorized" }, { status: 403 });
        }

        const { id } = await params;
        await InquiriesService.deleteInquiry(id);

        return NextResponse.json({ success: true });
    } catch (error) {
        console.error("API Error:", error);
        return NextResponse.json(
            { error: "Failed to delete inquiry" },
            { status: 500 }
        );
    }
}
