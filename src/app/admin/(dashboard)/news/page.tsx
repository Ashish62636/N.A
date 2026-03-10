import { getCurrentUser } from "@/lib/auth/auth";
import { NewsService } from "@/lib/services/news.service";
import NewsListClient from "./NewsListClient";

export default async function AdminNewsPage() {
    const user = await getCurrentUser();
    const articles = await NewsService.getAllNews();

    return <NewsListClient articles={articles} userRole={user?.role || "viewer"} />;
}
