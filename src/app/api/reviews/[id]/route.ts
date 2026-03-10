import { NextRequest, NextResponse } from 'next/server';
import { ReviewsService } from '@/lib/services/reviews.service';
import { verifyToken } from '@/lib/auth/auth-helpers';

interface RouteParams {
    params: Promise<{
        id: string;
    }>;
}

export async function PATCH(request: NextRequest, { params }: RouteParams) {
    try {
        const authHeader = request.headers.get('authorization');
        const user = await verifyToken(authHeader);

        if (!user) {
            return NextResponse.json(
                { error: 'Authentication required' },
                { status: 401 }
            );
        }

        const { id } = await params;
        const body = await request.json();
        const { rating, review_text } = body;

        const review = await ReviewsService.updateReview(id, { rating, review_text });
        return NextResponse.json(review);
    } catch (error) {
        console.error('API Error:', error);
        return NextResponse.json(
            { error: 'Failed to update review' },
            { status: 500 }
        );
    }
}

export async function DELETE(request: NextRequest, { params }: RouteParams) {
    try {
        const authHeader = request.headers.get('authorization');
        const user = await verifyToken(authHeader);

        if (!user) {
            return NextResponse.json(
                { error: 'Authentication required' },
                { status: 401 }
            );
        }

        const { id } = await params;
        await ReviewsService.deleteReview(id);
        return NextResponse.json({ success: true });
    } catch (error) {
        console.error('API Error:', error);
        return NextResponse.json(
            { error: 'Failed to delete review' },
            { status: 500 }
        );
    }
}
