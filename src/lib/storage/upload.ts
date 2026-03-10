// src/lib/storage/upload.ts
// File storage utilities for Supabase Storage

import { supabaseAdmin } from '@/lib/supabase/server';
import { v4 as uuidv4 } from 'uuid';

/**
 * Upload a file to Supabase Storage
 */
export async function uploadFile(
    file: File,
    bucket: string,
    folder?: string
): Promise<string> {
    const fileExt = file.name.split('.').pop();
    const fileName = `${uuidv4()}.${fileExt}`;
    const filePath = folder ? `${folder}/${fileName}` : fileName;

    const { error } = await supabaseAdmin.storage
        .from(bucket)
        .upload(filePath, file, {
            cacheControl: '3600',
            upsert: false
        });

    if (error) {
        console.error('Upload error:', error);
        throw new Error('Failed to upload file');
    }

    // Get public URL
    const { data } = supabaseAdmin.storage
        .from(bucket)
        .getPublicUrl(filePath);

    return data.publicUrl;
}

/**
 * Delete a file from Supabase Storage
 */
export async function deleteFile(bucket: string, filePath: string): Promise<void> {
    const { error } = await supabaseAdmin.storage
        .from(bucket)
        .remove([filePath]);

    if (error) {
        console.error('Delete error:', error);
        throw new Error('Failed to delete file');
    }
}

/**
 * Get signed URL for private file access
 */
export async function getSignedUrl(
    bucket: string,
    filePath: string,
    expiresIn: number = 3600
): Promise<string> {
    const { data, error } = await supabaseAdmin.storage
        .from(bucket)
        .createSignedUrl(filePath, expiresIn);

    if (error) {
        console.error('Signed URL error:', error);
        throw new Error('Failed to get signed URL');
    }

    return data.signedUrl;
}

/**
 * Create storage buckets (run once during setup)
 */
export async function createBuckets(): Promise<void> {
    const buckets = ['course-images', 'faculty-images', 'news-images'];

    for (const bucket of buckets) {
        const { error } = await supabaseAdmin.storage.createBucket(bucket, {
            public: true,
            fileSizeLimit: 5242880, // 5MB
            allowedMimeTypes: ['image/jpeg', 'image/png', 'image/webp', 'image/gif']
        });

        if (error && !error.message.includes('already exists')) {
            console.error(`Error creating bucket ${bucket}:`, error);
        }
    }
}
