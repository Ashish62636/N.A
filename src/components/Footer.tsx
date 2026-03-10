"use client";

import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { Instagram, Facebook, Linkedin, Mail, type LucideIcon } from "lucide-react";

interface SocialIconData {
    icon: LucideIcon;
    href: string;
    label: string;
}

const SOCIAL_ICONS: SocialIconData[] = [
    {
        icon: Instagram,
        href: "https://www.instagram.com/neos_astra?igsh=cnpoOGRqZ3VxYWh0",
        label: "Instagram",
    },
    {
        icon: Facebook,
        href: "https://www.facebook.com/profile.php?id=61585519079198",
        label: "Facebook",
    },
    {
        icon: Linkedin,
        href: "https://www.linkedin.com/company/neos-astra/",
        label: "LinkedIn",
    },
    {
        icon: Mail,
        href: "mailto:neos.astra.india@gmail.com",
        label: "Email",
    },
];

const PROGRAMS = [
    { name: "Artificial Intelligence", href: "/courses?path=ai-engineer#course-list" },
    { name: "Robotics & IoT", href: "/courses?path=robotics-engineer#course-list" },
    { name: "Advanced Science", href: "/courses?path=advanced-science#course-list" },
    { name: "Applied Mathematics", href: "/courses?path=applied-mathematics#course-list" },
] as const;

const FOOTER_LINKS = [
    { name: "About Us", href: "#" },
    { name: "FAQ", href: "#" },
    { name: "Privacy Policy", href: "#" },
] as const;

const CURRENT_YEAR = new Date().getFullYear();

interface SocialLinksProps {
    className?: string;
    linkClassName: string;
    iconClassName?: string;
}

function SocialLinks({ className, linkClassName, iconClassName = "w-5 h-5" }: SocialLinksProps) {
    return (
        <div className={className}>
            {SOCIAL_ICONS.map(({ icon: Icon, href, label }) => (
                <Link
                    key={label}
                    href={href}
                    aria-label={`Follow us on ${label}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={linkClassName}
                >
                    <Icon className={iconClassName} />
                </Link>
            ))}
        </div>
    );
}

const Footer: React.FC = () => {
    const [isExpandedVisible, setIsExpandedVisible] = useState(false);
    const expandedFooterRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const currentRef = expandedFooterRef.current;
        if (!currentRef) return;

        const observer = new IntersectionObserver(
            ([entry]) => {
                setIsExpandedVisible(entry.isIntersecting);
            },
            {
                root: null,
                threshold: 0.1,
            }
        );

        observer.observe(currentRef);

        return () => {
            observer.unobserve(currentRef);
        };
    }, []);

    return (
        <>
            {/* Expanded Footer (Static at bottom of page) */}
            <footer ref={expandedFooterRef} className="w-full bg-slate-950 border-t border-white/10 pt-16 pb-8 relative z-10">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
                        <div className="col-span-1 md:col-span-1">
                            <h3 className="text-2xl font-bold text-white mb-4">NEOS ASTRA</h3>
                            <p className="text-gray-400 max-w-sm mb-6">
                                Empowering the next generation of innovators through advanced technology education, creativity, and applied sciences.
                            </p>
                            <SocialLinks
                                className="flex gap-4"
                                linkClassName="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-gray-400 hover:bg-cyan-500 hover:text-white transition-all duration-300 hover:scale-110"
                            />
                        </div>

                        <div className="md:text-center">
                            <h4 className="text-white font-bold mb-6">Programs</h4>
                            <ul className="space-y-3 text-gray-400">
                                {PROGRAMS.map((program) => (
                                    <li key={program.name} className="hover:text-cyan-400 cursor-pointer transition-colors">
                                        <Link href={program.href}>{program.name}</Link>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        <div className="md:text-right">
                            <h4 className="text-white font-bold mb-6">Links</h4>
                            <ul className="space-y-3 text-gray-400">
                                {FOOTER_LINKS.map((link) => (
                                    <li key={link.name}>
                                        <Link href={link.href} className="hover:text-cyan-400 transition-colors">
                                            {link.name}
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>

                    <div className="w-full border-t border-white/5 pt-8 text-center text-gray-600 text-sm">
                        © {CURRENT_YEAR} Neos Astra Academy. All rights reserved.
                    </div>
                </div>
            </footer>

            {/* Collapsed Footer (Fixed at bottom, hides when Expanded is visible) */}
            <div
                className={`fixed bottom-0 left-0 w-full z-40 bg-[#0B1121]/95 backdrop-blur-xl border-t border-white/10 shadow-lg shadow-black/50 transition-transform duration-500 ease-in-out ${isExpandedVisible ? 'translate-y-full' : 'translate-y-0'
                    }`}
            >
                <div className="max-w-7xl mx-auto px-4 py-4 sm:px-6 lg:px-8">
                    <div className="flex flex-col lg:flex-row items-center justify-between gap-4">

                        <div className="flex items-center gap-8 w-full lg:w-auto justify-between lg:justify-start">
                            <span className="text-xl font-bold tracking-tight text-white hover:text-cyan-400 transition-colors duration-300 cursor-pointer">
                                NEOS ASTRA
                            </span>
                            <SocialLinks
                                className="flex gap-5 text-gray-400"
                                linkClassName="transform hover:text-cyan-400 hover:scale-125 transition-all duration-300 ease-out"
                            />
                        </div>

                        <div className="hidden md:flex gap-6 text-sm font-medium text-gray-400">
                            {FOOTER_LINKS.map((link) => (
                                <Link key={link.name} href={link.href} className="hover:text-cyan-400 transition-all duration-300 hover:-translate-y-0.5">
                                    {link.name}
                                </Link>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
};

export default Footer;
