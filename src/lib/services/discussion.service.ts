import { supabase } from "@/lib/supabase";
import { Discussion, DiscussionComment } from "@/types/database.types";

export const DiscussionService = {
    // Get discussions with optional pagination and category filter
    async getDiscussions(options?: {
        category?: string;
        limit?: number;
        offset?: number;
    }) {
        const { category, limit = 10, offset = 0 } = options || {};

        let query = supabase
            .from("discussions")
            .select("*", { count: "exact" })
            .order("is_pinned", { ascending: false })
            .order("created_at", { ascending: false })
            .range(offset, offset + limit - 1);

        if (category && category !== "all") {
            query = query.eq("category", category);
        }

        const { data, error, count } = await query;
        if (error) throw error;
        return {
            discussions: data as Discussion[],
            total: count || 0
        };
    },

    // Legacy method for backwards compatibility (returns just array)
    async getAllDiscussions(category?: string) {
        let query = supabase
            .from("discussions")
            .select("*")
            .order("is_pinned", { ascending: false })
            .order("created_at", { ascending: false });

        if (category && category !== "all") {
            query = query.eq("category", category);
        }

        const { data, error } = await query;
        if (error) throw error;
        return data as Discussion[];
    },

    // Get single discussion by ID
    async getDiscussionById(id: string) {
        const { data, error } = await supabase
            .from("discussions")
            .select("*")
            .eq("id", id)
            .single();

        if (error) throw error;
        return data as Discussion;
    },

    // Create a new discussion (Admin action)
    async createDiscussion(
        title: string,
        content: string,
        category: string,
        userId: string,
        userName: string,
        isPinned: boolean = false,
        isLocked: boolean = false
    ) {
        const { data, error } = await supabase
            .from("discussions")
            .insert({
                title,
                content,
                category,
                author_id: userId,
                author_name: userName,
                is_pinned: isPinned,
                is_locked: isLocked,
            })
            .select()
            .single();

        if (error) throw error;
        return data as Discussion;
    },

    // Update a discussion (Admin action)
    async updateDiscussion(id: string, updates: Partial<Discussion>) {
        const { data, error } = await supabase
            .from("discussions")
            .update({
                ...updates,
                updated_at: new Date().toISOString(),
            })
            .eq("id", id)
            .select()
            .single();

        if (error) throw error;
        return data as Discussion;
    },

    // Delete a discussion (and cascade comments via DB constraint)
    async deleteDiscussion(id: string) {
        const { error } = await supabase
            .from("discussions")
            .delete()
            .eq("id", id);

        if (error) throw error;
    },

    // Get comments for a discussion
    async getComments(discussionId: string) {
        const { data, error } = await supabase
            .from("discussion_comments")
            .select("*")
            .eq("discussion_id", discussionId)
            .order("upvotes", { ascending: false })
            .order("created_at", { ascending: true });

        if (error) throw error;
        return data as DiscussionComment[];
    },

    // Create a new comment (Student action)
    async createComment(discussionId: string, content: string, userId: string, userName: string, parentId?: string) {
        const { data, error } = await supabase
            .from("discussion_comments")
            .insert({
                discussion_id: discussionId,
                content,
                parent_id: parentId,
                author_id: userId,
                author_name: userName,
            })
            .select()
            .single();

        if (error) throw error;
        return data as DiscussionComment;
    },

    // Update a comment (Author action)
    async updateComment(id: string, content: string) {
        const { error } = await supabase
            .from("discussion_comments")
            .update({ content, updated_at: new Date().toISOString() })
            .eq("id", id);

        if (error) throw error;
    },

    // Delete a comment (Author action)
    async deleteComment(id: string) {
        const { error } = await supabase
            .from("discussion_comments")
            .delete()
            .eq("id", id);

        if (error) throw error;
    },

    // Upvote/Downvote logic (placeholder for now)
    async vote(itemId: string, itemType: "discussion" | "comment") {
        // Implementation omitted for brevity in first pass
    }
};
