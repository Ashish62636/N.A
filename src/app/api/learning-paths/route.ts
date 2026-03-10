import { NextRequest, NextResponse } from 'next/server';
import { LearningPathsService } from '@/lib/services/learning-paths.service';

export async function GET() {
    try {
        const paths = await LearningPathsService.getAllPaths();
        return NextResponse.json({ data: paths });
    } catch (error) {
        console.error('Error fetching learning paths:', error);
        return NextResponse.json(
            { error: 'Failed to fetch learning paths' },
            { status: 500 }
        );
    }
}

export async function POST(request: NextRequest) {
    try {
        const body = await request.json();
        const path = await LearningPathsService.createPath(body);
        return NextResponse.json({ data: path }, { status: 201 });
    } catch (error) {
        console.error('Error creating learning path:', error);
        return NextResponse.json(
            { error: 'Failed to create learning path' },
            { status: 500 }
        );
    }
}
