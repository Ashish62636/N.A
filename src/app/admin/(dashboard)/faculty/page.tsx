import { getCurrentUser } from "@/lib/auth/auth";
import { FacultyService } from "@/lib/services/faculty.service";
import FacultyListClient from "./FacultyListClient";

export default async function AdminFacultyPage() {
    const user = await getCurrentUser();
    const faculty = await FacultyService.getAllFaculty();

    return <FacultyListClient faculty={faculty} userRole={user?.role || "viewer"} />;
}
