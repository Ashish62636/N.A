import { NextRequest, NextResponse } from 'next/server';
import { DiscussionService } from '@/lib/services/discussion.service';

interface RouteParams {
    params: Promise<{
        id: string;
    }>;
}

// GET single discussion
export async function GET(request: NextRequest, { params }: RouteParams) {
    try {
        const { id } = await params;
        const discussion = await DiscussionService.getDiscussionById(id);

        if (!discussion) {
            return NextResponse.json({ error: 'Discussion not found' }, { status: 404 });
        }

        return NextResponse.json(discussion);
    } catch (error) {
        console.error('API Error:', error);
        return NextResponse.json(
            { error: 'Failed to fetch discussion' },
            { status: 500 }
        );
    }
}

// PUT update discussion
export async function PUT(request: NextRequest, { params }: RouteParams) {
    try {
        const { id } = await params;
        const body = await request.json();
        const discussion = await DiscussionService.updateDiscussion(id, body);

        return NextResponse.json(discussion);
    } catch (error) {
        console.error('API Error:', error);
        return NextResponse.json(
            { error: 'Failed to update discussion' },
            { status: 500 }
        );
    }
}

// PATCH update discussion (alias for PUT)
export async function PATCH(request: NextRequest, { params }: RouteParams) {
    return PUT(request, { params });
}

// DELETE discussion
export async function DELETE(request: NextRequest, { params }: RouteParams) {
    try {
        const { id } = await params;
        await DiscussionService.deleteDiscussion(id);

        return NextResponse.json({ success: true });
    } catch (error) {
        console.error('API Error:', error);
        return NextResponse.json(
            { error: 'Failed to delete discussion' },
            { status: 500 }
        );
    }
}
