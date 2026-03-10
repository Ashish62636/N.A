import { NextRequest, NextResponse } from 'next/server';
import { EnrollmentsService } from '@/lib/services/enrollments.service';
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
        const { progress } = body;

        if (progress === undefined || progress < 0 || progress > 100) {
            return NextResponse.json(
                { error: 'Valid progress (0-100) is required' },
                { status: 400 }
            );
        }

        const enrollment = await EnrollmentsService.updateProgress(id, progress);
        return NextResponse.json(enrollment);
    } catch (error) {
        console.error('API Error:', error);
        return NextResponse.json(
            { error: 'Failed to update progress' },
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
        await EnrollmentsService.unenroll(id);
        return NextResponse.json({ success: true });
    } catch (error) {
        console.error('API Error:', error);
        return NextResponse.json(
            { error: 'Failed to unenroll' },
            { status: 500 }
        );
    }
}
