import type { Metadata } from "next";
import CourseHero from "@/components/courses/CourseHero";
import LearningPaths from "@/components/courses/LearningPaths";
import CourseList from "@/components/courses/CourseList";
import CertificatesSection from "@/components/courses/CertificatesSection";
import SuccessStories from "@/components/courses/SuccessStories";
import Footer from "@/components/Footer";
import { getCourses } from "@/lib/data";
import { LearningPathsService } from "@/lib/services/learning-paths.service";

export const metadata: Metadata = {
    title: "Neos Astra - Explore Courses",
    description: "Browse our industry-leading courses in AI, Robotics, and Data Science. Start your journey today.",
};

export default async function CoursesPage({
    searchParams,
}: {
    searchParams: Promise<{ search?: string; path?: string }>;
}) {
    const courses = await getCourses();
    const { search, path } = await searchParams;

    // If a path is selected, get the course IDs for that path
    let pathCourseIds: string[] = [];
    if (path) {
        const pathData = await LearningPathsService.getPathBySlug(path);
        if (pathData) {
            pathCourseIds = await LearningPathsService.getAssignedCourseIds(pathData.id);
        }
    }

    return (
        <main className="min-h-screen bg-[#0B0E14] selection:bg-blue-500/30">
            <CourseHero />
            <CourseList
                initialCourses={courses}
                searchQuery={search || ""}
                pathSlug={path}
                pathCourseIds={pathCourseIds}
            />
            <LearningPaths />
            <CertificatesSection />
            <SuccessStories />
            <Footer />
        </main>
    );
}
