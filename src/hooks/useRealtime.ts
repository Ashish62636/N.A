// src/hooks/useRealtime.ts
// React hooks for real-time subscriptions

import { useEffect, useRef, useState, useCallback } from 'react';
import { RealtimeChannel } from '@supabase/supabase-js';
import {
    subscribeToCourses,
    subscribeToNews,
    subscribeToEnrollments,
    subscribeToCourseReviews,
    unsubscribe
} from '@/lib/realtime/subscriptions';
import { Course, NewsArticle, Enrollment, CourseReview } from '@/types/database.types';

type RealtimePayload<T> = {
    eventType: 'INSERT' | 'UPDATE' | 'DELETE';
    new: T;
    old: T;
};

/**
 * Hook for real-time course updates
 */
export function useRealtimeCourses(initialCourses: Course[] = []) {
    const [courses, setCourses] = useState<Course[]>(initialCourses);
    const channelRef = useRef<RealtimeChannel | null>(null);

    useEffect(() => {
        channelRef.current = subscribeToCourses<Course>((payload) => {
            switch (payload.eventType) {
                case 'INSERT':
                    setCourses((prev) => [payload.new, ...prev]);
                    break;
                case 'UPDATE':
                    setCourses((prev) =>
                        prev.map((course) =>
                            course.id === payload.new.id ? payload.new : course
                        )
                    );
                    break;
                case 'DELETE':
                    setCourses((prev) =>
                        prev.filter((course) => course.id !== payload.old.id)
                    );
                    break;
            }
        });

        return () => {
            if (channelRef.current) {
                unsubscribe(channelRef.current);
            }
        };
    }, []);

    return { courses, setCourses };
}

/**
 * Hook for real-time news updates
 */
export function useRealtimeNews(initialNews: NewsArticle[] = []) {
    const [news, setNews] = useState<NewsArticle[]>(initialNews);
    const channelRef = useRef<RealtimeChannel | null>(null);

    useEffect(() => {
        channelRef.current = subscribeToNews<NewsArticle>((payload) => {
            switch (payload.eventType) {
                case 'INSERT':
                    setNews((prev) => [payload.new, ...prev]);
                    break;
                case 'UPDATE':
                    setNews((prev) =>
                        prev.map((article) =>
                            article.id === payload.new.id ? payload.new : article
                        )
                    );
                    break;
                case 'DELETE':
                    setNews((prev) =>
                        prev.filter((article) => article.id !== payload.old.id)
                    );
                    break;
            }
        });

        return () => {
            if (channelRef.current) {
                unsubscribe(channelRef.current);
            }
        };
    }, []);

    return { news, setNews };
}

/**
 * Hook for real-time enrollment updates
 */
export function useRealtimeEnrollments(userId: string, initialEnrollments: Enrollment[] = []) {
    const [enrollments, setEnrollments] = useState<Enrollment[]>(initialEnrollments);
    const channelRef = useRef<RealtimeChannel | null>(null);

    useEffect(() => {
        if (!userId) return;

        channelRef.current = subscribeToEnrollments<Enrollment>(userId, (payload) => {
            switch (payload.eventType) {
                case 'INSERT':
                    setEnrollments((prev) => [payload.new, ...prev]);
                    break;
                case 'UPDATE':
                    setEnrollments((prev) =>
                        prev.map((enrollment) =>
                            enrollment.id === payload.new.id ? payload.new : enrollment
                        )
                    );
                    break;
                case 'DELETE':
                    setEnrollments((prev) =>
                        prev.filter((enrollment) => enrollment.id !== payload.old.id)
                    );
                    break;
            }
        });

        return () => {
            if (channelRef.current) {
                unsubscribe(channelRef.current);
            }
        };
    }, [userId]);

    return { enrollments, setEnrollments };
}

/**
 * Hook for real-time course review updates
 */
export function useRealtimeReviews(courseId: string, initialReviews: CourseReview[] = []) {
    const [reviews, setReviews] = useState<CourseReview[]>(initialReviews);
    const channelRef = useRef<RealtimeChannel | null>(null);

    useEffect(() => {
        if (!courseId) return;

        channelRef.current = subscribeToCourseReviews<CourseReview>(courseId, (payload) => {
            switch (payload.eventType) {
                case 'INSERT':
                    setReviews((prev) => [payload.new, ...prev]);
                    break;
                case 'UPDATE':
                    setReviews((prev) =>
                        prev.map((review) =>
                            review.id === payload.new.id ? payload.new : review
                        )
                    );
                    break;
                case 'DELETE':
                    setReviews((prev) =>
                        prev.filter((review) => review.id !== payload.old.id)
                    );
                    break;
            }
        });

        return () => {
            if (channelRef.current) {
                unsubscribe(channelRef.current);
            }
        };
    }, [courseId]);

    return { reviews, setReviews };
}
