import { DiscussionService } from "@/lib/services/discussion.service";
import DiscussionForm from "./DiscussionForm";
import { notFound } from "next/navigation";
import { getCurrentUser } from "@/lib/auth/auth";

interface PageProps {
    params: Promise<{ id: string }>;
}

export default async function EditDiscussionPage({ params }: PageProps) {
    const { id } = await params;
    const user = await getCurrentUser();

    // Handle "new" route
    if (id === "new") {
        return <DiscussionForm isNew userId={user?.id} userName={user?.email?.split("@")[0] || "Admin"} />;
    }

    // Fetch existing discussion
    const discussion = await DiscussionService.getDiscussionById(id);

    if (!discussion) {
        notFound();
    }

    return <DiscussionForm discussion={discussion} userId={user?.id} userName={user?.email?.split("@")[0] || "Admin"} />;
}
