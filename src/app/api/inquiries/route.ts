import { NextRequest, NextResponse } from "next/server";
import { InquiriesService } from "@/lib/services/inquiries.service";

// POST - Create new inquiry (public)
export async function POST(request: NextRequest) {
    try {
        const body = await request.json();
        const { name, phone, email, message } = body;

        // Validate required fields
        if (!name || !phone) {
            return NextResponse.json(
                { error: "Please fill all required fields" },
                { status: 400 }
            );
        }

        // Validate email format only if provided
        if (email) {
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(email)) {
                return NextResponse.json(
                    { error: "Invalid email format" },
                    { status: 400 }
                );
            }
        }

        const inquiry = await InquiriesService.createInquiry({
            name,
            phone,
            email: email || undefined,
            message,
        });

        return NextResponse.json(inquiry, { status: 201 });
    } catch (error) {
        console.error("API Error:", error);
        return NextResponse.json(
            { error: "Failed to submit inquiry" },
            { status: 500 }
        );
    }
}

// GET - Get all inquiries (admin only - will be protected by middleware)
export async function GET() {
    try {
        const inquiries = await InquiriesService.getAllInquiries();
        return NextResponse.json(inquiries);
    } catch (error) {
        console.error("API Error:", error);
        return NextResponse.json(
            { error: "Failed to fetch inquiries" },
            { status: 500 }
        );
    }
}
