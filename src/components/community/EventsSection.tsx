"use client";

import React from "react";
import { Calendar, MapPin, ExternalLink } from "lucide-react";
import Image from "next/image";

const EVENTS = [
    {
        id: 1,
        title: "AI & Ethics Hackathon 2024",
        date: "Mar 15, 2024",
        time: "10:00 AM EST",
        type: "Virtual",
        image: "from-indigo-600 to-purple-600",
        attendees: 1240
    },
    {
        id: 2,
        title: "Robotics Workshop: Arm Control",
        date: "Mar 22, 2024",
        time: "2:00 PM EST",
        type: "Live Workshop",
        image: "from-cyan-600 to-blue-600",
        attendees: 500
    },
    {
        id: 3,
        title: "Future of Quantum Computing",
        date: "Apr 05, 2024",
        time: "11:00 AM EST",
        type: "Webinar",
        image: "from-emerald-600 to-teal-600",
        attendees: 850
    }
];

export default function EventsSection() {
    return (
        <section className="py-12 bg-[#0B0E14] border-t border-white/5">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between mb-8">
                    <div>
                        <h2 className="text-2xl font-bold text-white">Upcoming Events</h2>
                        <p className="text-gray-400">Mark your calendar for community gatherings.</p>
                    </div>
                    <button className="text-white hover:text-indigo-400 text-sm font-medium transition-colors">
                        See Calendar
                    </button>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                    {EVENTS.map((event) => (
                        <div key={event.id} className="group bg-[#151921] rounded-2xl border border-white/5 overflow-hidden hover:border-white/10 transition-all">
                            {/* Visual Header */}
                            <div className={`h-32 bg-gradient-to-r ${event.image} relative p-6 flex flex-col justify-between`}>
                                <div className="absolute top-4 right-4 bg-black/30 backdrop-blur-md text-white text-xs font-bold px-2.5 py-1 rounded-md">
                                    {event.type}
                                </div>
                            </div>

                            <div className="p-6">
                                <div className="flex items-center gap-2 text-indigo-400 text-sm font-medium mb-2">
                                    <Calendar className="w-4 h-4" />
                                    {event.date} • {event.time}
                                </div>
                                <h3 className="text-xl font-bold text-white mb-3 group-hover:text-indigo-400 transition-colors">
                                    {event.title}
                                </h3>
                                <div className="flex items-center justify-between text-gray-400 text-sm mt-4 pt-4 border-t border-white/5">
                                    <span>{event.attendees} attending</span>
                                    <button className="flex items-center gap-1 hover:text-white transition-colors">
                                        Register <ExternalLink className="w-3 h-3" />
                                    </button>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section >
    );
}
