import { Code, Video, Camera, Layout, Terminal } from "lucide-react";

export const NAV_LINKS = [
    { name: "About", href: "#about" },
    { name: "Services", href: "#services" },
    { name: "Work", href: "#work" },
    { name: "Contact", href: "#contact" },
];

export const SERVICES = [
    {
        title: "Video Editing",
        description: "Crafting compelling visual stories with high-end post-production techniques, color grading, and sound design.",
        icon: Video,
    },
    {
        title: "Web Development",
        description: "Building responsive, high-performance websites using modern technologies like Next.js and Tailwind CSS.",
        icon: Code,
    },
    {
        title: "Photography",
        description: "Capturing moments with a unique perspective, specializing in portrait, landscape, and event photography.",
        icon: Camera,
    },
    {
        title: "App Development",
        description: "Creating intuitive and robust mobile and desktop applications tailored to user needs.",
        icon: Terminal,
    },
    {
        title: "UI/UX Design",
        description: "Designing user-centric interfaces that are aesthetic, accessible, and easy to navigate.",
        icon: Layout,
    },
];

export const PROJECTS = [
    {
        id: 1,
        title: "Cinematic Travel Vlog",
        category: "Video",
        image: "/images/video-project.jpg", // Placeholder
        description: "A high-energy travel montage featuring rapid cuts and sound design.",
        tags: ["Premiere Pro", "After Effects", "Sound Design"],
    },
    {
        id: 2,
        title: "E-Commerce Platform",
        category: "Web",
        image: "/images/web-project.jpg", // Placeholder
        description: "A fully functional online store with payment gateway integration.",
        tags: ["Next.js", "Stripe", "Tailwind CSS"],
    },
    {
        id: 3,
        title: "Urban Portraits",
        category: "Photo",
        image: "/images/photo-project.jpg", // Placeholder
        description: "A series of street portraits capturing the essence of city life.",
        tags: ["Lightroom", "Sony Alpha", "Composition"],
    },
    {
        id: 4,
        title: "Task Management App",
        category: "Software",
        image: "/images/app-project.jpg", // Placeholder
        description: "A productivity tool for teams to manage projects and deadlines.",
        tags: ["React Native", "Firebase", "Redux"],
    },
];

export const SKILLS = [
    "Adobe Premiere Pro",
    "After Effects",
    "DaVinci Resolve",
    "React / Next.js",
    "Tailwind CSS",
    "Node.js",
    "Python",
    "Adobe Lightroom",
    "Photoshop",
    "Figma",
];

export const SOCIAL_LINKS = {
    instagram: "https://instagram.com",
    linkedin: "https://linkedin.com",
    github: "https://github.com",
    email: "mailto:contact@rishabh.com",
};
