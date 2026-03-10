import { NewsService } from "@/lib/services/news.service";
import NewsForm from "./NewsForm";
import { notFound } from "next/navigation";

interface PageProps {
    params: Promise<{ id: string }>;
}

export default async function EditNewsPage({ params }: PageProps) {
    const { id } = await params;

    // Handle "new" route
    if (id === "new") {
        return <NewsForm isNew />;
    }

    // Fetch existing article
    const article = await NewsService.getNewsById(id);

    if (!article) {
        notFound();
    }

    return <NewsForm article={article} />;
}
