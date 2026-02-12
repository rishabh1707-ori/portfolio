"use client";

import { motion, useScroll, useTransform, useMotionValue, useSpring } from "framer-motion";
import { ArrowDown, Github, Instagram, Linkedin, Mail } from "lucide-react";
import { useEffect, useState, useRef } from "react";
import { SOCIAL_LINKS } from "@/lib/data";

const ROLES = [
    "Video Editor",
    "Web Developer",
    "Photographer",
    "Software Developer",
    "UI/UX Designer",
];

export default function Hero() {
    const [roleIndex, setRoleIndex] = useState(0);
    const [textIndex, setTextIndex] = useState(0);
    const [isDeleting, setIsDeleting] = useState(false);

    const containerRef = useRef<HTMLElement>(null);

    // Mouse Follow Effect
    const mouseX = useMotionValue(0);
    const mouseY = useMotionValue(0);

    // Smooth spring for mouse movement
    const springX = useSpring(mouseX, { stiffness: 100, damping: 20 });
    const springY = useSpring(mouseY, { stiffness: 100, damping: 20 });

    function handleMouseMove(event: React.MouseEvent) {
        const { clientX, clientY } = event;
        const { innerWidth, innerHeight } = window;

        // Normalize coordinates -1 to 1
        const x = (clientX / innerWidth - 0.5) * 2;
        const y = (clientY / innerHeight - 0.5) * 2;

        mouseX.set(x * 20); // Parallax intensity
        mouseY.set(y * 20);
    }

    // Typewriter Logic
    useEffect(() => {
        const currentRole = ROLES[roleIndex];

        const timeout = setTimeout(() => {
            if (!isDeleting) {
                if (textIndex < currentRole.length) {
                    setTextIndex((prev) => prev + 1);
                } else {
                    setTimeout(() => setIsDeleting(true), 2000);
                }
            } else {
                if (textIndex > 0) {
                    setTextIndex((prev) => prev - 1);
                } else {
                    setIsDeleting(false);
                    setRoleIndex((prev) => (prev + 1) % ROLES.length);
                }
            }
        }, isDeleting ? 50 : 150);

        return () => clearTimeout(timeout);
    }, [textIndex, isDeleting, roleIndex]);

    // Scroll Parallax
    const { scrollY } = useScroll();
    const y1 = useTransform(scrollY, [0, 500], [0, 200]);
    const opacity = useTransform(scrollY, [0, 300], [1, 0]);

    return (
        <section
            ref={containerRef}
            onMouseMove={handleMouseMove}
            className="relative h-screen flex flex-col items-center justify-center overflow-hidden pt-16 selection:bg-primary/30"
        >
            {/* Dynamic Animated Background */}
            <div className="absolute inset-0 z-0 bg-[#0F0F14]">
                {/* Animated Gradient Grids */}
                <div className="absolute inset-0 bg-[url('/images/grid.svg')] opacity-[0.03] bg-center [mask-image:linear-gradient(180deg,white,rgba(255,255,255,0))]" />

                {/* Floating Glowing Orbs */}
                <motion.div
                    style={{ x: springX, y: springY }}
                    className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-primary/20 rounded-full blur-[120px] mix-blend-screen animate-pulse-slow"
                />
                <motion.div
                    style={{ x: useSpring(mouseX, { stiffness: 50, damping: 30 }), y: useSpring(mouseY, { stiffness: 50, damping: 30 }) }}
                    className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] bg-secondary/10 rounded-full blur-[100px] mix-blend-screen animate-float"
                />

                {/* Noise Texture Overlay */}
                <div className="absolute inset-0 opacity-[0.03] pointer-events-none" style={{ backgroundImage: 'url("https://grainy-gradients.vercel.app/noise.svg")' }} />
            </div>

            <div className="container relative z-10 px-6 mx-auto flex flex-col items-center text-center">

                {/* Introduction Tag */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, ease: "easeOut" }}
                    className="mb-6 inline-flex items-center gap-2 px-3 py-1 rounded-full border border-white/10 bg-white/5 backdrop-blur-sm"
                >
                    <span className="w-2 h-2 rounded-full bg-secondary animate-pulse" />
                    <span className="text-sm text-secondary-foreground/80 tracking-wide font-medium">Available for hire</span>
                </motion.div>

                {/* Main Heading with Shimmer */}
                <motion.div
                    style={{ y: y1, opacity }}
                    className="relative"
                >
                    <motion.h2
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.2 }}
                        className="text-lg md:text-2xl text-muted-foreground font-medium mb-4 tracking-[0.2em] uppercase"
                    >
                        Hello, I&apos;m
                    </motion.h2>

                    <h1 className="text-6xl md:text-9xl font-bold tracking-tighter mb-6 relative">
                        <span className="bg-clip-text text-transparent bg-gradient-to-b from-white via-white to-white/50 z-10 relative">
                            Rishabh
                        </span>
                        {/* Glow behind text */}
                        <div className="absolute inset-0 blur-3xl bg-gradient-to-r from-primary/30 to-secondary/30 opacity-50 -z-10" />
                    </h1>
                </motion.div>

                {/* Typewriter Roles */}
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.6 }}
                    className="h-12 md:h-16 overflow-hidden flex items-center justify-center mb-12"
                >
                    <div className="text-2xl md:text-4xl font-light text-foreground/90">
                        I am a{" "}
                        <span className="font-semibold text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">
                            {ROLES[roleIndex].substring(0, textIndex)}
                            <span className="animate-blink text-primary">|</span>
                        </span>
                    </div>
                </motion.div>

                {/* CTA Buttons */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.8 }}
                    className="flex flex-col md:flex-row gap-6 items-center"
                >
                    <button
                        onClick={() => document.getElementById("work")?.scrollIntoView({ behavior: "smooth" })}
                        className="group relative px-8 py-4 rounded-full bg-foreground text-background font-bold text-lg overflow-hidden transition-all hover:scale-105 hover:shadow-[0_0_40px_-10px_rgba(255,255,255,0.5)]"
                    >
                        <div className="absolute inset-0 bg-gradient-to-r from-primary via-secondary to-primary opacity-0 group-hover:opacity-20 transition-opacity duration-500" />
                        <span className="relative flex items-center gap-2">
                            See My Work <ArrowDown className="w-4 h-4" />
                        </span>
                    </button>

                    <div className="flex gap-4">
                        {[
                            { icon: Github, href: SOCIAL_LINKS.github },
                            { icon: Linkedin, href: SOCIAL_LINKS.linkedin },
                            { icon: Instagram, href: SOCIAL_LINKS.instagram },
                            { icon: Mail, href: SOCIAL_LINKS.email }
                        ].map((social, idx) => (
                            <a
                                key={idx}
                                href={social.href}
                                target="_blank"
                                rel="noreferrer"
                                className="p-3 rounded-full border border-white/10 bg-white/5 text-muted-foreground hover:text-white hover:bg-white/10 hover:border-white/20 transition-all duration-300 hover:scale-110"
                            >
                                <social.icon size={20} />
                            </a>
                        ))}
                    </div>
                </motion.div>
            </div>

            {/* Scroll Indicator */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.5, duration: 1 }}
                className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
            >
                <span className="text-[10px] uppercase tracking-widest text-muted-foreground/50">Scroll</span>
                <div className="w-[1px] h-12 bg-gradient-to-b from-transparent via-white/20 to-transparent">
                    <div className="w-full h-1/2 bg-white/50 animate-scroll-indicator" />
                </div>
            </motion.div>
        </section>
    );
}
