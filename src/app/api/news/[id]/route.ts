import { NextRequest, NextResponse } from 'next/server';
import { NewsService } from '@/lib/services/news.service';

interface RouteParams {
    params: Promise<{
        id: string;
    }>;
}

//GET method
export async function GET(request: NextRequest, { params }: RouteParams) {
    try {
        const { id } = await params;
        const news = await NewsService.getNewsById(id);

        if (!news) {
            return NextResponse.json({ error: 'News article not found' }, { status: 404 });
        }

        return NextResponse.json(news);
    } catch (error) {
        console.error('API Error:', error);
        return NextResponse.json(
            { error: 'Failed to fetch news article' },
            { status: 500 }
        );
    }
}

//PATCH method
export async function PATCH(request: NextRequest, { params }: RouteParams) {
    try {
        const { id } = await params;
        const body = await request.json();
        const news = await NewsService.updateNews(id, body);

        return NextResponse.json(news);
    } catch (error) {
        console.error('API Error:', error);
        return NextResponse.json(
            { error: 'Failed to update news article' },
            { status: 500 }
        );
    }
}

//PUT method
export async function PUT(request: NextRequest, { params }: RouteParams) {
    try {
        const { id } = await params;
        const body = await request.json();
        const news = await NewsService.updateNews(id, body);

        return NextResponse.json(news);
    } catch (error) {
        console.error('API Error:', error);
        return NextResponse.json(
            { error: 'Failed to update news article' },
            { status: 500 }
        );
    }
}

//DELETE method
export async function DELETE(request: NextRequest, { params }: RouteParams) {
    try {
        const { id } = await params;
        await NewsService.deleteNews(id);

        return NextResponse.json({ success: true });
    } catch (error) {
        console.error('API Error:', error);
        return NextResponse.json(
            { error: 'Failed to delete news article' },
            { status: 500 }
        );
    }
}
