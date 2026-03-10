// src/lib/realtime/subscriptions.ts
// Real-time subscription utilities for Supabase

import { supabase } from '@/lib/supabase/client';
import { RealtimeChannel } from '@supabase/supabase-js';

type SubscriptionCallback<T> = (payload: {
    eventType: 'INSERT' | 'UPDATE' | 'DELETE';
    new: T;
    old: T;
}) => void;

/**
 * Subscribe to real-time changes on a table
 */
export function subscribeToTable<T>(
    table: string,
    callback: SubscriptionCallback<T>,
    filter?: { column: string; value: string }
): RealtimeChannel {
    let channel = supabase.channel(`${table}-changes`);

    if (filter) {
        channel = channel.on(
            'postgres_changes',
            {
                event: '*',
                schema: 'public',
                table: table,
                filter: `${filter.column}=eq.${filter.value}`
            },
            (payload) => {
                callback({
                    eventType: payload.eventType as 'INSERT' | 'UPDATE' | 'DELETE',
                    new: payload.new as T,
                    old: payload.old as T
                });
            }
        );
    } else {
        channel = channel.on(
            'postgres_changes',
            {
                event: '*',
                schema: 'public',
                table: table
            },
            (payload) => {
                callback({
                    eventType: payload.eventType as 'INSERT' | 'UPDATE' | 'DELETE',
                    new: payload.new as T,
                    old: payload.old as T
                });
            }
        );
    }

    channel.subscribe();
    return channel;
}

/**
 * Subscribe to course changes
 */
export function subscribeToCourses<T>(callback: SubscriptionCallback<T>): RealtimeChannel {
    return subscribeToTable('courses', callback);
}

/**
 * Subscribe to news changes
 */
export function subscribeToNews<T>(callback: SubscriptionCallback<T>): RealtimeChannel {
    return subscribeToTable('news_articles', callback);
}

/**
 * Subscribe to user's enrollment changes
 */
export function subscribeToEnrollments<T>(
    userId: string,
    callback: SubscriptionCallback<T>
): RealtimeChannel {
    return subscribeToTable('enrollments', callback, {
        column: 'user_id',
        value: userId
    });
}

/**
 * Subscribe to course reviews
 */
export function subscribeToCourseReviews<T>(
    courseId: string,
    callback: SubscriptionCallback<T>
): RealtimeChannel {
    return subscribeToTable('course_reviews', callback, {
        column: 'course_id',
        value: courseId
    });
}

/**
 * Unsubscribe from a channel
 */
export function unsubscribe(channel: RealtimeChannel): void {
    supabase.removeChannel(channel);
}
