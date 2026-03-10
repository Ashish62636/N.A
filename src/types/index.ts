export type CourseCategory = "All" | "AI & ML" | "Robotics" | "Programming" | "IoT" | "Quantum";
export type CourseLevel = "Beginner" | "Intermediate" | "Advanced";

export interface Course {
    id: string;
    title: string;
    category: CourseCategory;
    rating: number;
    reviews: number;
    students: string;
    duration: string;
    modules: number;
    instructor: string;
    price: number;
    originalPrice?: number;
    level: CourseLevel;
    imageColor: string;
    badge?: string;
}

export type FacultyDepartment = "All" | "AI & ML" | "Data Science" | "Cyber Security" | "Cloud Computing" | "Robotics";

export interface FacultyMember {
    id: string;
    name: string;
    role: string;
    department: FacultyDepartment;
    rating: number;
    students: number;
    skills: string[];
    imageColor: string;
    featured?: boolean;
    university: string;
}

export interface NewsArticle {
    id: string;
    category: string;
    categoryColor: string;
    title: string;
    excerpt: string;
    image: string;
    author: string;
    date: string;
    views: string;
    comments: number;
    readTime: string;
    sourceUrl?: string;
}

export interface TrendingItem {
    id: number;
    title: string;
    views: string;
    sourceUrl?: string;
}
