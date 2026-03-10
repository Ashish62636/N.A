import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import EnrollmentForm from "@/components/enroll/EnrollmentForm";

export const metadata: Metadata = {
    title: "Enroll Your Child | Neos Astra",
    description:
        "Enroll your child in one or more of our cutting-edge courses in AI, Robotics, and Data Science.",
};

export default async function EnrollPage() {

    return (
        <main className="min-h-screen bg-[#0B0E14] text-white selection:bg-cyan-500/30 font-sans">
            <Navbar />
            <div className="pt-24 pb-20">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 items-start">
                        {/* Left Side - Info */}
                        <div className="lg:col-span-2 lg:sticky lg:top-32">
                            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 mb-6">
                                <span className="flex h-2 w-2 relative">
                                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                                    <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                                </span>
                                <span className="text-emerald-400 text-xs font-semibold tracking-wider uppercase">
                                    Enrollment Open
                                </span>
                            </div>

                            <h1 className="text-4xl md:text-5xl font-bold mb-6">
                                Enroll Your{" "}
                                <span className="bg-linear-to-r from-emerald-400 to-cyan-500 bg-clip-text text-transparent">
                                    Child Today
                                </span>
                            </h1>

                            <p className="text-lg text-slate-400 mb-8 leading-relaxed">
                                Fill in your child&apos;s details and select the courses you&apos;d like
                                them to join. You can pick one or multiple courses at once.
                            </p>

                            {/* Steps */}
                            <div className="space-y-4">
                                <div className="flex items-start gap-4">
                                    <div className="shrink-0 w-8 h-8 rounded-full bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400 text-sm font-bold">
                                        1
                                    </div>
                                    <div>
                                        <p className="text-white font-medium">Fill Student Details</p>
                                        <p className="text-slate-500 text-sm">
                                            Enter your child&apos;s name, DOB, school, and contact info.
                                        </p>
                                    </div>
                                </div>
                                <div className="flex items-start gap-4">
                                    <div className="shrink-0 w-8 h-8 rounded-full bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400 text-sm font-bold">
                                        2
                                    </div>
                                    <div>
                                        <p className="text-white font-medium">Select Courses</p>
                                        <p className="text-slate-500 text-sm">
                                            Choose one or more courses to enroll in.
                                        </p>
                                    </div>
                                </div>
                                <div className="flex items-start gap-4">
                                    <div className="shrink-0 w-8 h-8 rounded-full bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400 text-sm font-bold">
                                        3
                                    </div>
                                    <div>
                                        <p className="text-white font-medium">Submit & We&apos;ll Reach Out</p>
                                        <p className="text-slate-500 text-sm">
                                            Our team will contact you to confirm the enrollment.
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Right Side - Form */}
                        <div className="lg:col-span-3">
                            <EnrollmentForm />
                        </div>
                    </div>
                </div>
            </div>
            <Footer />
        </main>
    );
}
