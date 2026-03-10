import React from "react";

export function AdvanceMathsIcon(props: React.SVGProps<SVGSVGElement>) {
    return (
        <svg
            viewBox="0 0 512 512"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            {...props}
        >
            {/* Background elements (Bars) */}
            <rect x="75" y="118" width="85" height="168" fill="#C6EB51" />
            <rect x="75" y="286" width="85" height="150" fill="#FFE272" />
            <rect x="160" y="235" width="90" height="51" fill="#00D07A" />
            <rect x="160" y="286" width="90" height="150" fill="#FFB851" />
            <rect x="250" y="296" width="90" height="140" fill="#FF8A51" />

            {/* Y Axis */}
            <path d="M45 500V60H85V500H45Z" fill="#879AFF" />
            <path d="M65 5L15 75H115L65 5Z" fill="#879AFF" />

            {/* X Axis */}
            <path d="M12 436H452V476H12V436Z" fill="#879AFF" />
            <path d="M507 456L437 406V506L507 456Z" fill="#879AFF" />

            {/* Overlays / Decorations */}
            <path d="M137 72C137 72 165 300 388 314V270C388 270 190 260 190 72H137Z" fill="#CFE8FF" />

            <path d="M40 20 L100 80 L160 20 L200 60 L130 130 L130 200 L70 200 L70 130 L0 60 Z" fill="#FF8C52" transform="translate(210, 10) scale(0.5)" />

            <path d="M420 220L445 245L420 270L440 290L465 265L490 290L510 270L485 245L510 220L490 200L465 225L440 200L420 220Z" fill="#00D07A" />
        </svg>
    );
}
