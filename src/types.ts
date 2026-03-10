import React from "react";

export interface Feature {
    title: string;
    description: string;
    iconName: string;
    gradient: string;
    image: string;
}

export interface SecondaryFeature {
    title: string;
    iconName: string;
    color: string;
}

export interface NewsItem {
    id: number | string;
    category: string;
    title: string;
    description?: string;
    readTime?: string;
    iconName: string; // Simplified for string-based mapping
    color?: string;   // For specific card styling
    image?: string;   // Optional image for grid cards
}
