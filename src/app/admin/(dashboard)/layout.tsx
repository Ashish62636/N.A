import { redirect } from "next/navigation";
import { getCurrentUser, getSession } from "@/lib/auth/auth";
import AdminLayoutClient from "@/components/admin/AdminLayoutClient";
import AccessDenied from "@/components/admin/AccessDenied";

// This layout applies to all authenticated admin pages
export default async function AdminDashboardLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    const session = await getSession();

    // If not logged in at all, redirect to login
    if (!session?.user) {
        redirect("/admin/login");
    }

    // User is authenticated, check if they have a role
    const user = await getCurrentUser();

    // If no role assigned, show Access Denied page
    if (!user) {
        return <AccessDenied userEmail={session.user.email || ""} />;
    }

    return (
        <AdminLayoutClient userRole={user.role} userEmail={user.email}>
            {children}
        </AdminLayoutClient>
    );
}
