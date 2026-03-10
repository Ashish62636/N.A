import type { Metadata } from "next";
import FacultyHero from "@/components/faculty/FacultyHero";
import FacultyGrid from "@/components/faculty/FacultyGrid";
import ResearchSection from "@/components/faculty/ResearchSection";
import JoinCTA from "@/components/faculty/JoinCTA";
import Footer from "@/components/Footer";
import { getFaculty } from "@/lib/data";

export const metadata: Metadata = {
    title: "Faculty | Neos Astra",
    description: "Meet the world-class mentors, researchers, and innovators leading Neos Astra.",
};

export default async function FacultyPage() {
    const faculty = await getFaculty();

    return (
        <main className="min-h-screen bg-[#0B0E14] selection:bg-blue-500/30">
            <FacultyHero />
            <FacultyGrid initialFaculty={faculty} />
            <ResearchSection />
            <JoinCTA />
            <Footer />
        </main>
    );
}
