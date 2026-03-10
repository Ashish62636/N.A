import { getCurrentUser } from "@/lib/auth/auth";
import { InquiriesService } from "@/lib/services/inquiries.service";
import { EnrollmentRequestsService } from "@/lib/services/enrollment-requests.service";
import InquiriesListClient from "./InquiriesListClient";

export default async function AdminInquiriesPage() {
    const user = await getCurrentUser();
    const [inquiries, enrollmentRequests] = await Promise.all([
        InquiriesService.getAllInquiries(),
        EnrollmentRequestsService.getAll(),
    ]);

    return (
        <InquiriesListClient
            inquiries={inquiries}
            enrollmentRequests={enrollmentRequests}
            userRole={user?.role || "viewer"}
        />
    );
}
