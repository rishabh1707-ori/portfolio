"use client";

import { motion, useMotionValue, useTransform } from "framer-motion";
import { SKILLS } from "@/lib/data";
import Image from "next/image";

export default function About() {
    // 3D Tilt Logic
    const x = useMotionValue(0);
    const y = useMotionValue(0);
    const rotateX = useTransform(y, [-100, 100], [30, -30]);
    const rotateY = useTransform(x, [-100, 100], [-30, 30]);

    function handleMouseMove(event: React.MouseEvent<HTMLDivElement>) {
        const rect = event.currentTarget.getBoundingClientRect();
        const width = rect.width;
        const height = rect.height;
        const mouseX = event.clientX - rect.left;
        const mouseY = event.clientY - rect.top;
        const xPct = mouseX / width - 0.5;
        const yPct = mouseY / height - 0.5;
        x.set(xPct * 200);
        y.set(yPct * 200);
    }

    function handleMouseLeave() {
        x.set(0);
        y.set(0);
    }

    return (
        <section id="about" className="py-32 bg-background relative overflow-hidden">
            {/* Deco Element */}
            <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary/5 rounded-full blur-[120px] pointer-events-none" />

            <div className="container px-6 mx-auto">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.8 }}
                    className="grid md:grid-cols-2 gap-20 items-center"
                >
                    {/* Text Content */}
                    <div className="space-y-8 relative z-10">
                        <div>
                            <h2 className="text-sm font-semibold text-primary uppercase tracking-widest mb-2">About Me</h2>
                            <h3 className="text-4xl md:text-5xl font-bold tracking-tight mb-6">
                                Bridging creativity and <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">code.</span>
                            </h3>
                        </div>

                        <p className="text-muted-foreground text-lg leading-relaxed">
                            I'm Rishabh, a multidisciplinary creative who believes that the web is a canvas.
                            I don't just write code; I craft immersive digital experiences.
                            With a background in software development and a keen eye for visual storytelling,
                            I build products that look as good as they perform.
                        </p>

                        <div>
                            <h4 className="text-xl font-semibold mb-6 flex items-center gap-2">
                                My Tech Stack
                            </h4>
                            <div className="flex flex-wrap gap-3">
                                {SKILLS.map((skill, index) => (
                                    <motion.div
                                        key={skill}
                                        initial={{ opacity: 0, scale: 0.8 }}
                                        whileInView={{ opacity: 1, scale: 1 }}
                                        viewport={{ once: true }}
                                        transition={{ delay: index * 0.05 }}
                                        whileHover={{ scale: 1.1, y: -5 }}
                                        className="relative group px-4 py-2 rounded-full bg-white/5 border border-white/10 text-sm font-medium text-muted-foreground hover:text-white hover:border-primary/50 transition-colors cursor-default"
                                    >
                                        <div className="absolute inset-0 bg-primary/20 blur-lg opacity-0 group-hover:opacity-100 transition-opacity rounded-full" />
                                        <span className="relative z-10">{skill}</span>
                                    </motion.div>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* 3D Tilt Image Card */}
                    <div className="flex justify-center perspective-1000">
                        <motion.div
                            style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
                            onMouseMove={handleMouseMove}
                            onMouseLeave={handleMouseLeave}
                            className="relative w-full max-w-md aspect-[4/5] rounded-2xl bg-gradient-to-br from-white/10 to-transparent p-1 border border-white/10 cursor-pointer shadow-2xl shadow-primary/20"
                        >
                            <div className="absolute inset-0 bg-black/20 rounded-2xl transform translate-z-10" />

                            <div className="relative h-full w-full bg-card rounded-xl overflow-hidden transform translate-z-50">
                                <div className="absolute inset-0 bg-gradient-to-b from-transparent to-black/80 z-20" />
                                {/* Placeholder for Profile Image */}
                                <div className="absolute inset-0 flex flex-col items-center justify-center bg-zinc-900 text-zinc-500 z-10">
                                    <div className="w-20 h-20 rounded-full bg-white/5 flex items-center justify-center mb-4">
                                        <span className="text-2xl">😎</span>
                                    </div>
                                    <span className="text-lg font-medium">Add Portrait</span>
                                </div>

                                {/* Floating Info Card using translate-z for depth */}
                                <motion.div
                                    className="absolute bottom-8 left-8 right-8 p-4 bg-white/10 backdrop-blur-md border border-white/20 rounded-xl z-30"
                                    style={{ transform: "translateZ(50px)" }}
                                >
                                    <div className="flex items-center gap-3">
                                        <div className="w-10 h-10 rounded-full bg-green-500/20 flex items-center justify-center text-green-400 font-bold text-xs">
                                            5+
                                        </div>
                                        <div>
                                            <p className="text-xs text-white/50 uppercase tracking-wider">Years Experience</p>
                                            <p className="text-sm font-bold text-white">Full Stack Dev</p>
                                        </div>
                                    </div>
                                </motion.div>
                            </div>
                        </motion.div>
                    </div>

                </motion.div>
            </div>
        </section>
    );
}
