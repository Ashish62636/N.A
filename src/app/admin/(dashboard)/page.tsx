import { getCurrentUser } from "@/lib/auth/auth";
import { CoursesService } from "@/lib/services/courses.service";
import { FacultyService } from "@/lib/services/faculty.service";
import { NewsService } from "@/lib/services/news.service";
import { LayoutDashboard, Newspaper, GraduationCap, Users, TrendingUp, Eye } from "lucide-react";

interface StatCardProps {
    title: string;
    value: string | number;
    icon: React.ReactNode;
    trend?: string;
    color: string;
}

function StatCard({ title, value, icon, trend, color }: StatCardProps) {
    return (
        <div className="bg-slate-900 border border-slate-800 rounded-xl p-6">
            <div className="flex items-start justify-between">
                <div>
                    <p className="text-sm text-slate-400 mb-1">{title}</p>
                    <p className="text-3xl font-bold text-white">{value}</p>
                    {trend && (
                        <p className="text-sm text-emerald-400 mt-2 flex items-center gap-1">
                            <TrendingUp className="w-4 h-4" />
                            {trend}
                        </p>
                    )}
                </div>
                <div className={`p-3 rounded-lg ${color}`}>{icon}</div>
            </div>
        </div>
    );
}

export default async function AdminDashboard() {
    const user = await getCurrentUser();

    // Fetch stats
    const [courses, faculty, news] = await Promise.all([
        CoursesService.getAllCourses({ limit: 1000 }),
        FacultyService.getAllFaculty(),
        NewsService.getAllNews({ limit: 1000 }),
    ]);

    const totalViews = news.reduce((acc, article) => acc + (article.views || 0), 0);

    return (
        <div>
            {/* Header */}
            <div className="mb-8">
                <h1 className="text-3xl font-bold text-white mb-2">Dashboard</h1>
                <p className="text-slate-400">
                    Welcome back, <span className="text-cyan-400">{user?.email}</span>
                </p>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                <StatCard
                    title="Total Courses"
                    value={courses.length}
                    icon={<GraduationCap className="w-6 h-6 text-blue-400" />}
                    color="bg-blue-500/10"
                />
                <StatCard
                    title="Faculty Members"
                    value={faculty.length}
                    icon={<Users className="w-6 h-6 text-purple-400" />}
                    color="bg-purple-500/10"
                />
                <StatCard
                    title="News Articles"
                    value={news.length}
                    icon={<Newspaper className="w-6 h-6 text-emerald-400" />}
                    color="bg-emerald-500/10"
                />
                <StatCard
                    title="Total Views"
                    value={totalViews.toLocaleString()}
                    icon={<Eye className="w-6 h-6 text-orange-400" />}
                    color="bg-orange-500/10"
                />
            </div>

            {/* Quick Actions */}
            <div className="bg-slate-900 border border-slate-800 rounded-xl p-6">
                <h2 className="text-xl font-bold text-white mb-4">Quick Actions</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                    <a
                        href="/admin/news"
                        className="flex items-center gap-3 p-4 rounded-lg bg-slate-800 hover:bg-slate-700 transition-colors"
                    >
                        <Newspaper className="w-5 h-5 text-cyan-400" />
                        <span className="text-white font-medium">Manage News</span>
                    </a>
                    <a
                        href="/admin/courses"
                        className="flex items-center gap-3 p-4 rounded-lg bg-slate-800 hover:bg-slate-700 transition-colors"
                    >
                        <GraduationCap className="w-5 h-5 text-cyan-400" />
                        <span className="text-white font-medium">Manage Courses</span>
                    </a>
                    <a
                        href="/admin/faculty"
                        className="flex items-center gap-3 p-4 rounded-lg bg-slate-800 hover:bg-slate-700 transition-colors"
                    >
                        <Users className="w-5 h-5 text-cyan-400" />
                        <span className="text-white font-medium">Manage Faculty</span>
                    </a>
                </div>
            </div>

            {/* Recent Activity */}
            <div className="mt-8 bg-slate-900 border border-slate-800 rounded-xl p-6">
                <h2 className="text-xl font-bold text-white mb-4">Recent News</h2>
                <div className="space-y-4">
                    {news.slice(0, 5).map((article) => (
                        <div
                            key={article.id}
                            className="flex items-center justify-between p-4 rounded-lg bg-slate-800/50"
                        >
                            <div>
                                <p className="text-white font-medium line-clamp-1">{article.title}</p>
                                <p className="text-sm text-slate-400">{article.category}</p>
                            </div>
                            <span className="text-sm text-slate-500">
                                {article.views} views
                            </span>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
