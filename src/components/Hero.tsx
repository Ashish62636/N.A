"use client";

import { useState, useEffect, useCallback } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import Navbar from "./Navbar";

// ============================================================================
// STATIC DATA
// ============================================================================

const SLIDESHOW_IMAGES = [
    {
        src: "https://images.unsplash.com/photo-1581092160562-40aa08e78837?auto=format&fit=crop&q=80&w=1200",
        alt: "Student building a robot in a STEM lab",
    },
    {
        src: "https://images.unsplash.com/photo-1517048676732-d65bc937f952?auto=format&fit=crop&q=80&w=1200",
        alt: "Young innovators presenting their tech project",
    },
    {
        src: "https://images.unsplash.com/photo-1504639725590-34d0984388bd?auto=format&fit=crop&q=80&w=1200",
        alt: "Coding on a laptop with colorful syntax highlighting",
    },
    {
        src: "https://images.unsplash.com/photo-1485827404703-89b55fcc595e?auto=format&fit=crop&q=80&w=1200",
        alt: "Advanced robotics equipment in action",
    },
    {
        src: "https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&q=80&w=1200",
        alt: "Creative brainstorming session with technology",
    },
] as const;

const SLIDE_INTERVAL_MS = 5000;

// ============================================================================
// SLIDESHOW SUB-COMPONENT (shared between mobile & desktop)
// ============================================================================

interface SlideshowProps {
    currentSlide: number;
    onSlideChange: (index: number) => void;
}

function SlideshowImages({ currentSlide, onSlideChange }: SlideshowProps) {
    return (
        <>
            {SLIDESHOW_IMAGES.map((image, index) => (
                <div
                    key={image.src}
                    className="absolute inset-0 transition-opacity duration-1000 ease-in-out"
                    style={{ opacity: index === currentSlide ? 1 : 0 }}
                >
                    <Image
                        src={image.src}
                        alt={image.alt}
                        fill
                        className="object-cover"
                        sizes="(max-width: 1024px) 100vw, 60vw"
                        priority={index === 0}
                    />
                </div>
            ))}

            {/* Slide indicators */}
            <div className="absolute bottom-4 right-4 lg:bottom-8 lg:right-8 z-20 flex items-center gap-2">
                {SLIDESHOW_IMAGES.map((_, index) => (
                    <button
                        key={index}
                        onClick={() => onSlideChange(index)}
                        aria-label={`Go to slide ${index + 1}`}
                        className={`h-1.5 rounded-full transition-all duration-500 ${index === currentSlide
                            ? "w-8 bg-white"
                            : "w-2 bg-white/40 hover:bg-white/60"
                            }`}
                    />
                ))}
            </div>
        </>
    );
}

// ============================================================================
// MAIN COMPONENT
// ============================================================================

