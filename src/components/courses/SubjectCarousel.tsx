"use client";

import { useState, useEffect, useCallback } from "react";
import Image from "next/image";

interface Props {
    images: string[];
    alt: string;
}

const SLIDE_INTERVAL_MS = 5000;

export default function SubjectCarousel({ images, alt }: Props) {
    const [currentSlide, setCurrentSlide] = useState(0);

    const nextSlide = useCallback(() => {
        setCurrentSlide((prev) => (prev + 1) % images.length);
    }, [images.length]);

    useEffect(() => {
        if (images.length <= 1) return;
        const timer = setInterval(nextSlide, SLIDE_INTERVAL_MS);
        return () => clearInterval(timer);
    }, [nextSlide, images.length]);

    return (
        <div className="relative w-full h-56 sm:h-64 md:h-72 rounded-2xl overflow-hidden bg-slate-800/50 border border-white/5">
            {images.map((src, index) => (
                <div
                    key={src}
                    className="absolute inset-0 transition-opacity duration-1000 ease-in-out"
                    style={{ opacity: index === currentSlide ? 1 : 0 }}
                >
                    <Image
                        src={src}
                        alt={`${alt} - image ${index + 1}`}
                        fill
                        className="object-cover"
                        sizes="(max-width: 768px) 100vw, 50vw"
                        priority={index === 0}
                    />
                </div>
            ))}

            {/* Subtle overlay */}
            <div className="absolute inset-0 bg-linear-to-t from-slate-900/40 to-transparent pointer-events-none" />

            {/* Slide indicators */}
            {images.length > 1 && (
                <div className="absolute bottom-3 right-3 z-10 flex items-center gap-1.5">
                    {images.map((_, index) => (
                        <button
                            key={index}
                            onClick={() => setCurrentSlide(index)}
                            aria-label={`Go to image ${index + 1}`}
                            className={`h-1.5 rounded-full transition-all duration-500 ${index === currentSlide
                                    ? "w-6 bg-white"
                                    : "w-1.5 bg-white/40 hover:bg-white/60"
                                }`}
                        />
                    ))}
                </div>
            )}
        </div>
    );
}
