"use client";

import React from "react";
import { CheckCircle2, Linkedin, Award, Share2 } from "lucide-react";

export default function CertificatesSection() {
    return (
        <section className="py-20 bg-[#0B0E14] relative overflow-hidden">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex flex-col lg:flex-row items-center gap-16">

                    {/* Content Side */}
                    <div className="w-full lg:w-1/2">
                        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-500/10 border border-purple-500/20 mb-6 text-purple-400 text-sm font-semibold tracking-wide">
                            <Award className="w-4 h-4" /> OFFICIAL CERTIFICATION
                        </div>

                        <h2 className="text-4xl md:text-5xl font-bold text-white mb-6 leading-tight">
                            Earn Industry <br />
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-600">
                                Recognized Certificates
                            </span>
                        </h2>

                        <p className="text-gray-400 text-lg mb-8 leading-relaxed">
                            Showcase your skills to top employers. Our certificates are verified, secure, and easily shareable on your professional network.
                        </p>

                        <div className="space-y-6">
                            {[
                                "Verified by Industry Experts",
                                "One-Click LinkedIn Sharing",
                                "Lifetime Validity & Global Recognition",
                                "Unique Credential ID for Verification"
                            ].map((feature, i) => (
                                <div key={i} className="flex items-center gap-3">
                                    <CheckCircle2 className="w-6 h-6 text-green-500 flex-shrink-0" />
                                    <span className="text-gray-300 font-medium">{feature}</span>
                                </div>
                            ))}
                        </div>

                        <a href="/contact" className="mt-10 inline-flex items-center gap-2 bg-white text-black px-8 py-3.5 rounded-full font-bold hover:bg-gray-200 transition-colors shadow-lg shadow-white/10">
                            Start Learning Now
                            <Share2 className="w-4 h-4" />
                        </a>
                    </div>

                    {/* Visual Side - Certificate Mockup */}
                    <div className="w-full lg:w-1/2 relative group">
                        {/* Glow effect */}
                        <div className="absolute inset-0 bg-gradient-to-r from-purple-500 to-pink-500 blur-[80px] opacity-20 group-hover:opacity-30 transition-opacity duration-500" />

                        {/* Certificate Card */}
                        <div className="relative bg-[#1A1D24] border-8 border-[#3A4352] p-8 rounded-xl shadow-2xl transform group-hover:scale-[1.02] transition-transform duration-500 aspect-[1.4/1] flex flex-col justify-between overflow-hidden">

                            {/* Decorative Background Pattern */}
                            <div className="absolute inset-0 opacity-5 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-white via-transparent to-transparent" />

                            {/* Header */}
                            <div className="flex justify-between items-start z-10">
                                <div className="text-2xl font-bold tracking-tight text-white">
                                    NEOS <span className="text-cyan-400">ASTRA</span>
                                </div>
                                <Award className="w-12 h-12 text-yellow-500" />
                            </div>

                            {/* Body */}
                            <div className="text-center z-10">
                                <div className="text-gray-400 uppercase tracking-widest text-sm mb-2">Certificate of Completion</div>
                                <div className="text-3xl md:text-4xl font-serif text-white mb-4">Alex Morgan</div>
                                <div className="h-0.5 w-32 bg-gradient-to-r from-transparent via-gray-500 to-transparent mx-auto mb-4" />
                                <div className="text-gray-300">Has successfully completed the course</div>
                                <div className="text-xl md:text-2xl font-bold text-white mt-2 text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-400">
                                    Advanced AI & Robotics Engineering
                                </div>
                            </div>

                            {/* Footer */}
                            <div className="flex justify-between items-end z-10 mt-8">
                                <div>
                                    <div className="text-xs text-gray-500 mb-1">Date</div>
                                    <div className="text-sm text-gray-300 font-mono">Dec 24, 2024</div>
                                </div>

                                {/* Signature */}
                                <div className="text-right">
                                    <div className="font-dancing-script text-2xl text-white opacity-80 rotate-[-5deg] mb-1">James Wilson</div>
                                    <div className="h-px w-24 bg-gray-500 mb-1 ml-auto" />
                                    <div className="text-xs text-gray-500">Instructor Signature</div>
                                </div>
                            </div>
                        </div>

                        {/* LinkedIn Badge */}
                        <div className="absolute -bottom-6 -right-6 bg-[#0077b5] text-white p-4 rounded-full shadow-xl border-4 border-[#0B0E14] animate-bounce duration-[3000ms]">
                            <Linkedin className="w-6 h-6" />
                        </div>
                    </div>

                </div>
            </div>
        </section>
    );
}
