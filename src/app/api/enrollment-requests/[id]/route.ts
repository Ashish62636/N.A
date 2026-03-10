import { NextRequest, NextResponse } from "next/server";
import { getCurrentUser, hasPermission } from "@/lib/auth/auth";
import { EnrollmentRequestsService, EnrollmentRequest } from "@/lib/services/enrollment-requests.service";
import { EnrollmentsService } from "@/lib/services/enrollments.service";

interface RouteParams {
    params: Promise<{ id: string }>;
}

// GET - Get single enrollment request
export async function GET(request: NextRequest, { params }: RouteParams) {
    try {
        const { id } = await params;
        const enrollmentRequest = await EnrollmentRequestsService.getById(id);

        if (!enrollmentRequest) {
            return NextResponse.json({ error: "Enrollment request not found" }, { status: 404 });
        }

        return NextResponse.json(enrollmentRequest);
    } catch (error) {
        console.error("API Error:", error);
        return NextResponse.json(
            { error: "Failed to fetch enrollment request" },
            { status: 500 }
        );
    }
}

// PATCH - Update enrollment request status
// When status is "enrolled", creates enrollment records (one per course) in the enrollments table
export async function PATCH(request: NextRequest, { params }: RouteParams) {
    try {
        const user = await getCurrentUser();

        if (!user || !hasPermission(user.role, "editor")) {
            return NextResponse.json({ error: "Unauthorized" }, { status: 403 });
        }

        const { id } = await params;
        const body = await request.json();
        const { status, enrollment_period, payment_status } = body as {
            status: EnrollmentRequest["status"];
            enrollment_period?: string;
            payment_status?: "paid" | "unpaid" | "partial";
        };

        if (!status || !["pending", "contacted", "enrolled", "rejected"].includes(status)) {
            return NextResponse.json({ error: "Invalid status" }, { status: 400 });
        }

        // If enrolling: validate extra fields, create enrollment records, then link
        if (status === "enrolled") {
            if (!enrollment_period || !payment_status) {
                return NextResponse.json(
                    { error: "Enrollment period and payment status are required when enrolling" },
                    { status: 400 }
                );
            }

            // Get the enrollment request details
            const enrollmentRequest = await EnrollmentRequestsService.getById(id);
            if (!enrollmentRequest) {
                return NextResponse.json({ error: "Enrollment request not found" }, { status: 404 });
            }

            const courseIds = enrollmentRequest.course_ids || [];
            if (courseIds.length === 0) {
                return NextResponse.json(
                    { error: "No course IDs found on this enrollment request" },
                    { status: 400 }
                );
            }

            // Create one enrollment record per course
            let firstEnrollmentId: string | undefined;
            for (const courseId of courseIds) {
                const enrollment = await EnrollmentsService.createFromRequest({
                    course_id: courseId,
                    enrollment_period,
                    payment_status,
                    student_name: enrollmentRequest.name,
                    student_email: enrollmentRequest.email,
                });
                if (!firstEnrollmentId) {
                    firstEnrollmentId = enrollment.id;
                }
            }

            // Update enrollment request: status → enrolled + link first enrollment_id
            const updated = await EnrollmentRequestsService.updateStatus(id, "enrolled", firstEnrollmentId);
            return NextResponse.json(updated);
        }

        // For other status changes, just update the status
        const updated = await EnrollmentRequestsService.updateStatus(id, status);
        return NextResponse.json(updated);
    } catch (error) {
        console.error("API Error:", error);
        return NextResponse.json(
            { error: "Failed to update enrollment request" },
            { status: 500 }
        );
    }
}

// DELETE - Delete enrollment request
export async function DELETE(request: NextRequest, { params }: RouteParams) {
    try {
        const user = await getCurrentUser();

        if (!user || !hasPermission(user.role, "content_admin")) {
            return NextResponse.json({ error: "Unauthorized" }, { status: 403 });
        }

        const { id } = await params;
        await EnrollmentRequestsService.delete(id);

        return NextResponse.json({ success: true });
    } catch (error) {
        console.error("API Error:", error);
        return NextResponse.json(
            { error: "Failed to delete enrollment request" },
            { status: 500 }
        );
    }
}
