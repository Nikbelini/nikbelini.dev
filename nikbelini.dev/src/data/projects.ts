
import type { Project } from "../types";

export const projects: Project[] = [
    {
        id: "passenger-flow",
        name: "AI Flow Detecting",
        description:
            "An intelligent passenger flow monitoring and forecasting system based on computer vision, deep learning and spatiotemporal analysis. Includes video-based object detection, passenger flow prediction and route optimization.",

        tags: [ "Python", "Java", "React", "YOLO", "PyTorch", "PostgreSQL"],

        category: "AI/ML",
        url: "https://github.com/Nikbelini/AI-Flow-Detecting",
        featured: true,
        status: "Completed"
    },

    {
        id: "graphrag",
        name: "Service Assistant — GraphRAG",
        description:
            "A knowledge-based AI assistant combining graph-based retrieval, vector search and tool-using agents to provide contextual answers over enterprise technical documentation.",

        tags: [ "Python", "GraphRAG", "LLM", "Qwen", "BGE-M3", "Vector Search" ],

        category: "AI/ML",
        url: "https://github.com/Nikbelini/Service-Assistant-llm-GraphRAG",
        featured: true,
        status: "Completed"
    }
];
