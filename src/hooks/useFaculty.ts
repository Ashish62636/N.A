import { useState, useEffect } from "react";
import { FacultyMember } from "@/types/index";

export function useFaculty() {
    const [faculty, setFaculty] = useState<FacultyMember[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        async function fetchFaculty() {
            try {
                const response = await fetch("/api/faculty");
                if (!response.ok) throw new Error("Failed to fetch faculty");
                const data = await response.json();
                setFaculty(data);
            } catch (err) {
                setError(err instanceof Error ? err.message : "Unknown error");
            } finally {
                setLoading(false);
            }
        }

        fetchFaculty();
    }, []);

    return { faculty, loading, error };
}
