// src/hooks/useApi.ts
// Custom React hooks for data fetching with loading and error states

import { useState, useEffect, useCallback } from 'react';
import { api } from '@/lib/api/client';
import { Course, FacultyMember, NewsArticle } from '@/types/database.types';

// ============================================================================
// Generic API Hook
// ============================================================================

interface UseApiState<T> {
    data: T | null;
    loading: boolean;
    error: Error | null;
    refetch: () => Promise<void>;
}

function useApi<T>(
    apiCall: () => Promise<T>,
    dependencies: any[] = []
): UseApiState<T> {
    const [data, setData] = useState<T | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<Error | null>(null);

    const fetchData = useCallback(async () => {
        try {
            setLoading(true);
            setError(null);
            const result = await apiCall();
            setData(result);
        } catch (err) {
            setError(err instanceof Error ? err : new Error('Unknown error'));
        } finally {
            setLoading(false);
        }
    }, [apiCall, ...dependencies]);

    useEffect(() => {
        fetchData();
    }, [fetchData]);

    return { data, loading, error, refetch: fetchData };
}

// ============================================================================
// COURSES HOOKS
// ============================================================================

/**
 * Hook to fetch all courses
 */
export function useCourses(filters?: Parameters<typeof api.courses.getAll>[0]) {
    return useApi(() => api.courses.getAll(filters), [JSON.stringify(filters)]);
}

/**
 * Hook to fetch a single course
 */
export function useCourse(id: string) {
    return useApi(() => api.courses.getById(id), [id]);
}

/**
 * Hook to fetch popular courses
 */
export function usePopularCourses(limit: number = 6) {
    return useApi(() => api.courses.getPopular(limit), [limit]);
}

/**
 * Hook to fetch courses by category
 */
export function useCoursesByCategory(category: string) {
    return useApi(() => api.courses.getByCategory(category), [category]);
}

/**
 * Hook to search courses with debouncing
 */
