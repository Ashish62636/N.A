import React from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import CommunityHero from "@/components/community/CommunityHero";
import CommunityForums from "@/components/community/CommunityForums";
import EventsSection from "@/components/community/EventsSection";

export const metadata = {
    title: "Community | Neos Astra",
    description: "Join the global community of AI engineers, roboticists, and scientists.",
};

export default function CommunityPage() {
    return (
        <main className="min-h-screen bg-[#0B0E14] text-white">
            <Navbar />
            <CommunityHero />
            <CommunityForums />
            <EventsSection />
            <Footer />
        </main>
    );
}
