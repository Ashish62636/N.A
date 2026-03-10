import { redirect } from "next/navigation";
import { getCurrentUser, hasPermission } from "@/lib/auth/auth";
import { AuthService } from "@/lib/services/auth.service";
import UsersListClient from "./UsersListClient";

export default async function AdminUsersPage() {
    const user = await getCurrentUser();

    // Only super_admin can access this page
    if (!user || !hasPermission(user.role, "super_admin")) {
        redirect("/admin");
    }

    const users = await AuthService.getAllUsersWithRoles();

    return <UsersListClient users={users} />;
}
