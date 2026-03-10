"use client";

import React, { useState, useCallback } from "react";
import Link from "next/link";
import Image from "next/image";
import { Menu, X } from "lucide-react";

// Static data extracted outside component to prevent re-creation on each render
const NAV_LINKS = [
    { name: "Home", href: "/" },
    { name: "News", href: "/news" },
    { name: "Courses", href: "/courses" },
    { name: "Faculty", href: "/faculty" },
    { name: "Projects", href: "/projects" },
    { name: "Community", href: "/community" },
] as const;

export default function Navbar() {
    const [isOpen, setIsOpen] = useState(false);

    // Memoized toggle handler
    const toggleMenu = useCallback(() => {
        setIsOpen((prev) => !prev);
    }, []);

    const closeMenu = useCallback(() => {
        setIsOpen(false);
    }, []);

    return (
        <nav className="fixed top-0 w-full z-50 transition-all duration-300 bg-slate-950/80 backdrop-blur-md border-b border-white/10">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-20">

                    {/* Logo Section */}
                    <Link href="/" className="flex items-center gap-2 cursor-pointer group">
                        <Image
                            src="/logo.svg"
                            alt="Neos Astra Logo"
                            width={100}
                            height={50}
                            // style={{ width: "auto", height: "auto" }}
                            className="rounded-full shadow-lg shadow-cyan-500/20 group-hover:shadow-cyan-500/40 transition-shadow"
                        />
                        <span className="text-2xl font-bold tracking-tight text-white">
                            NEOS <span className="text-cyan-400">ASTRA</span>
                        </span>
                    </Link>

                    {/* Desktop Navigation */}
                    <div className="hidden md:block">
                        <div className="ml-10 flex items-baseline space-x-5">
                            {NAV_LINKS.map((item) => (
                                <Link
                                    key={item.name}
                                    href={item.href}
                                    className="text-gray-300 hover:text-cyan-400 px-2 py-2 rounded-md text-sm font-medium transition-colors"
                                >
                                    {item.name}
                                </Link>
                            ))}
                        </div>
                    </div>

                    {/* CTA Button (Desktop) - Subtler glow to match Figma */}
                    <div className="hidden md:block">
                        <a href="/courses" className="bg-linear-to-r from-blue-600 to-cyan-500 hover:from-blue-500 hover:to-cyan-400 text-white px-6 py-2.5 rounded-full font-semibold shadow-md shadow-cyan-500/20 hover:shadow-lg hover:shadow-cyan-500/30 transition-all transform hover:scale-105 active:scale-95">
                            Start Learning
                        </a>
                    </div>

                    {/* Mobile Menu Toggle */}
                    <div className="-mr-2 flex md:hidden">
                        <button
                            onClick={toggleMenu}
                            className="bg-gray-800 inline-flex items-center justify-center p-2 rounded-md text-gray-400 hover:text-white hover:bg-gray-700 focus:outline-none"
                            aria-label="Toggle menu"
                            aria-expanded={isOpen}
                        >
                            {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile Menu Overlay */}
            {isOpen && (
                <div className="md:hidden bg-slate-900 border-b border-white/10 animate-in slide-in-from-top-5 duration-200">
                    <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
                        {NAV_LINKS.map((item) => (
                            <Link
                                key={item.name}
                                href={item.href}
                                className="text-gray-300 hover:text-white block px-3 py-2 rounded-md text-base font-medium"
                                onClick={closeMenu}
                            >
                                {item.name}
                            </Link>
                        ))}
                        <a href="/courses" className="w-full mt-4 block text-center bg-linear-to-r from-blue-600 to-cyan-500 text-white px-4 py-2 rounded-lg font-medium shadow-[0_0_15px_rgba(6,182,212,0.3)]">
                            Start Learning
                        </a>
                    </div>
                </div>
            )}
        </nav>
    );
}
