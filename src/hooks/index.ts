// src/hooks/index.ts
// Central export for all hooks

// API Hooks
export {
    useCourses,
    useCourse,
    usePopularCourses,
    useCoursesByCategory,
    useSearchCourses,
    useFaculty,
    useFacultyMember,
    useFacultyWithCourses,
    useNews,
    useNewsArticle,
    useTrendingNews,
    useNewsByCategory,
    useMyEnrollments,
    useEnrollment,
    useCourseReviews,
    useReview,
    useImageUpload,
    usePagination
} from './useApi';

// Real-time Hooks
export {
    useRealtimeCourses,
    useRealtimeNews,
    useRealtimeEnrollments,
    useRealtimeReviews
} from './useRealtime';
