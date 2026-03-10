// src/lib/course-details.ts
// Static data for individual course detail pages


export interface CourseDetail {
    slug: string;
    title: string;
    grades: string;
    tagline: string;
    description: string;
    accentColor: string;
    gradientFrom: string;
    gradientTo: string;
    iconName: string;
    image: string;
    /** Full Tailwind classes for color-accented UI elements */
    classes: {
        badgeBg: string;
        badgeBorder: string;
        iconBg: string;
        skillBorder: string;
        skillBg: string;
        skillBgHover: string;
    };
    objectives: { title: string; description: string }[];
    skills: string[];
}


export const COURSE_DETAILS: Record<string, CourseDetail> = {
    "artificial-intelligence": {
        slug: "artificial-intelligence",
        title: "Artificial Intelligence",
        grades: "Grades 6-8",
        tagline: "Unlock the power of intelligent machines",
        description:
            "Dive into the fascinating world of Artificial Intelligence. Students explore neural networks, machine learning fundamentals, and AI concepts through engaging block-based coding. From training simple models to understanding how AI impacts our daily lives, this course builds a strong foundation for future innovators.",
        classes: {
            badgeBg: "bg-purple-500/10",
            badgeBorder: "border-purple-500/20",
            iconBg: "bg-purple-500/10",
            skillBorder: "border-purple-500/20",
            skillBg: "bg-purple-500/5",
            skillBgHover: "hover:bg-purple-500/10",
        },
        accentColor: "text-purple-400",
        gradientFrom: "from-purple-500",
        gradientTo: "to-violet-600",
        iconName: "ArtificialIntelligence",
        image: "/images/courses/ai.png", // TODO: Replace with real asset
        objectives: [
            {
                title: "Understand AI Fundamentals",
                description:
                    "Learn what artificial intelligence is, how it works, and how it differs from traditional programming.",
            },
            {
                title: "Build Simple Neural Networks",
                description:
                    "Create and train basic neural networks using visual block-based coding environments.",
            },
            {
                title: "Explore Machine Learning",
                description:
                    "Discover how machines learn from data, recognize patterns, and make predictions.",
            },
            {
                title: "Train Image Classifiers",
                description:
                    "Build hands-on image classification models that can identify objects, animals, and more.",
            },
            {
                title: "Understand AI Ethics",
                description:
                    "Explore the ethical implications of AI, including bias, privacy, and responsible usage.",
            },
        ],
        skills: [
            "Block-Based Coding",
            "Neural Networks",
            "Machine Learning",
            "Image Classification",
            "Data Patterns",
            "AI Ethics",
            "Problem Solving",
            "Computational Thinking",
        ],
    },

    "advanced-sciences": {
        slug: "advanced-sciences",
        title: "Advanced Sciences",
        grades: "Grades 8-12",
        tagline: "From quantum physics to molecular biology",
        description:
            "Explore the frontiers of science through hands-on experiments and computational models. This course bridges the gap between theoretical science and practical application, covering physics simulations, chemical reactions, biological systems, and environmental science with a STEM-focused approach.",
        classes: {
            badgeBg: "bg-blue-500/10",
            badgeBorder: "border-blue-500/20",
            iconBg: "bg-blue-500/10",
            skillBorder: "border-blue-500/20",
            skillBg: "bg-blue-500/5",
            skillBgHover: "hover:bg-blue-500/10",
        },
        accentColor: "text-blue-400",
        gradientFrom: "from-blue-500",
        gradientTo: "to-cyan-600",
        iconName: "AdvancedScience",
        image: "/images/courses/science.jpeg", // TODO: Replace with real asset
        objectives: [
            {
                title: "Master Physics Simulations",
                description:
                    "Use computational tools to simulate mechanics, optics, and electromagnetic phenomena.",
            },
            {
                title: "Conduct Virtual Experiments",
                description:
                    "Perform complex chemistry and biology experiments in a safe, virtual lab environment.",
            },
            {
                title: "Analyze Scientific Data",
                description:
                    "Learn to collect, visualize, and interpret experimental data using modern tools.",
            },
            {
                title: "Explore Environmental Science",
                description:
                    "Study ecosystems, climate models, and sustainability through data-driven approaches.",
            },
            {
                title: "Build Scientific Models",
                description:
                    "Create computational models to predict outcomes and test scientific hypotheses.",
            },
        ],
        skills: [
            "Physics Simulations",
            "Data Analysis",
            "Scientific Method",
            "Virtual Labs",
            "Environmental Science",
            "Computational Modeling",
            "Critical Thinking",
            "Research Skills",
        ],
    },

    "robotics-and-iot": {
        slug: "robotics-and-iot",
        title: "Robotics & IoT",
        grades: "Grades 5-7",
        tagline: "Build, code, and connect the physical world",
        description:
            "Get hands-on with robotics and the Internet of Things. Students learn to build electronic circuits, program Arduino microcontrollers, and create smart devices that interact with the real world. From blinking LEDs to autonomous robots, this course turns ideas into tangible creations.",
        classes: {
            badgeBg: "bg-green-500/10",
            badgeBorder: "border-green-500/20",
            iconBg: "bg-green-500/10",
            skillBorder: "border-green-500/20",
            skillBg: "bg-green-500/5",
            skillBgHover: "hover:bg-green-500/10",
        },
        accentColor: "text-green-400",
        gradientFrom: "from-green-500",
        gradientTo: "to-emerald-600",
        iconName: "RoboticsAndIoT",
        image: "/images/courses/robotics.png", // TODO: Replace with real asset
        objectives: [
            {
                title: "Build Electronic Circuits",
                description:
                    "Learn the basics of electronics — resistors, LEDs, sensors, and breadboard prototyping.",
            },
            {
                title: "Program Arduino",
                description:
                    "Write code to control motors, sensors, and actuators using the Arduino platform.",
            },
            {
                title: "Design Autonomous Robots",
                description:
                    "Build robots that can navigate, avoid obstacles, and respond to their environment.",
            },
            {
                title: "Create IoT Devices",
                description:
                    "Connect devices to the internet and build smart systems that collect and transmit data.",
            },
            {
                title: "Solve Real-World Problems",
                description:
                    "Apply robotics and IoT skills to design solutions for everyday challenges.",
            },
        ],
        skills: [
            "Circuit Design",
            "Arduino Programming",
            "Sensor Integration",
            "Motor Control",
            "IoT Protocols",
            "3D Thinking",
            "Hardware Prototyping",
            "Embedded Systems",
        ],
    },

    "applied-maths": {
        slug: "applied-maths",
        title: "Applied Mathematics",
        grades: "Grades 9-12",
        tagline: "Where numbers meet the real world",
        description:
            "Discover the beauty of mathematics through real-world applications. From physics simulations and cryptography to data visualization and algorithmic thinking, this course shows students how mathematical concepts power modern technology. Complex ideas become accessible through interactive, project-based learning.",
        classes: {
            badgeBg: "bg-orange-500/10",
            badgeBorder: "border-orange-500/20",
            iconBg: "bg-orange-500/10",
            skillBorder: "border-orange-500/20",
            skillBg: "bg-orange-500/5",
            skillBgHover: "hover:bg-orange-500/10",
        },
        accentColor: "text-orange-400",
        gradientFrom: "from-orange-500",
        gradientTo: "to-amber-600",
        iconName: "AdvanceMaths",
        image: "/images/courses/maths.png", // TODO: Replace with real asset
        objectives: [
            {
                title: "Apply Math in Physics",
                description:
                    "Use calculus and linear algebra to build physics simulations and understand motion, forces, and energy.",
            },
            {
                title: "Explore Cryptography",
                description:
                    "Learn how number theory and modular arithmetic power modern encryption and security.",
            },
            {
                title: "Visualize Data",
                description:
                    "Create compelling charts, graphs, and dashboards to communicate insights from data.",
            },
            {
                title: "Think Algorithmically",
                description:
                    "Develop problem-solving strategies using mathematical logic and algorithmic thinking.",
            },
            {
                title: "Model Real Systems",
                description:
                    "Build mathematical models for finance, population growth, and optimization problems.",
            },
        ],
        skills: [
            "Calculus Applications",
            "Cryptography",
            "Data Visualization",
            "Algorithmic Thinking",
            "Statistical Analysis",
            "Mathematical Modeling",
            "Linear Algebra",
            "Problem Solving",
        ],
    },
};

