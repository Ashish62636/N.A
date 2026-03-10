import { NextRequest, NextResponse } from 'next/server';
import { EnrollmentsService } from '@/lib/services/enrollments.service';
import { verifyToken } from '@/lib/auth/auth-helpers';

export async function GET(request: NextRequest) {
    try {
        const authHeader = request.headers.get('authorization');
        const user = await verifyToken(authHeader);

        if (!user) {
            return NextResponse.json(
                { error: 'Authentication required' },
                { status: 401 }
            );
        }

        const enrollments = await EnrollmentsService.getUserEnrollments(user.id);
        return NextResponse.json(enrollments);
    } catch (error) {
        console.error('API Error:', error);
        return NextResponse.json(
            { error: 'Failed to fetch enrollments' },
            { status: 500 }
        );
    }
}

export async function POST(request: NextRequest) {
    try {
        const authHeader = request.headers.get('authorization');
        const user = await verifyToken(authHeader);

        if (!user) {
            return NextResponse.json(
                { error: 'Authentication required' },
                { status: 401 }
            );
        }

        const body = await request.json();
        const { course_id } = body;

        if (!course_id) {
            return NextResponse.json(
                { error: 'course_id is required' },
                { status: 400 }
            );
        }

        const enrollment = await EnrollmentsService.enrollUser(user.id, course_id);
        return NextResponse.json(enrollment, { status: 201 });
    } catch (error) {
        console.error('API Error:', error);
        return NextResponse.json(
            { error: 'Failed to enroll in course' },
            { status: 500 }
        );
    }
}
