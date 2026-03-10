import { notFound } from "next/navigation";
import Link from "next/link";
import type { Metadata } from "next";
import { ArrowLeft, ArrowRight, BookOpen, Target, Sparkles } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import SubjectCarousel from "@/components/courses/SubjectCarousel";
import { getLevelDetail, getAllLevelSlugs } from "@/lib/course-details";
import type { LevelSubject } from "@/lib/course-details";

// ============================================================================
// STATIC GENERATION
// ============================================================================

interface Props {
    params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
    return getAllLevelSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
    const { slug } = await params;
    const level = getLevelDetail(slug);
    if (!level) return { title: "Course Not Found | Neos Astra" };

    return {
        title: `${level.title} Program | Neos Astra`,
        description: level.description,
    };
}

// ============================================================================
// SUB-COMPONENTS
// ============================================================================

interface SubjectSectionProps {
    subject: LevelSubject;
    index: number;
    accentColor: string;
    gradientFrom: string;
    gradientTo: string;
}

function SubjectSection({ subject, index, accentColor, gradientFrom, gradientTo }: SubjectSectionProps) {
    return (
        <div className="relative">
            {/* Subject number + title */}
            <div className="flex items-center gap-4 mb-6">
                <div className={`w-10 h-10 rounded-xl bg-linear-to-br ${gradientFrom} ${gradientTo} flex items-center justify-center shrink-0`}>
                    <span className="text-sm font-bold text-white">{index + 1}</span>
                </div>
                <h3 className="text-2xl md:text-3xl font-bold text-white">{subject.title}</h3>
            </div>

            {/* Image Carousel */}
            <SubjectCarousel images={subject.images} alt={subject.title} />

            {/* Expanded content */}
            <div className="mt-8 space-y-8">
                {/* About */}
                <div className="bg-slate-900/50 border border-white/5 rounded-2xl p-6 md:p-8">
                    <div className="flex items-center gap-3 mb-4">
                        <div className={`w-8 h-8 rounded-lg bg-linear-to-br ${gradientFrom}/20 ${gradientTo}/20 flex items-center justify-center`}>
                            <BookOpen className={`w-4 h-4 ${accentColor}`} />
                        </div>
                        <h4 className="text-lg font-semibold text-white">About This Course</h4>
                    </div>
                    <p className="text-slate-400 leading-relaxed">{subject.about}</p>
                </div>

                {/* What You'll Learn */}
                <div className="bg-slate-900/50 border border-white/5 rounded-2xl p-6 md:p-8">
                    <div className="flex items-center gap-3 mb-4">
                        <div className={`w-8 h-8 rounded-lg bg-linear-to-br ${gradientFrom}/20 ${gradientTo}/20 flex items-center justify-center`}>
                            <Target className={`w-4 h-4 ${accentColor}`} />
                        </div>
                        <h4 className="text-lg font-semibold text-white">What You&apos;ll Learn</h4>
                    </div>
                    <p className="text-slate-400 leading-relaxed">{subject.learningPath}</p>
                </div>

                {/* Skills */}
                <div className="bg-slate-900/50 border border-white/5 rounded-2xl p-6 md:p-8">
                    <div className="flex items-center gap-3 mb-4">
                        <div className={`w-8 h-8 rounded-lg bg-linear-to-br ${gradientFrom}/20 ${gradientTo}/20 flex items-center justify-center`}>
                            <Sparkles className={`w-4 h-4 ${accentColor}`} />
                        </div>
                        <h4 className="text-lg font-semibold text-white">Skills You&apos;ll Gain</h4>
                    </div>
                    <p className="text-slate-400 leading-relaxed">{subject.skills}</p>
                </div>
            </div>
        </div>
    );
}

// ============================================================================
// MAIN PAGE
// ============================================================================

export default async function CourseDetailPage({ params }: Props) {
    const { slug } = await params;
    const level = getLevelDetail(slug);

    if (!level) {
        notFound();
    }

    return (
        <main className="min-h-screen bg-[#0B0E14] text-white selection:bg-cyan-500/30">
            <Navbar />

            {/* Hero Section */}
            <section className="relative pt-28 pb-12 md:pt-36 md:pb-16 overflow-hidden">
                {/* Background glow */}
                <div
                    className={`absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-4xl h-96 bg-linear-to-br ${level.gradientFrom} ${level.gradientTo} opacity-10 blur-[120px] rounded-full pointer-events-none`}
                />

                <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                    {/* Back link */}
                    <Link
                        href="/#curriculum"
                        className="inline-flex items-center gap-2 text-sm text-slate-400 hover:text-white transition-colors mb-8 group"
                    >
                        <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
                        Back to Curriculum
                    </Link>

                    {/* Level badge */}
                    <div className="mb-6">
                        <span className={`inline-flex items-center gap-2 px-3 py-1 rounded-full ${level.accentColor} bg-white/5 border border-white/10`}>
                            <span className="text-xs font-semibold tracking-wider uppercase">
                                {level.grades}
                            </span>
                        </span>
                    </div>

                    <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-4 leading-tight">
                        {level.title}{" "}
                        <span className={`bg-linear-to-r ${level.gradientFrom} ${level.gradientTo} bg-clip-text text-transparent`}>
                            Program
                        </span>
                    </h1>

                    <p className="text-lg text-slate-400 leading-relaxed max-w-2xl">
                        {level.description}
                    </p>
                </div>
            </section>

            {/* Subjects */}
            <section className="py-12 md:py-16">
                <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
                    {level.subjects.map((subject, index) => (
                        <SubjectSection
                            key={subject.title}
                            subject={subject}
                            index={index}
                            accentColor={level.accentColor}
                            gradientFrom={level.gradientFrom}
                            gradientTo={level.gradientTo}
                        />
                    ))}
                </div>
            </section>

            {/* CTA Section */}
            <section className="py-16 md:py-24">
                <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className={`relative rounded-3xl bg-linear-to-br ${level.gradientFrom}/10 ${level.gradientTo}/10 border border-white/5 p-8 md:p-16 text-center overflow-hidden`}>
                        <div className={`absolute top-0 right-0 w-96 h-96 bg-linear-to-br ${level.gradientFrom} ${level.gradientTo} opacity-5 blur-[100px] rounded-full pointer-events-none`} />

                        <div className="relative z-10">
                            <h2 className="text-3xl md:text-4xl font-bold mb-4">
                                Ready to Start{" "}
                                <span className={`bg-linear-to-r ${level.gradientFrom} ${level.gradientTo} bg-clip-text text-transparent`}>
                                    Learning?
                                </span>
                            </h2>
                            <p className="text-slate-400 text-lg max-w-2xl mx-auto mb-8">
                                Fill out a quick enquiry form and our team will get back to you with all the details about enrollment, schedule, and fees.
                            </p>
                            <Link
                                href={`/contact?courseName=${encodeURIComponent(level.title)}`}
                                className={`inline-flex items-center gap-2 px-8 py-4 rounded-xl bg-linear-to-r ${level.gradientFrom} ${level.gradientTo} text-white font-semibold text-lg hover:opacity-90 transition-opacity`}
                            >
                                Enquire Now
                                <ArrowRight className="w-5 h-5" />
                            </Link>
                        </div>
                    </div>
                </div>
            </section>

            <Footer />
        </main>
    );
}
