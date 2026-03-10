"use client";

import React from "react";
import { Quote, Star } from "lucide-react";

const TESTIMONIALS = [
    {
        name: "Sarah Jenkins",
        role: "Junior AI Engineer @ TechCorp",
        imageColor: "bg-purple-500",
        initial: "S",
        quote: "The practical projects in the AI course were a game changer. I went from knowing zero Python to building my own neural networks in 3 months.",
        rating: 5,
    },
    {
        name: "David Chen",
        role: "Robotics Researcher",
        imageColor: "bg-blue-500",
        initial: "D",
        quote: "Neos Astra's simulation labs are incredibly realistic. The transition from the virtual environment to physical robots was seamless.",
        rating: 5,
    },
    {
        name: "Emily Rodriguez",
        role: "Data Analyst",
        imageColor: "bg-cyan-500",
        initial: "E",
        quote: "The community support is unmatched. Whenever I got stuck, I had mentors and peers helping me out within minutes. Best investment ever!",
        rating: 5,
    },
];

export default function SuccessStories() {
    return (
        <section className="py-24 bg-[#0B0E14] relative">
            {/* Background Gradient */}
            <div className="absolute bottom-0 right-0 w-[600px] h-[600px] bg-blue-900/10 blur-[120px] rounded-full pointer-events-none" />

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">
                        Student <span className="text-blue-500">Success Stories</span>
                    </h2>
                    <p className="text-gray-400 max-w-2xl mx-auto text-lg">
                        Join thousands of students who have transformed their careers through our platform.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {TESTIMONIALS.map((story, index) => (
                        <div key={index} className="bg-[#151921] border border-white/5 p-8 rounded-2xl relative hover:border-blue-500/30 transition-colors group">
                            {/* Quote Icon */}
                            <Quote className="absolute top-8 right-8 w-8 h-8 text-white/10 group-hover:text-blue-500/20 transition-colors" />

                            {/* Stars */}
                            <div className="flex gap-1 mb-6">
                                {[...Array(story.rating)].map((_, i) => (
                                    <Star key={i} className="w-4 h-4 text-yellow-500 fill-current" />
                                ))}
                            </div>

                            <p className="text-gray-300 mb-8 leading-relaxed italic relative z-10">
                                "{story.quote}"
                            </p>

                            <div className="flex items-center gap-4">
                                <div className={`w-12 h-12 rounded-full ${story.imageColor} flex items-center justify-center text-white font-bold text-xl shadow-lg`}>
                                    {story.initial}
                                </div>
                                <div>
                                    <div className="text-white font-bold">{story.name}</div>
                                    <div className="text-sm text-blue-400">{story.role}</div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
