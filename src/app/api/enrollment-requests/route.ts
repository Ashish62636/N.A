import { NextRequest, NextResponse } from "next/server";
import { EnrollmentRequestsService } from "@/lib/services/enrollment-requests.service";

// GET - Get all enrollment requests (admin)
export async function GET() {
    try {
        const requests = await EnrollmentRequestsService.getAll();
        return NextResponse.json(requests);
    } catch (error) {
        console.error("API Error:", error);
        return NextResponse.json(
            { error: "Failed to fetch enrollment requests" },
            { status: 500 }
        );
    }
}