export default function Hero() {
    const [currentSlide, setCurrentSlide] = useState(0);

    const nextSlide = useCallback(() => {
        setCurrentSlide((prev) => (prev + 1) % SLIDESHOW_IMAGES.length);
    }, []);

    useEffect(() => {
        const timer = setInterval(nextSlide, SLIDE_INTERVAL_MS);
        return () => clearInterval(timer);
    }, [nextSlide]);

    return (
        <div className="w-full bg-[#0B0E14] text-white font-sans">
            <Navbar />

            {/* ── Mobile Layout: Stacked vertical flow ── */}
            <div className="lg:hidden flex flex-col">
                {/* Hero Content */}
                <div className="px-5 pt-28 pb-10 flex flex-col items-start gap-6">
                    {/* Badge */}
                    <div className="inline-flex items-center gap-2 rounded-full border border-slate-800 bg-slate-900/50 px-3 py-1.5">
                        <span className="relative flex h-2 w-2">
                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#00A3FF] opacity-75" />
                            <span className="relative inline-flex rounded-full h-2 w-2 bg-[#00A3FF]" />
                        </span>
                        <span className="text-xs font-medium text-slate-300 tracking-wide">
                            NEXT GEN EDUCATION PLATFORM
                        </span>
                    </div>

                    {/* Heading */}
                    <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight leading-tight max-w-sm">
                        <span className="block text-white">Unlock Tomorrow</span>
                        <span className="block mt-1 bg-linear-to-r from-[#00A3FF] via-[#6366F1] to-[#9D4EDD] bg-clip-text text-transparent">
                            with Future Technologies
                        </span>
                    </h1>

                    {/* Description */}
                    <p className="text-base text-slate-400 leading-relaxed max-w-sm">
                        We help students think creatively, solve real-world problems, and prepare
                        for future opportunities in STEM through immersive learning.
                    </p>

                    {/* CTA */}
                    <div className="mt-2">
                        <Link href="/contact">
                            <button className="flex items-center gap-2 bg-[#6366F1] hover:bg-[#008EDD] text-white font-semibold px-6 py-3.5 rounded-full transition-all active:scale-95 w-full sm:w-auto justify-center">
                                <span>Learn More</span>
                                <ArrowRight className="h-4 w-4" />
                            </button>
                        </Link>
                    </div>
                </div>

                {/* Mobile Image Slideshow — full width, no clip-path */}
                <div className="relative w-full h-72 sm:h-80 overflow-hidden rounded-t-2xl">
                    <SlideshowImages currentSlide={currentSlide} onSlideChange={setCurrentSlide} />
                    {/* Top gradient overlay for blending with content above */}
                    <div className="absolute inset-x-0 top-0 h-16 bg-linear-to-b from-[#0B0E14] to-transparent z-10 pointer-events-none" />
                </div>
            </div>

            {/* ── Desktop Layout: Split-screen with diagonal clip-path ── */}
            <div className="hidden lg:block relative overflow-hidden min-h-screen">
                <main className="container mx-auto px-8 xl:px-12 pt-36 pb-20 relative z-10">
                    <div className="flex items-center min-h-[calc(100vh-10rem)]">
                        {/* Left Column: Hero Content */}
                        <div className="w-5/12 flex flex-col items-start gap-8">
                            {/* Badge */}
                            <div className="inline-flex items-center gap-2 rounded-full border border-slate-800 bg-slate-900/50 px-3 py-1.5">
                                <span className="relative flex h-2 w-2">
                                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#00A3FF] opacity-75" />
                                    <span className="relative inline-flex rounded-full h-2 w-2 bg-[#00A3FF]" />
                                </span>
                                <span className="text-xs font-medium text-slate-300 tracking-wide">
                                    NEXT GEN EDUCATION PLATFORM
                                </span>
                            </div>

                            {/* Heading */}
                            <h1 className="text-6xl xl:text-7xl font-extrabold tracking-tight leading-none">
                                <span className="block text-white">Unlock Tomorrow</span>
                                <span className="block mt-1 bg-linear-to-r from-[#00A3FF] via-[#6366F1] to-[#9D4EDD] bg-clip-text text-transparent">
                                    with Future Technologies
                                </span>
                            </h1>

                            {/* Description */}
                            <p className="max-w-xl text-lg text-slate-400 leading-relaxed">
                                We help students think creatively, solve real-world problems, and prepare
                                for future opportunities in STEM through immersive learning.
                            </p>

                            {/* CTA */}
                            <div className="mt-4">
                                <Link href="/contact">
                                    <button className="flex items-center gap-2 bg-[#6366F1] hover:bg-[#008EDD] text-white font-semibold px-6 py-3.5 rounded-full transition-all hover:scale-105 active:scale-95">
                                        <span>Learn More</span>
                                        <ArrowRight className="h-4 w-4" />
                                    </button>
                                </Link>
                            </div>
                        </div>
                    </div>
                </main>

                {/* Right Side: Diagonal Clip-Path Image Slideshow */}
                <div
                    className="absolute inset-y-0 right-0 w-3/5"
                    style={{ clipPath: "polygon(25% 0, 100% 0, 100% 100%, 0% 100%)" }}
                >
                    <SlideshowImages currentSlide={currentSlide} onSlideChange={setCurrentSlide} />

                    {/* Overlay gradient for text readability at the diagonal edge */}
                    <div className="absolute inset-0 bg-linear-to-r from-[#0B0E14] via-[#0B0E14]/60 to-transparent z-10 pointer-events-none" />

                    {/* Bottom overlay for seamless blending */}
                    <div className="absolute inset-x-0 bottom-0 h-32 bg-linear-to-t from-[#0B0E14] to-transparent z-10 pointer-events-none" />
                </div>
            </div>
        </div>
    );
}
