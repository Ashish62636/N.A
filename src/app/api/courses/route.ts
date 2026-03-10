import { NextRequest, NextResponse } from 'next/server';
import { CoursesService } from '@/lib/services/courses.service';
import { CourseFilters } from '@/types/database.types';

export async function GET(request: NextRequest) {
    try {
        const searchParams = request.nextUrl.searchParams;
        const category = searchParams.get('category') || undefined;
        const level = searchParams.get('level') || undefined;
        const search = searchParams.get('search') || undefined;
        const limit = searchParams.get('limit') ? parseInt(searchParams.get('limit')!) : undefined;
        const offset = searchParams.get('offset') ? parseInt(searchParams.get('offset')!) : undefined;
        const popular = searchParams.get('popular') === 'true';

        if (popular) {
            const courses = await CoursesService.getPopularCourses(limit || 6);
            return NextResponse.json(courses);
        }

        const filters: CourseFilters = { category, level, search, limit, offset };
        const courses = await CoursesService.getAllCourses(filters);

        return NextResponse.json(courses);
    } catch (error) {
        console.error('API Error:', error);
        return NextResponse.json(
            { error: 'Failed to fetch courses' },
            { status: 500 }
        );
    }
}

export async function POST(request: NextRequest) {
    try {
        const body = await request.json();
        const course = await CoursesService.createCourse(body);

        return NextResponse.json(course, { status: 201 });
    } catch (error) {
        console.error('API Error:', error);
        return NextResponse.json(
            { error: 'Failed to create course' },
            { status: 500 }
        );
    }
}
