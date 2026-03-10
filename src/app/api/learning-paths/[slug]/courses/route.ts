import { NextRequest, NextResponse } from 'next/server';
import { LearningPathsService } from '@/lib/services/learning-paths.service';

interface RouteParams {
    params: Promise<{ slug: string }>;
}

export async function GET(request: NextRequest, { params }: RouteParams) {
    try {
        const { slug } = await params;
        const courses = await LearningPathsService.getPathCoursesBySlug(slug);
        return NextResponse.json({ data: courses });
    } catch (error) {
        console.error('Error fetching path courses:', error);
        return NextResponse.json(
            { error: 'Failed to fetch path courses' },
            { status: 500 }
        );
    }
}

export async function POST(request: NextRequest, { params }: RouteParams) {
    try {
        const { slug } = await params;
        const path = await LearningPathsService.getPathBySlug(slug);

        if (!path) {
            return NextResponse.json(
                { error: 'Learning path not found' },
                { status: 404 }
            );
        }

        const { courseId, displayOrder } = await request.json();
        const assignment = await LearningPathsService.assignCourse(path.id, courseId, displayOrder);

        return NextResponse.json({ data: assignment }, { status: 201 });
    } catch (error) {
        console.error('Error assigning course:', error);
        return NextResponse.json(
            { error: 'Failed to assign course to path' },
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

        const { courseId } = await request.json();
        await LearningPathsService.removeCourse(path.id, courseId);

        return NextResponse.json({ message: 'Course removed from path' });
    } catch (error) {
        console.error('Error removing course:', error);
        return NextResponse.json(
            { error: 'Failed to remove course from path' },
            { status: 500 }
        );
    }
}