export function getCourseDetail(slug: string): CourseDetail | undefined {
    return COURSE_DETAILS[slug];
}

export function getAllCourseSlugs(): string[] {
    return Object.keys(COURSE_DETAILS);
}

// ============================================================================
// LEVEL-BASED DATA (Freshman / Sophomore / Junior / Senior)
// ============================================================================

export interface LevelSubject {
    title: string;
    images: string[];
    about: string;
    learningPath: string;
    skills: string;
    isExpanded: boolean;
}

export interface LevelDetail {
    slug: string;
    title: string;
    grades: string;
    description: string;
    accentColor: string;
    gradientFrom: string;
    gradientTo: string;
    subjects: LevelSubject[];
}

const SHARED_SUBJECTS: Omit<LevelSubject, "isExpanded">[] = [
    {
        title: "Artificial Intelligence",
        images: [
            "https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&q=80&w=800",
            "https://images.unsplash.com/photo-1620712943543-bcc4688e7485?auto=format&fit=crop&q=80&w=800",
            "https://images.unsplash.com/photo-1555255707-c07966088b7b?auto=format&fit=crop&q=80&w=800",
        ],
        about: "Neural networks and machine learning using block coding.",
        learningPath: "Basic AI concepts and logic-based programming.",
        skills: "Algorithmic thinking and pattern recognition.",
    },
    {
        title: "Advanced Sciences",
        images: [
            "https://images.unsplash.com/photo-1532094349884-543bc11b234d?auto=format&fit=crop&q=80&w=800",
            "https://images.unsplash.com/photo-1507413245164-6160d8298b31?auto=format&fit=crop&q=80&w=800",
            "https://images.unsplash.com/photo-1564325724739-bae0bd08762c?auto=format&fit=crop&q=80&w=800",
        ],
        about: "Advanced science concepts and experiments from physics to biology.",
        learningPath: "Deep dive into experimental physics and biological systems.",
        skills: "Scientific method and lab data analysis.",
    },
    {
        title: "Robotics & IoT",
        images: [
            "https://images.unsplash.com/photo-1581092160562-40aa08e78837?auto=format&fit=crop&q=80&w=800",
            "https://images.unsplash.com/photo-1485827404703-89b55fcc595e?auto=format&fit=crop&q=80&w=800",
            "https://images.unsplash.com/photo-1561557944-6e7860d1a7eb?auto=format&fit=crop&q=80&w=800",
        ],
        about: "Building electronic circuits and programming Arduino.",
        learningPath: "Hands-on hardware engineering and IoT connectivity.",
        skills: "Circuit design and C++ for hardware.",
    },
    {
        title: "Applied Mathematics",
        images: [
            "https://images.unsplash.com/photo-1635070041078-e363dbe005cb?auto=format&fit=crop&q=80&w=800",
            "https://images.unsplash.com/photo-1509228468518-180dd4864904?auto=format&fit=crop&q=80&w=800",
            "https://images.unsplash.com/photo-1596495578065-6e0763fa1178?auto=format&fit=crop&q=80&w=800",
        ],
        about: "Math in physics simulations and cryptography.",
        learningPath: "Practical applications of complex calculus and logic.",
        skills: "Computational modeling and encryption theory.",
    },
];

