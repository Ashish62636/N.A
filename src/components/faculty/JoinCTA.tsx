"use client";

import React from "react";
import { ArrowRight, Sparkles } from "lucide-react";

export default function JoinCTA() {
    return (
        <section className="py-24 bg-[#0B0E14] relative">
            <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="relative rounded-3xl overflow-hidden p-12 text-center border border-white/10 bg-[#151921]">

                    {/* Decorative Background */}
                    <div className="absolute top-0 left-0 w-full h-full bg-linear-to-r from-blue-900/20 to-purple-900/20 pointer-events-none" />
                    <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-px bg-linear-to-r from-transparent via-blue-500 to-transparent opacity-50" />

                    <div className="relative z-10 flex flex-col items-center">
                        <div className="inline-flex items-center gap-2 text-yellow-400 font-bold tracking-wider text-xs uppercase mb-6 bg-yellow-400/10 px-3 py-1 rounded-full border border-yellow-400/20">
                            <Sparkles className="w-3 h-3" /> Careers at Neos Astra
                        </div>

                        <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">
                            Join Our Faculty Team
                        </h2>

                        <p className="text-gray-400 text-lg max-w-2xl mb-10 leading-relaxed">
                            We are always looking for passionate educators, researchers, and innovators to help shape the next generation of potential-filled minds.
                        </p>

                        <div className="flex flex-col sm:flex-row gap-4 w-full justify-center">
                            <button className="bg-white text-black px-8 py-3.5 rounded-full font-bold hover:bg-gray-200 transition-colors flex items-center justify-center gap-2 shadow-lg shadow-white/5">
                                View Open Positions <ArrowRight className="w-4 h-4" />
                            </button>
                            <button className="bg-transparent border border-white/20 text-white px-8 py-3.5 rounded-full font-bold hover:bg-white/5 transition-colors">
                                Resident Opportunities
                            </button>
                        </div>
                    </div>

                </div>
            </div>
        </section>
    );
}
