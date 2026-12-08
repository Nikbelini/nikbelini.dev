export interface Publication {
    title: string;
    authors: string;
    venue: string;
    year: number;
    doi?: string;
    status: "published" | "research";
    description: string;
}

export const publications: Publication[] = [
    {
        title:
            "Software System for Monitoring and Forecasting Passenger Traffic Based on Video Detection of City Streets",
        authors: "N. N. Belianin, V. S. Moshkin",
        venue: "SmartIndustryCon 2026",
        year: 2026,
        doi: "10.1109/SmartIndustryCon68821.2026.11493130",
        status: "published",
        description:
        "A software system for video-based passenger flow monitoring and forecasting.",
    },
];