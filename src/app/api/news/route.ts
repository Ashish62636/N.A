import { NextRequest, NextResponse } from 'next/server';
import { NewsService } from '@/lib/services/news.service';
import { NewsFilters } from '@/types/database.types';

export async function GET(request: NextRequest) {
    try {
        const searchParams = request.nextUrl.searchParams;
        const category = searchParams.get('category') || undefined;
        const search = searchParams.get('search') || undefined;
        const limit = searchParams.get('limit') ? parseInt(searchParams.get('limit')!) : undefined;
        const offset = searchParams.get('offset') ? parseInt(searchParams.get('offset')!) : undefined;
        const trending = searchParams.get('trending') === 'true';

        if (trending) {
            const news = await NewsService.getTrendingNews(limit || 5);
            return NextResponse.json(news);
        }

        const filters: NewsFilters = { category, search, limit, offset };
        const news = await NewsService.getAllNews(filters);

        return NextResponse.json(news);
    } catch (error) {
        console.error('API Error:', error);
        return NextResponse.json(
            { error: 'Failed to fetch news' },
            { status: 500 }
        );
    }
}

export async function POST(request: NextRequest) {
    try {
        const body = await request.json();
        const news = await NewsService.createNews(body);

        return NextResponse.json(news, { status: 201 });
    } catch (error) {
        console.error('API Error:', error);
        return NextResponse.json(
            { error: 'Failed to create news article' },
            { status: 500 }
        );
    }
}
