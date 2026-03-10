import { getCurrentUser } from "@/lib/auth/auth";
import { DiscussionService } from "@/lib/services/discussion.service";
import DiscussionsListClient from "./DiscussionsListClient";

export default async function AdminDiscussionsPage() {
    const user = await getCurrentUser();
    // Fetch first page of 10 discussions
    const { discussions, total } = await DiscussionService.getDiscussions({ limit: 10, offset: 0 });

    return (
        <DiscussionsListClient
            initialDiscussions={discussions}
            initialTotal={total}
            userRole={user?.role || "viewer"}
        />
    );
}
