// src/lib/api/client.ts
// Frontend API client utilities for fetching data from Next.js API routes

import { Course, FacultyMember, NewsArticle, CourseFilters, NewsFilters } from '@/types/database.types';

const API_BASE_URL = process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000';

/**
 * Generic fetch wrapper with error handling
 */
async function apiFetch<T>(endpoint: string, options?: RequestInit): Promise<T> {
    try {
        const response = await fetch(`${API_BASE_URL}${endpoint}`, {
            headers: {
                'Content-Type': 'application/json',
                ...options?.headers,
            },
            ...options,
        });

        if (!response.ok) {
            const error = await response.json().catch(() => ({ error: 'Request failed' }));
            throw new Error(error.error || `HTTP ${response.status}`);
        }

        return response.json();
    } catch (error) {
        console.error(`API Error [${endpoint}]:`, error);
        throw error;
    }
}

/**
 * Build query string from object
 */
function buildQueryString(params: Record<string, any>): string {
    const filtered = Object.entries(params)
        .filter(([, value]) => value !== undefined && value !== null)
        .map(([key, value]) => `${encodeURIComponent(key)}=${encodeURIComponent(String(value))}`);

    return filtered.length > 0 ? `?${filtered.join('&')}` : '';
}

// ============================================================================
// COURSES API
// ============================================================================

export const coursesApi = {
    async getAll(filters?: CourseFilters): Promise<Course[]> {
        const queryString = filters ? buildQueryString(filters) : '';
        return apiFetch<Course[]>(`/api/courses${queryString}`);
    },

    async getById(id: string): Promise<Course> {
        return apiFetch<Course>(`/api/courses/${id}`);
    },

    async getPopular(limit: number = 6): Promise<Course[]> {
        return apiFetch<Course[]>(`/api/courses?popular=true&limit=${limit}`);
    },

    async getByCategory(category: string): Promise<Course[]> {
        return apiFetch<Course[]>(`/api/courses?category=${encodeURIComponent(category)}`);
    },

    async search(query: string): Promise<Course[]> {
        return apiFetch<Course[]>(`/api/courses?search=${encodeURIComponent(query)}`);
    },

    async create(courseData: Omit<Course, 'id' | 'created_at' | 'updated_at'>): Promise<Course> {
        return apiFetch<Course>('/api/courses', {
            method: 'POST',
            body: JSON.stringify(courseData),
        });
    },

    async update(id: string, updates: Partial<Course>): Promise<Course> {
        return apiFetch<Course>(`/api/courses/${id}`, {
            method: 'PATCH',
            body: JSON.stringify(updates),
        });
    },

    async delete(id: string): Promise<void> {
        return apiFetch<void>(`/api/courses/${id}`, {
            method: 'DELETE',
        });
    },
};

// ============================================================================
// FACULTY API
// ============================================================================

export const facultyApi = {
    async getAll(department?: string): Promise<FacultyMember[]> {
        const queryString = department ? `?department=${encodeURIComponent(department)}` : '';
        return apiFetch<FacultyMember[]>(`/api/faculty${queryString}`);
    },

    async getById(id: string): Promise<FacultyMember> {
        return apiFetch<FacultyMember>(`/api/faculty/${id}`);
    },

    async getWithCourses(id: string): Promise<FacultyMember & { courses: Course[] }> {
        return apiFetch<FacultyMember & { courses: Course[] }>(`/api/faculty/${id}?include=courses`);
    },

    async create(facultyData: Omit<FacultyMember, 'id' | 'created_at' | 'updated_at'>): Promise<FacultyMember> {
        return apiFetch<FacultyMember>('/api/faculty', {
            method: 'POST',
            body: JSON.stringify(facultyData),
        });
    },

    async update(id: string, updates: Partial<FacultyMember>): Promise<FacultyMember> {
        return apiFetch<FacultyMember>(`/api/faculty/${id}`, {
            method: 'PATCH',
            body: JSON.stringify(updates),
        });
    },

    async delete(id: string): Promise<void> {
        return apiFetch<void>(`/api/faculty/${id}`, {
            method: 'DELETE',
        });
    },
};

// ============================================================================
// NEWS API
// ============================================================================

