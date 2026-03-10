// src/types/database.types.ts
// Database types matching Supabase schema

export interface Database {
    public: {
        Tables: {
            courses: {
                Row: Course;
                Insert: Omit<Course, 'id' | 'created_at' | 'updated_at'>;
                Update: Partial<Omit<Course, 'id' | 'created_at' | 'updated_at'>>;
            };
            faculty: {
                Row: FacultyMember;
                Insert: Omit<FacultyMember, 'id' | 'created_at' | 'updated_at'>;
                Update: Partial<Omit<FacultyMember, 'id' | 'created_at' | 'updated_at'>>;
            };
            news_articles: {
                Row: NewsArticle;
                Insert: Omit<NewsArticle, 'id' | 'created_at' | 'updated_at'>;
                Update: Partial<Omit<NewsArticle, 'id' | 'created_at' | 'updated_at'>>;
            };
            enrollments: {
                Row: Enrollment;
                Insert: Omit<Enrollment, 'id' | 'enrolled_at'>;
                Update: Partial<Omit<Enrollment, 'id' | 'enrolled_at'>>;
            };
            course_reviews: {
                Row: CourseReview;
                Insert: Omit<CourseReview, 'id' | 'created_at' | 'updated_at'>;
                Update: Partial<Omit<CourseReview, 'id' | 'created_at' | 'updated_at'>>;
            };
            learning_paths: {
                Row: LearningPath;
                Insert: Omit<LearningPath, 'id' | 'created_at' | 'updated_at'>;
                Update: Partial<Omit<LearningPath, 'id' | 'created_at' | 'updated_at'>>;
            };
            learning_path_courses: {
                Row: LearningPathCourse;
                Insert: Omit<LearningPathCourse, 'id' | 'created_at'>;
                Update: Partial<Omit<LearningPathCourse, 'id' | 'created_at'>>;
            };
            discussions: {
                Row: Discussion;
                Insert: Omit<Discussion, 'id' | 'created_at' | 'updated_at'>;
                Update: Partial<Omit<Discussion, 'id' | 'created_at' | 'updated_at'>>;
            };
            discussion_comments: {
                Row: DiscussionComment;
                Insert: Omit<DiscussionComment, 'id' | 'created_at' | 'updated_at'>;
                Update: Partial<Omit<DiscussionComment, 'id' | 'created_at' | 'updated_at'>>;
            };
            course_inquiries: {
                Row: CourseInquiry;
                Insert: Omit<CourseInquiry, 'id' | 'created_at' | 'updated_at'>;
                Update: Partial<Omit<CourseInquiry, 'id' | 'created_at' | 'updated_at'>>;
            };
            enrollment_requests: {
                Row: EnrollmentRequest;
                Insert: Omit<EnrollmentRequest, 'id' | 'created_at' | 'updated_at'>;
                Update: Partial<Omit<EnrollmentRequest, 'id' | 'created_at' | 'updated_at'>>;
            };
        };
    };
}

export interface Discussion {
    id: string;
    title: string;
    content: string;
    category: 'ai' | 'robotics' | 'science' | 'math' | 'general';
    author_id: string;
    author_name: string;
    image_url?: string;
    view_count: number;
    is_pinned: boolean;
    is_locked: boolean;
    created_at: string;
    updated_at: string;
}

export interface DiscussionComment {
    id: string;
    discussion_id: string;
    parent_id?: string;
    content: string;
    author_id: string;
    author_name: string;
    upvotes: number;
    created_at: string;
    updated_at: string;
}

export interface DiscussionVote {
    id: string;
    item_id: string;
    item_type: 'discussion' | 'comment';
    user_id: string;
    created_at: string;
}

export interface LearningPath {
    id: string;
    title: string;
    slug: string;
    description?: string;
    duration?: string;
    modules_count: number;
    icon: string;
    color: string;
    is_popular: boolean;
    display_order: number;
    is_active: boolean;
    created_at: string;
    updated_at: string;
}

export interface LearningPathCourse {
    id: string;
    learning_path_id: string;
    course_id: string;
    display_order: number;
    created_at: string;
}

export interface Course {
    id: string;
    title: string;
    description?: string;
    category: string;
    rating: number;
    students: number;
    price: number;
    level: 'Beginner' | 'Intermediate' | 'Advanced';
    duration: string;
    image_url?: string;
    instructor_id?: string;
    created_at: string;
    updated_at: string;
}

export interface FacultyMember {
    id: string;
    name: string;
    title: string;
    department?: string;
    bio?: string;
    image_url?: string;
    email?: string;
    specializations?: string[];
    research_areas?: string[];
    publications: number;
    created_at: string;
    updated_at: string;
}

export interface NewsArticle {
    id: string;
    title: string;
    summary?: string;
    content?: string;
    category: string;
    author?: string;
    published_date: string;
    image_url?: string;
    source_url?: string;
    tags?: string[];
    views: number;
    created_at: string;
    updated_at: string;
}

export interface Enrollment {
    id: string;
    user_id?: string;
    course_id: string;
    enrolled_at: string;
    progress: number;
    completed: boolean;
    enrollment_period?: string;
    payment_status?: 'paid' | 'unpaid' | 'partial';
    student_name?: string;
    student_email?: string;
}

export interface CourseInquiry {
    id: string;
    name: string;
    dob?: string;
    age?: number;
    gender?: string;
    class?: string;
    phone?: string;
    email: string;
    course_id?: string;
    course_title?: string;
    school?: string;
    guardian_name?: string;
    message?: string;
    status: 'pending' | 'contacted' | 'resolved';
    created_at: string;
    updated_at: string;
}

export interface EnrollmentRequest {
    id: string;
    name: string;
    dob?: string;
    age?: number;
    gender?: string;
    class?: string;
    phone: string;
    email: string;
    school?: string;
    guardian_name?: string;
    course_title?: string;
    course_ids?: string[];
    message?: string;
    status: 'pending' | 'contacted' | 'enrolled' | 'rejected';
    enrollment_id?: string;
    created_at: string;
    updated_at: string;
}

export interface CourseReview {
    id: string;
    course_id: string;
    user_id: string;
    rating: number;
    review_text?: string;
    created_at: string;
    updated_at: string;
}

// API Response Types
export interface ApiResponse<T> {
    data?: T;
    error?: string;
    message?: string;
}

export interface PaginatedResponse<T> {
    data: T[];
    page: number;
    limit: number;
    total: number;
    hasMore: boolean;
}

// Filter Types
export interface CourseFilters {
    category?: string;
    level?: string;
    minRating?: number;
    maxPrice?: number;
    search?: string;
    limit?: number;
    offset?: number;
}

export interface NewsFilters {
    category?: string;
    tags?: string[];
    search?: string;
    limit?: number;
    offset?: number;
}

// Frontend Component Props Types
export interface CourseCardProps {
    course: Course;
    onEnroll?: (courseId: string) => void;
}

export interface FacultyCardProps {
    faculty: FacultyMember;
    showDetails?: boolean;
}

export interface NewsCardProps {
    article: NewsArticle;
    variant?: 'compact' | 'detailed';
}
