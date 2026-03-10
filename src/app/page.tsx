import dynamic from "next/dynamic";
import Hero from "@/components/Hero";
import { getHomePageNews, HomePageNewsData } from "@/lib/data";

// Lazy load Features section for better initial page load
const Features = dynamic(() => import("@/components/Features"), {
  loading: () => (
    <div className="py-20 bg-slate-950 flex items-center justify-center min-h-[400px]">
      <div className="animate-pulse text-slate-500">Loading Features...</div>
    </div>
  ),
});


const Curriculum = dynamic(() => import("@/components/Curriculum"), {
  loading: () => null,
});

const TechNews = dynamic(() => import("@/components/TechNews"), {
  loading: () => null, // Lower priority, can just lazy load silently or small spinner
});

const Footer = dynamic(() => import("@/components/Footer"));

export default async function Home() {
  // Fetch news data for TechNews section
  const newsData = await getHomePageNews();

  return (
    <main className="min-h-screen bg-[#0B0E14] flex flex-col items-center justify-between">
      <Hero />
      <Features />
      <TechNews newsData={newsData} />
      <Curriculum />
      <Footer />
    </main>
  );
}