function buildSubjects(expandedIndex: number): LevelSubject[] {
    return SHARED_SUBJECTS.map((subject, index) => ({
        ...subject,
        isExpanded: index === expandedIndex,
    }));
}

export const LEVEL_DETAILS: Record<string, LevelDetail> = {
    Freshman: {
        slug: "Freshman",
        title: "Freshman",
        grades: "Grades 5–6",
        description: "Begin your STEM journey with foundational AI concepts and creative coding.",
        accentColor: "text-purple-400",
        gradientFrom: "from-purple-500",
        gradientTo: "to-violet-600",
        subjects: buildSubjects(0),
    },
    Sophomore: {
        slug: "Sophomore",
        title: "Sophomore",
        grades: "Grades 7–8",
        description: "Deepen your understanding with advanced science experiments and data analysis.",
        accentColor: "text-blue-400",
        gradientFrom: "from-blue-500",
        gradientTo: "to-cyan-600",
        subjects: buildSubjects(1),
    },
    Junior: {
        slug: "Junior",
        title: "Junior",
        grades: "Grades 9–10",
        description: "Get hands-on with robotics, IoT devices, and real-world engineering projects.",
        accentColor: "text-green-400",
        gradientFrom: "from-green-500",
        gradientTo: "to-emerald-600",
        subjects: buildSubjects(2),
    },
    Senior: {
        slug: "Senior",
        title: "Senior",
        grades: "Grades 11–12",
        description: "Master advanced mathematics and its applications in technology and cryptography.",
        accentColor: "text-orange-400",
        gradientFrom: "from-orange-500",
        gradientTo: "to-amber-600",
        subjects: buildSubjects(3),
    },
};

export function getLevelDetail(slug: string): LevelDetail | undefined {
    return LEVEL_DETAILS[slug];
}

export function getAllLevelSlugs(): string[] {
    return Object.keys(LEVEL_DETAILS);
}