export function useSearchCourses(query: string) {
    const [results, setResults] = useState<Course[]>([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<Error | null>(null);

    useEffect(() => {
        if (!query || query.length < 2) {
            setResults([]);
            return;
        }

        const searchTimeout = setTimeout(async () => {
            try {
                setLoading(true);
                setError(null);
                const data = await api.courses.search(query);
                setResults(data);
            } catch (err) {
                setError(err instanceof Error ? err : new Error('Search failed'));
            } finally {
                setLoading(false);
            }
        }, 300); // Debounce search

        return () => clearTimeout(searchTimeout);
    }, [query]);

    return { data: results, loading, error };
}

// ============================================================================
// FACULTY HOOKS
// ============================================================================

/**
 * Hook to fetch all faculty
 */
export function useFaculty(department?: string) {
    return useApi(() => api.faculty.getAll(department), [department]);
}

/**
 * Hook to fetch a single faculty member
 */
export function useFacultyMember(id: string) {
    return useApi(() => api.faculty.getById(id), [id]);
}

/**
 * Hook to fetch faculty member with courses
 */
export function useFacultyWithCourses(id: string) {
    return useApi(() => api.faculty.getWithCourses(id), [id]);
}

// ============================================================================
// NEWS HOOKS
// ============================================================================

/**
 * Hook to fetch all news
 */
export function useNews(filters?: Parameters<typeof api.news.getAll>[0]) {
    return useApi(() => api.news.getAll(filters), [JSON.stringify(filters)]);
}

/**
 * Hook to fetch a single news article
 */
export function useNewsArticle(id: string) {
    return useApi(() => api.news.getById(id), [id]);
}

/**
 * Hook to fetch trending news
 */
export function useTrendingNews(limit: number = 5) {
    return useApi(() => api.news.getTrending(limit), [limit]);
}

/**
 * Hook to fetch news by category
 */
export function useNewsByCategory(category: string) {
    return useApi(() => api.news.getByCategory(category), [category]);
}

// ============================================================================
// ENROLLMENTS HOOKS
// ============================================================================

/**
 * Hook to fetch user enrollments
 */
export function useMyEnrollments(token?: string) {
    const [data, setData] = useState<any[]>([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<Error | null>(null);

    const fetchEnrollments = useCallback(async () => {
        if (!token) {
            setData([]);
            return;
        }

        try {
            setLoading(true);
            setError(null);
            const enrollments = await api.enrollments.getMy(token);
            setData(enrollments);
        } catch (err) {
            setError(err instanceof Error ? err : new Error('Failed to fetch enrollments'));
        } finally {
            setLoading(false);
        }
    }, [token]);

    useEffect(() => {
        fetchEnrollments();
    }, [fetchEnrollments]);

    return { data, loading, error, refetch: fetchEnrollments };
}

/**
 * Hook for enrollment actions
 */
export function useEnrollment(token?: string) {
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<Error | null>(null);

    const enroll = useCallback(async (courseId: string) => {
        if (!token) {
            throw new Error('Authentication required');
        }

        try {
            setLoading(true);
            setError(null);
            const result = await api.enrollments.enroll(courseId, token);
            return result;
        } catch (err) {
            const error = err instanceof Error ? err : new Error('Enrollment failed');
            setError(error);
            throw error;
        } finally {
            setLoading(false);
        }
    }, [token]);

    const updateProgress = useCallback(async (enrollmentId: string, progress: number) => {
        if (!token) {
            throw new Error('Authentication required');
        }

        try {
            setLoading(true);
            setError(null);
            const result = await api.enrollments.updateProgress(enrollmentId, progress, token);
            return result;
        } catch (err) {
            const error = err instanceof Error ? err : new Error('Update failed');
            setError(error);
            throw error;
        } finally {
            setLoading(false);
        }
    }, [token]);

    const unenroll = useCallback(async (enrollmentId: string) => {
        if (!token) {
            throw new Error('Authentication required');
        }

        try {
            setLoading(true);
            setError(null);
            await api.enrollments.unenroll(enrollmentId, token);
        } catch (err) {
            const error = err instanceof Error ? err : new Error('Unenroll failed');
            setError(error);
            throw error;
        } finally {
            setLoading(false);
        }
    }, [token]);

    return { enroll, updateProgress, unenroll, loading, error };
}

// ============================================================================
// REVIEWS HOOKS
// ============================================================================

/**
 * Hook to fetch course reviews
 */
export function useCourseReviews(courseId: string) {
    return useApi(() => api.reviews.getByCourse(courseId), [courseId]);
}

/**
 * Hook for review actions
 */
export function useReview(token?: string) {
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<Error | null>(null);

    const createReview = useCallback(async (
        courseId: string,
        rating: number,
        reviewText?: string
    ) => {
        if (!token) {
            throw new Error('Authentication required');
        }

        try {
            setLoading(true);
            setError(null);
            const result = await api.reviews.create(
                { course_id: courseId, rating, review_text: reviewText },
                token
            );
            return result;
        } catch (err) {
            const error = err instanceof Error ? err : new Error('Failed to create review');
            setError(error);
            throw error;
        } finally {
            setLoading(false);
        }
    }, [token]);

    const updateReview = useCallback(async (
        reviewId: string,
        rating?: number,
        reviewText?: string
    ) => {
        if (!token) {
            throw new Error('Authentication required');
        }

        try {
            setLoading(true);
            setError(null);
            const result = await api.reviews.update(
                reviewId,
                { rating, review_text: reviewText },
                token
            );
            return result;
        } catch (err) {
            const error = err instanceof Error ? err : new Error('Failed to update review');
            setError(error);
            throw error;
        } finally {
            setLoading(false);
        }
    }, [token]);

    const deleteReview = useCallback(async (reviewId: string) => {
        if (!token) {
            throw new Error('Authentication required');
        }

        try {
            setLoading(true);
            setError(null);
            await api.reviews.delete(reviewId, token);
        } catch (err) {
            const error = err instanceof Error ? err : new Error('Failed to delete review');
            setError(error);
            throw error;
        } finally {
            setLoading(false);
        }
    }, [token]);

    return { createReview, updateReview, deleteReview, loading, error };
}

// ============================================================================
// UPLOAD HOOK
// ============================================================================

/**
 * Hook for image uploads
 */
export function useImageUpload() {
    const [uploading, setUploading] = useState(false);
    const [error, setError] = useState<Error | null>(null);
    const [uploadedUrl, setUploadedUrl] = useState<string | null>(null);

    const upload = useCallback(async (
        file: File,
        bucket: string,
        folder?: string
    ) => {
        try {
            setUploading(true);
            setError(null);
            const url = await api.upload.uploadImage(file, bucket, folder);
            setUploadedUrl(url);
            return url;
        } catch (err) {
            const error = err instanceof Error ? err : new Error('Upload failed');
            setError(error);
            throw error;
        } finally {
            setUploading(false);
        }
    }, []);

    const reset = useCallback(() => {
        setUploadedUrl(null);
        setError(null);
    }, []);

    return { upload, uploading, uploadedUrl, error, reset };
}

// ============================================================================
// PAGINATION HOOK
// ============================================================================

interface UsePaginationOptions<T> {
    fetchFn: (page: number, limit: number) => Promise<T[]>;
    initialLimit?: number;
}

export function usePagination<T>({
    fetchFn,
    initialLimit = 10,
}: UsePaginationOptions<T>) {
    const [data, setData] = useState<T[]>([]);
    const [page, setPage] = useState(1);
    const [limit] = useState(initialLimit);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<Error | null>(null);
    const [hasMore, setHasMore] = useState(true);

    const fetchPage = useCallback(async (pageNum: number) => {
        try {
            setLoading(true);
            setError(null);
            const results = await fetchFn(pageNum, limit);

            if (pageNum === 1) {
                setData(results);
            } else {
                setData(prev => [...prev, ...results]);
            }

            setHasMore(results.length === limit);
            setPage(pageNum);
        } catch (err) {
            setError(err instanceof Error ? err : new Error('Failed to fetch'));
        } finally {
            setLoading(false);
        }
    }, [fetchFn, limit]);

    useEffect(() => {
        fetchPage(1);
    }, [fetchFn]);

    const loadMore = useCallback(() => {
        if (!loading && hasMore) {
            fetchPage(page + 1);
        }
    }, [loading, hasMore, page, fetchPage]);

    const reset = useCallback(() => {
        fetchPage(1);
    }, [fetchPage]);

    return { data, loading, error, hasMore, loadMore, reset };
}
