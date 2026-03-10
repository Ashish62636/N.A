import { NextRequest, NextResponse } from 'next/server';
import { FacultyService } from '@/lib/services/faculty.service';

export async function GET(request: NextRequest) {
    try {
        const searchParams = request.nextUrl.searchParams;
        const department = searchParams.get('department') || undefined;

        const faculty = await FacultyService.getAllFaculty(department);

        return NextResponse.json(faculty);
    } catch (error) {
        console.error('API Error:', error);
        return NextResponse.json(
            { error: 'Failed to fetch faculty' },
            { status: 500 }
        );
    }
}

export async function POST(request: NextRequest) {
    try {
        const body = await request.json();
        const faculty = await FacultyService.createFaculty(body);

        return NextResponse.json(faculty, { status: 201 });
    } catch (error) {
        console.error('API Error:', error);
        return NextResponse.json(
            { error: 'Failed to create faculty member' },
            { status: 500 }
        );
    }
}
