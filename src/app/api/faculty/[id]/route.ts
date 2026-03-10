import { NextRequest, NextResponse } from 'next/server';
import { FacultyService } from '@/lib/services/faculty.service';

interface RouteParams {
    params: Promise<{
        id: string;
    }>;
}

export async function GET(request: NextRequest, { params }: RouteParams) {
    try {
        const { id } = await params;
        const searchParams = request.nextUrl.searchParams;
        const includeCourses = searchParams.get('include') === 'courses';

        if (includeCourses) {
            const facultyWithCourses = await FacultyService.getFacultyWithCourses(id);
            if (!facultyWithCourses) {
                return NextResponse.json({ error: 'Faculty not found' }, { status: 404 });
            }
            return NextResponse.json(facultyWithCourses);
        }

        const faculty = await FacultyService.getFacultyById(id);

        if (!faculty) {
            return NextResponse.json({ error: 'Faculty not found' }, { status: 404 });
        }

        return NextResponse.json(faculty);
    } catch (error) {
        console.error('API Error:', error);
        return NextResponse.json(
            { error: 'Failed to fetch faculty member' },
            { status: 500 }
        );
    }
}

export async function PATCH(request: NextRequest, { params }: RouteParams) {
    try {
        const { id } = await params;
        const body = await request.json();
        const faculty = await FacultyService.updateFaculty(id, body);

        return NextResponse.json(faculty);
    } catch (error) {
        console.error('API Error:', error);
        return NextResponse.json(
            { error: 'Failed to update faculty member' },
            { status: 500 }
        );
    }
}

export async function DELETE(request: NextRequest, { params }: RouteParams) {
    try {
        const { id } = await params;
        await FacultyService.deleteFaculty(id);

        return NextResponse.json({ success: true });
    } catch (error) {
        console.error('API Error:', error);
        const message = error instanceof Error ? error.message : 'Failed to delete faculty member';
        const status = message.includes('Cannot delete') ? 409 : 500;
        return NextResponse.json(
            { error: message },
            { status }
        );
    }
}
