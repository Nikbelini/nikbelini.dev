
export interface Profile {
    name: string;
    role: string;
    description: string;
    university: string;
    github: string;
    website: string;
    email: string;
    interests: string[];

    technologies: {
        languages: string[];
        ai: string[];
        backend: string[];
        frontend: string[];
        infrastructure: string[];
    };
}

export interface Project {
    id: string;
    name: string;
    description: string;
    tags?: string[];
    category: "AI/ML" | "Backend" | "Full Stack" | "Research";
    url?: string;
    website?: string;
    featured: boolean;
    status: "Completed" | "In Progress" | "Research";
}

export interface Publication {
    id: string;
    title: string;
    authors: string[];
    venue: string;
    year: number;
    status: "Published" | "Under Review" | "In Progress";
    doi?: string;
    description: string;
    topics: string[];
}
