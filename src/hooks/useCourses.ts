import { useState, useEffect } from "react";
import { Course } from "@/types/index";

export function useCourses() {
    const [courses, setCourses] = useState<Course[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        async function fetchCourses() {
            try {
                const response = await fetch("/api/courses");
                if (!response.ok) throw new Error("Failed to fetch courses");
                const data = await response.json();
                setCourses(data);
            } catch (err) {
                setError(err instanceof Error ? err.message : "Unknown error");
            } finally {
                setLoading(false);
            }
        }

        fetchCourses();
    }, []);

    return { courses, loading, error };
}