export const newsApi = {
    async getAll(filters?: NewsFilters): Promise<NewsArticle[]> {
        const queryString = filters ? buildQueryString(filters) : '';
        return apiFetch<NewsArticle[]>(`/api/news${queryString}`);
    },

    async getById(id: string): Promise<NewsArticle> {
        return apiFetch<NewsArticle>(`/api/news/${id}`);
    },

    async getTrending(limit: number = 5): Promise<NewsArticle[]> {
        return apiFetch<NewsArticle[]>(`/api/news?trending=true&limit=${limit}`);
    },

    async getByCategory(category: string): Promise<NewsArticle[]> {
        return apiFetch<NewsArticle[]>(`/api/news?category=${encodeURIComponent(category)}`);
    },

    async search(query: string): Promise<NewsArticle[]> {
        return apiFetch<NewsArticle[]>(`/api/news?search=${encodeURIComponent(query)}`);
    },

    async create(newsData: Omit<NewsArticle, 'id' | 'created_at' | 'updated_at'>): Promise<NewsArticle> {
        return apiFetch<NewsArticle>('/api/news', {
            method: 'POST',
            body: JSON.stringify(newsData),
        });
    },

    async update(id: string, updates: Partial<NewsArticle>): Promise<NewsArticle> {
        return apiFetch<NewsArticle>(`/api/news/${id}`, {
            method: 'PATCH',
            body: JSON.stringify(updates),
        });
    },

    async delete(id: string): Promise<void> {
        return apiFetch<void>(`/api/news/${id}`, {
            method: 'DELETE',
        });
    },
};

// ============================================================================
// ENROLLMENTS API
// ============================================================================

export const enrollmentsApi = {
    async getMy(token: string): Promise<any[]> {
        return apiFetch<any[]>('/api/enrollments', {
            headers: {
                Authorization: `Bearer ${token}`,
            },
        });
    },

    async enroll(courseId: string, token: string): Promise<any> {
        return apiFetch<any>('/api/enrollments', {
            method: 'POST',
            headers: {
                Authorization: `Bearer ${token}`,
            },
            body: JSON.stringify({ course_id: courseId }),
        });
    },

    async updateProgress(enrollmentId: string, progress: number, token: string): Promise<any> {
        return apiFetch<any>(`/api/enrollments/${enrollmentId}`, {
            method: 'PATCH',
            headers: {
                Authorization: `Bearer ${token}`,
            },
            body: JSON.stringify({ progress }),
        });
    },

    async unenroll(enrollmentId: string, token: string): Promise<void> {
        return apiFetch<void>(`/api/enrollments/${enrollmentId}`, {
            method: 'DELETE',
            headers: {
                Authorization: `Bearer ${token}`,
            },
        });
    },
};

// ============================================================================
// REVIEWS API
// ============================================================================

export const reviewsApi = {
    async getByCourse(courseId: string): Promise<any[]> {
        return apiFetch<any[]>(`/api/reviews?course_id=${courseId}`);
    },

    async create(reviewData: { course_id: string; rating: number; review_text?: string }, token: string): Promise<any> {
        return apiFetch<any>('/api/reviews', {
            method: 'POST',
            headers: {
                Authorization: `Bearer ${token}`,
            },
            body: JSON.stringify(reviewData),
        });
    },

    async update(reviewId: string, updates: { rating?: number; review_text?: string }, token: string): Promise<any> {
        return apiFetch<any>(`/api/reviews/${reviewId}`, {
            method: 'PATCH',
            headers: {
                Authorization: `Bearer ${token}`,
            },
            body: JSON.stringify(updates),
        });
    },

    async delete(reviewId: string, token: string): Promise<void> {
        return apiFetch<void>(`/api/reviews/${reviewId}`, {
            method: 'DELETE',
            headers: {
                Authorization: `Bearer ${token}`,
            },
        });
    },
};

// ============================================================================
// UPLOAD API
// ============================================================================

export const uploadApi = {
    async uploadImage(file: File, bucket: string, folder?: string): Promise<string> {
        const formData = new FormData();
        formData.append('file', file);
        formData.append('bucket', bucket);
        if (folder) formData.append('folder', folder);

        const response = await fetch(`${API_BASE_URL}/api/upload`, {
            method: 'POST',
            body: formData,
        });

        if (!response.ok) {
            throw new Error('Upload failed');
        }

        const data = await response.json();
        return data.url;
    },
};

// ============================================================================
// EXPORT ALL APIs
// ============================================================================

export const api = {
    courses: coursesApi,
    faculty: facultyApi,
    news: newsApi,
    enrollments: enrollmentsApi,
    reviews: reviewsApi,
    upload: uploadApi,
};

export default api;
