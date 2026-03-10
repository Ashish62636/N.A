import { getCurrentUser } from "@/lib/auth/auth";
import { CoursesService } from "@/lib/services/courses.service";
import CoursesListClient from "./CoursesListClient";

export default async function AdminCoursesPage() {
    const user = await getCurrentUser();
    const courses = await CoursesService.getAllCourses();

    return <CoursesListClient courses={courses} userRole={user?.role || "viewer"} />;
}
