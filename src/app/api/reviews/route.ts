import { NextRequest, NextResponse } from 'next/server';
import { ReviewsService } from '@/lib/services/reviews.service';
import { verifyToken } from '@/lib/auth/auth-helpers';

export async function GET(request: NextRequest) {
    try {
        const searchParams = request.nextUrl.searchParams;
        const courseId = searchParams.get('course_id');

        if (!courseId) {
            return NextResponse.json(
                { error: 'course_id is required' },
                { status: 400 }
            );
        }

        const reviews = await ReviewsService.getCourseReviews(courseId);
        return NextResponse.json(reviews);
    } catch (error) {
        console.error('API Error:', error);
        return NextResponse.json(
            { error: 'Failed to fetch reviews' },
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
        const { course_id, rating, review_text } = body;

        if (!course_id || !rating) {
            return NextResponse.json(
                { error: 'course_id and rating are required' },
                { status: 400 }
            );
        }

        const review = await ReviewsService.createReview({
            course_id,
            user_id: user.id,
            rating,
            review_text
        });

        return NextResponse.json(review, { status: 201 });
    } catch (error) {
        console.error('API Error:', error);
        return NextResponse.json(
            { error: 'Failed to create review' },
            { status: 500 }
        );
    }
}
