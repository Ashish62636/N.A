import { NextRequest, NextResponse } from 'next/server';
import { LearningPathsService } from '@/lib/services/learning-paths.service';

interface RouteParams {
    params: Promise<{ slug: string }>;
}

export async function GET(request: NextRequest, { params }: RouteParams) {
    try {
        const { slug } = await params;
        const path = await LearningPathsService.getPathBySlug(slug);

        if (!path) {
            return NextResponse.json(
                { error: 'Learning path not found' },
                { status: 404 }
            );
        }

        const courses = await LearningPathsService.getPathCourses(path.id);

        return NextResponse.json({
            data: {
                ...path,
                courses
            }
        });
    } catch (error) {
        console.error('Error fetching learning path:', error);
        return NextResponse.json(
            { error: 'Failed to fetch learning path' },
            { status: 500 }
        );
    }
}

export async function PATCH(request: NextRequest, { params }: RouteParams) {
    try {
        const { slug } = await params;
        const path = await LearningPathsService.getPathBySlug(slug);

        if (!path) {
            return NextResponse.json(
                { error: 'Learning path not found' },
                { status: 404 }
            );
        }

        const body = await request.json();
        const updated = await LearningPathsService.updatePath(path.id, body);

        return NextResponse.json({ data: updated });
    } catch (error) {
        console.error('Error updating learning path:', error);
        return NextResponse.json(
            { error: 'Failed to update learning path' },
            { status: 500 }
        );
    }
}

export async function DELETE(request: NextRequest, { params }: RouteParams) {
    try {
        const { slug } = await params;
        const path = await LearningPathsService.getPathBySlug(slug);

        if (!path) {
            return NextResponse.json(
                { error: 'Learning path not found' },
                { status: 404 }
            );
        }

        await LearningPathsService.deletePath(path.id);

        return NextResponse.json({ message: 'Learning path deleted successfully' });
    } catch (error) {
        console.error('Error deleting learning path:', error);
        return NextResponse.json(
            { error: 'Failed to delete learning path' },
            { status: 500 }
        );
    }
}
