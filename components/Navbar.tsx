"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { NAV_LINKS, SOCIAL_LINKS } from "@/lib/data";
import { cn } from "@/lib/utils";
import { motion, AnimatePresence } from "framer-motion";

export default function Navbar() {
    const [isOpen, setIsOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const [activeSection, setActiveSection] = useState("");

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 20);

            // Simple active section detection
            const sections = NAV_LINKS.map(link => link.href.substring(1));
            for (const section of sections) {
                const element = document.getElementById(section);
                if (element) {
                    const rect = element.getBoundingClientRect();
                    if (rect.top <= 100 && rect.bottom >= 100) {
                        setActiveSection(section);
                    }
                }
            }
        };
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    return (
        <nav
            className={cn(
                "fixed top-0 left-0 right-0 z-50 transition-all duration-500 border-b border-transparent",
                scrolled
                    ? "bg-[#0F0F14]/80 backdrop-blur-xl border-white/5 py-4 shadow-[0_0_20px_-10px_rgba(127,90,240,0.2)]"
                    : "bg-transparent py-6"
            )}
        >
            <div className="container mx-auto px-6 flex items-center justify-between">
                <Link href="/" className="text-xl font-bold tracking-tighter relative group">
                    <span className="bg-clip-text text-transparent bg-gradient-to-r from-primary to-secondary">
                        Rishabh
                    </span>
                    <span className="text-foreground">.</span>
                </Link>

                {/* Desktop Menu */}
                <div className="hidden md:flex items-center space-x-1">
                    <div className="flex items-center gap-1 bg-white/5 rounded-full p-1 border border-white/5 mr-6 backdrop-blur-sm">
                        {NAV_LINKS.map((link) => {
                            const isActive = activeSection === link.href.substring(1);
                            return (
                                <Link
                                    key={link.name}
                                    href={link.href}
                                    className={cn(
                                        "relative px-4 py-2 rounded-full text-sm font-medium transition-all duration-300",
                                        isActive ? "text-white" : "text-muted-foreground hover:text-white"
                                    )}
                                    onClick={(e) => {
                                        e.preventDefault();
                                        document.querySelector(link.href)?.scrollIntoView({
                                            behavior: "smooth",
                                        });
                                    }}
                                >
                                    {isActive && (
                                        <motion.div
                                            layoutId="activeNav"
                                            className="absolute inset-0 bg-white/10 rounded-full"
                                            transition={{ type: "spring", stiffness: 300, damping: 30 }}
                                        />
                                    )}
                                    {link.name}
                                </Link>
                            )
                        })}
                    </div>

                    <a
                        href={SOCIAL_LINKS.email}
                        className="px-5 py-2 rounded-full bg-primary text-primary-foreground font-medium hover:opacity-90 transition-all hover:scale-105 hover:shadow-[0_0_20px_-5px_rgba(127,90,240,0.5)] text-sm"
                    >
                        Let's Talk
                    </a>
                </div>

                {/* Mobile Toggle */}
                <button
                    className="md:hidden text-foreground p-2"
                    onClick={() => setIsOpen(!isOpen)}
                >
                    {isOpen ? <X size={24} /> : <Menu size={24} />}
                </button>
            </div>

            {/* Mobile Menu */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "100vh" }}
                        exit={{ opacity: 0, height: 0 }}
                        className="md:hidden absolute top-0 left-0 right-0 bg-[#0F0F14] z-40 flex flex-col items-center justify-center space-y-8 overflow-hidden"
                    >
                        {/* Close Button at top right */}
                        <button
                            onClick={() => setIsOpen(false)}
                            className="absolute top-6 right-6 p-2 text-muted-foreground hover:text-white"
                        >
                            <X size={32} />
                        </button>

                        {NAV_LINKS.map((link, idx) => (
                            <motion.div
                                key={link.name}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.1 * idx }}
                            >
                                <Link
                                    href={link.href}
                                    className="text-3xl font-bold text-foreground/80 hover:text-primary transition-colors tracking-tighter"
                                    onClick={(e) => {
                                        e.preventDefault();
                                        setIsOpen(false);
                                        document.querySelector(link.href)?.scrollIntoView({
                                            behavior: "smooth",
                                        });
                                    }}
                                >
                                    {link.name}
                                </Link>
                            </motion.div>
                        ))}

                        <a
                            href={SOCIAL_LINKS.email}
                            className="px-8 py-3 rounded-full bg-gradient-to-r from-primary to-secondary text-white font-bold tracking-wide mt-8 shadow-lg shadow-primary/20"
                        >
                            Start a Project
                        </a>
                    </motion.div>
                )}
            </AnimatePresence>
        </nav>
    );
}
