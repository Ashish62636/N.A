import { CoursesService } from "@/lib/services/courses.service";
import { FacultyService } from "@/lib/services/faculty.service";
import CourseForm from "./CourseForm";
import { notFound } from "next/navigation";

interface PageProps {
    params: Promise<{ id: string }>;
}

export default async function EditCoursePage({ params }: PageProps) {
    const { id } = await params;
    const faculty = await FacultyService.getAllFaculty();

    // Handle "new" route
    if (id === "new") {
        return <CourseForm isNew faculty={faculty} />;
    }

    // Fetch existing course
    const course = await CoursesService.getCourseById(id);

    if (!course) {
        notFound();
    }

    return <CourseForm course={course} faculty={faculty} />;
}
