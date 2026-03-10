import { SessionProvider } from "@/components/admin/SessionProvider";

export const metadata = {
    title: "Admin Panel | Neo",
    description: "Admin dashboard for managing content",
};

// Root admin layout - just provides SessionProvider
// Auth check happens in (dashboard) layout
export default function AdminRootLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <SessionProvider>
            {children}
        </SessionProvider>
    );
}
