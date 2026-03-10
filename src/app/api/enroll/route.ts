import { NextRequest, NextResponse } from "next/server";
import { EnrollmentRequestsService } from "@/lib/services/enrollment-requests.service";

// POST - Create enrollment request (public)
export async function POST(request: NextRequest) {
    try {
        const body = await request.json();
        const {
            name,
            dob,
            age,
            gender,
            class: studentClass,
            phone,
            email,
            school,
            guardian_name,
            course_ids,
            course_titles,
            message,
        } = body;

        // Validate required fields
        if (
            !name ||
            !dob ||
            !gender ||
            !studentClass ||
            !phone ||
            !email ||
            !guardian_name
        ) {
            return NextResponse.json(
                { error: "Please fill all required fields" },
                { status: 400 }
            );
        }

        if (!course_ids || !Array.isArray(course_ids) || course_ids.length === 0) {
            return NextResponse.json(
                { error: "Please select at least one course" },
                { status: 400 }
            );
        }

        // Validate email format
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            return NextResponse.json(
                { error: "Invalid email format" },
                { status: 400 }
            );
        }

        // Store in enrollment_requests table with course titles joined
        const courseTitle = Array.isArray(course_titles)
            ? course_titles.join(", ")
            : "";

        const enrollmentRequest = await EnrollmentRequestsService.create({
            name,
            dob,
            age,
            gender,
            class: studentClass,
            phone,
            email,
            school,
            guardian_name,
            course_title: courseTitle,
            course_ids: course_ids,
            message,
        });

        return NextResponse.json(enrollmentRequest, { status: 201 });
    } catch (error) {
        console.error("API Error:", error);
        return NextResponse.json(
            { error: "Failed to submit enrollment" },
            { status: 500 }
        );
    }
}
