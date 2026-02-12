"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { PROJECTS } from "@/lib/data";
import { cn } from "@/lib/utils";

const CATEGORIES = ["All", "Video", "Web", "Photo", "Software"];

export default function Portfolio() {
    const [activeCategory, setActiveCategory] = useState("All");

    const filteredProjects =
        activeCategory === "All"
            ? PROJECTS
            : PROJECTS.filter((project) => project.category === activeCategory);

    return (
        <section id="work" className="py-32 bg-background relative">
            <div className="container px-6 mx-auto">
                <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-8">
                    <div>
                        <h2 className="text-sm font-semibold text-primary uppercase tracking-widest mb-2">Selected Works</h2>
                        <h2 className="text-4xl md:text-5xl font-bold tracking-tighter">
                            Featured Projects
                        </h2>
                    </div>

                    <div className="flex flex-wrap gap-2 p-1.5 bg-white/5 rounded-full border border-white/5 backdrop-blur-sm">
                        {CATEGORIES.map((category) => (
                            <button
                                key={category}
                                onClick={() => setActiveCategory(category)}
                                className={cn(
                                    "px-5 py-2.5 rounded-full text-sm font-medium transition-all relative z-10",
                                    activeCategory === category
                                        ? "text-white"
                                        : "text-muted-foreground hover:text-white"
                                )}
                            >
                                {activeCategory === category && (
                                    <motion.div
                                        layoutId="activeTab"
                                        className="absolute inset-0 bg-primary rounded-full -z-10 shadow-[0_0_20px_-5px_rgba(127,90,240,0.5)]"
                                        transition={{ type: "spring", stiffness: 300, damping: 30 }}
                                    />
                                )}
                                {category}
                            </button>
                        ))}
                    </div>
                </div>

                <motion.div layout className="grid md:grid-cols-2 gap-8">
                    <AnimatePresence mode="popLayout">
                        {filteredProjects.map((project) => (
                            <motion.div
                                layout
                                initial={{ opacity: 0, scale: 0.9, y: 20 }}
                                animate={{ opacity: 1, scale: 1, y: 0 }}
                                exit={{ opacity: 0, scale: 0.9, y: 20 }}
                                transition={{ duration: 0.4 }}
                                key={project.id}
                                className="group relative aspect-[4/3] rounded-2xl overflow-hidden bg-card border border-white/5 cursor-pointer"
                            >
                                {/* Background Image Placeholder */}
                                <div className="absolute inset-0 bg-[#16161F] group-hover:scale-105 transition-transform duration-700">
                                    <div className="absolute inset-0 flex items-center justify-center text-white/5 opacity-20 text-9xl font-bold">
                                        {project.title.charAt(0)}
                                    </div>
                                    {/* 
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    className="object-cover"
                  />
                   */}
                                </div>

                                {/* Overlay Content */}
                                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent opacity-60 group-hover:opacity-80 transition-opacity" />

                                <div className="absolute inset-0 p-8 flex flex-col justify-end translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                                    <div className="space-y-2">
                                        <motion.div
                                            initial={false}
                                            className="flex flex-wrap gap-2 mb-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 delay-100"
                                        >
                                            {project.tags.map(tag => (
                                                <span key={tag} className="text-[10px] uppercase font-bold tracking-wider px-2 py-1 bg-white/20 backdrop-blur-md rounded text-white">
                                                    {tag}
                                                </span>
                                            ))}
                                        </motion.div>

                                        <h3 className="text-3xl font-bold leading-tight group-hover:text-primary transition-colors">
                                            {project.title}
                                        </h3>
                                        <p className="text-white/70 line-clamp-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 delay-100">
                                            {project.description}
                                        </p>
                                    </div>
                                </div>

                                {/* Arrow Icon */}
                                <div className="absolute top-6 right-6 w-10 h-10 bg-white/10 rounded-full flex items-center justify-center backdrop-blur-sm opacity-0 group-hover:opacity-100 -translate-y-2 group-hover:translate-y-0 transition-all duration-300 border border-white/20">
                                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-white">
                                        <line x1="7" y1="17" x2="17" y2="7" />
                                        <polyline points="7 7 17 7 17 17" />
                                    </svg>
                                </div>

                            </motion.div>
                        ))}
                    </AnimatePresence>
                </motion.div>
            </div>
        </section>
    );
}
