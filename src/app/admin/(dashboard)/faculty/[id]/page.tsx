import { FacultyService } from "@/lib/services/faculty.service";
import FacultyForm from "./FacultyForm";
import { notFound } from "next/navigation";

interface PageProps {
    params: Promise<{ id: string }>;
}

export default async function EditFacultyPage({ params }: PageProps) {
    const { id } = await params;

    // Handle "new" route
    if (id === "new") {
        return <FacultyForm isNew />;
    }

    // Fetch existing faculty member
    const member = await FacultyService.getFacultyById(id);

    if (!member) {
        notFound();
    }

    return <FacultyForm member={member} />;
}
