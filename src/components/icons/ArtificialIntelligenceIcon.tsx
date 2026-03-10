import React from "react";

export function ArtificialIntelligenceIcon(props: React.SVGProps<SVGSVGElement>) {
    return (
        <svg
            viewBox="0 0 512 512"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            {...props}
        >
            <circle cx="256" cy="256" r="256" fill="#17224D" />

            <path
                fill="#D4F1F4"
                d="M207,512c0,0-58-18-58-107s0-136,0-136s-18-58,35-125s115-77,169-35s62,80,62,116s9,17,45,44s31,39,31,53 s-27,27-27,44s-9,27-9,44s18,27,9,53s-53,53-71,62S207,512,207,512z"
            />

            <g stroke="#0F7ADD" strokeWidth="18" strokeLinecap="round">
                <path d="M220,130 L190,80" />
                <path d="M256,130 L256,60" />
                <path d="M292,130 L322,80" />
                <path d="M170,180 L100,140" />
                <path d="M170,220 L90,220" />
                <path d="M170,260 L90,300" />
                <path d="M220,310 L190,360" />
                <path d="M256,310 L256,380" />
                <path d="M292,310 L330,360" />
                <path d="M342,180 L380,140" />
                <path d="M342,220 L390,220" />
                <path d="M342,260 L390,300" />
            </g>

            <g>
                <circle cx="190" cy="80" r="22" fill="#FCEE67" />
                <circle cx="256" cy="60" r="22" fill="#43E3D6" />
                <circle cx="322" cy="80" r="22" fill="#A86ADD" />
                <circle cx="100" cy="140" r="22" fill="#A86ADD" />
                <circle cx="90" cy="220" r="22" fill="#43E3D6" />
                <circle cx="90" cy="300" r="22" fill="#FCEE67" />
                <circle cx="190" cy="360" r="22" fill="#A86ADD" />
                <circle cx="256" cy="380" r="22" fill="#43E3D6" />
                <circle cx="330" cy="360" r="22" fill="#FCEE67" />
                <circle cx="380" cy="140" r="22" fill="#FCEE67" />
                <circle cx="390" cy="220" r="22" fill="#43E3D6" />
                <circle cx="390" cy="300" r="22" fill="#A86ADD" />
            </g>

            <rect x="176" y="140" width="160" height="160" rx="30" fill="#9D65FA" />

            <path
                fill="#B380FF"
                d="M306,140H206c-16.5,0-30,13.5-30,30v100c0,16.5,13.5,30,30,30h100c16.5,0,30-13.5,30-30V170 C336,153.5,322.5,140,306,140z"
                opacity="0.3"
            />

            <g fill="#3AE0E7">
                <path d="M225,260 L245,200 h22 L287,260 h-16 l-5-16 h-28 l-5,16 H225 z M249,232 h15 l-7-23 h-1 L249,232 z" />
                <path d="M295,200 h16 v60 h-16 V200 z" />
            </g>
        </svg>
    );
}