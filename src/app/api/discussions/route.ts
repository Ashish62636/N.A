import { NextRequest, NextResponse } from 'next/server';
import { DiscussionService } from '@/lib/services/discussion.service';

export async function GET(request: NextRequest) {
    try {
        const searchParams = request.nextUrl.searchParams;
        const category = searchParams.get('category') || undefined;
        const limit = parseInt(searchParams.get('limit') || '10', 10);
        const offset = parseInt(searchParams.get('offset') || '0', 10);

        const result = await DiscussionService.getDiscussions({ category, limit, offset });

        return NextResponse.json(result);
    } catch (error) {
        console.error('API Error:', error);
        return NextResponse.json(
            { error: 'Failed to fetch discussions' },
            { status: 500 }
        );
    }
}

export async function POST(request: NextRequest) {
    try {
        const body = await request.json();

        const { title, content, category, author_id, author_name, is_pinned, is_locked } = body;

        if (!title || !content || !category || !author_id || !author_name) {
            return NextResponse.json(
                { error: 'Missing required fields: title, content, category, author_id, author_name' },
                { status: 400 }
            );
        }

        const discussion = await DiscussionService.createDiscussion(
            title,
            content,
            category,
            author_id,
            author_name,
            is_pinned,
            is_locked
        );

        return NextResponse.json(discussion, { status: 201 });
    } catch (error) {
        console.error('API Error:', error);
        return NextResponse.json(
            { error: 'Failed to create discussion' },
            { status: 500 }
        );
    }
}
