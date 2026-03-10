import { getCurrentUser } from "@/lib/auth/auth";
import { LearningPathsService } from "@/lib/services/learning-paths.service";
import { CoursesService } from "@/lib/services/courses.service";
import LearningPathsListClient from "./LearningPathsListClient";

export default async function AdminLearningPathsPage() {
    const user = await getCurrentUser();
    const paths = await LearningPathsService.getAllPaths(true); // Include inactive
    const courses = await CoursesService.getAllCourses();

    // Get assigned courses for each path
    const pathsWithAssignments = await Promise.all(
        paths.map(async (path) => {
            const assignedCourseIds = await LearningPathsService.getAssignedCourseIds(path.id);
            return { ...path, assignedCourseIds };
        })
    );

    return (
        <LearningPathsListClient
            paths={pathsWithAssignments}
            courses={courses}
            userRole={user?.role || "viewer"}
        />
    );
}
