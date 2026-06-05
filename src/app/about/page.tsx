"use client";

import { useEffect, useState } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
    ArrowUpRight, ArrowRight, Menu, X, Target, Search, Heart,
    TrendingUp, Briefcase, Users, User, Coffee, Laptop, MapPin,
    Code, PenTool, Pencil, Sparkles, Cpu, Compass, Layout, Paintbrush,
    Layers, Terminal, MonitorSmartphone, MousePointer2
} from "lucide-react";
import Magnetic from "@/components/Magnetic";

// --- Custom Brand Icons (Matches Lucide Design System) ---
const GithubIcon = ({ size = 20 }: { size?: number }) => (
    <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
        <path d="M9 18c-4.51 2-5-2-7-2" />
    </svg>
);

const LinkedinIcon = ({ size = 20 }: { size?: number }) => (
    <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
        <rect width="4" height="12" x="2" y="9" />
        <circle cx="4" cy="4" r="2" />
    </svg>
);

const BehanceIcon = ({ size = 20 }: { size?: number }) => (
    <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M9 12c2.1 0 3.5-1 3.5-2.75 0-1.5-1.1-2.5-3-2.5H3v10.5h6.5c2 0 3.25-1.25 3.25-3 0-1.5-1-2.25-2.25-2.25zm-3.5-3.5h3c.85 0 1.5.4 1.5 1.25s-.65 1.25-1.5 1.25h-3zm3.5 7.25h-3.5v-3.25h3.5c.85 0 1.5.4 1.5 1.5s-.65 1.75-1.5 1.75z" />
        <path d="M21 13c0-2.5-1.5-4-4-4s-4 1.5-4 4 1.5 4 4 4c2 0 3.25-1 3.75-2.5h-2c-.25.5-.75.75-1.75.75-1.25 0-1.75-.75-2-1.75h6c.05-.15.05-.35.05-.5zm-6-.75c.15-.85.65-1.5 1.75-1.5s1.6.65 1.75 1.5z" />
        <line x1="14.5" y1="6.5" x2="19.5" y2="6.5" />
    </svg>
);

const SubstackIcon = ({ size = 20 }: { size?: number }) => (
    <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M4 5.5h16v2H4zM4 10.5h16v9l-8-4.5-8 4.5z" />
    </svg>
);

export default function About() {
    const [isNavOpen, setIsNavOpen] = useState(false);

    useEffect(() => {
        AOS.init({
            duration: 1000,
            easing: "ease-out-cubic",
            once: false,
            offset: 100,
        });

        setTimeout(() => {
            AOS.refresh();
        }, 500);
    }, []);

    return (
        <main className="bg-[#FAF9F6] selection:bg-[#4A3623] selection:text-[#FAF9F6] overflow-x-hidden min-h-screen flex flex-col">

            {/* Sleek, Responsive Navigation */}
            <div className="fixed top-6 left-0 w-full flex justify-center z-50 px-6 md:px-12 lg:px-24 pointer-events-none">
                <div className="pointer-events-auto w-full max-w-7xl relative">
                    <nav className="flex items-center justify-between w-full px-6 md:px-8 py-3.5 bg-[#FAF9F6]/80 backdrop-blur-xl border border-[#4A3623]/10 rounded-2xl shadow-sm transition-all">

                        <div className="flex items-center gap-3">
                            <div className="w-8 h-8 bg-[#4A3623] rounded-lg flex items-center justify-center rotate-3 shadow-md shrink-0">
                                <Image
                                    src="/images/logos.png"
                                    alt="Eleojo Arawa Logo"
                                    width={40}
                                    height={40}
                                    className="object-contain"
                                />
                            </div>
                            <span className="font-bold tracking-tight text-lg text-[#4A3623]">Eleojo Arawa</span>
                        </div>

                        <div className="hidden md:flex items-center gap-10 text-sm font-medium">
                            <Link href="/" className="text-[#7A6960] hover:text-[#4A3623] transition-colors">
                                Home
                            </Link>
                            <Link href="/about" className="text-[#4A3623] relative after:absolute after:-bottom-1 after:left-0 after:w-full after:h-[2px] after:bg-[#4A3623]">
                                About
                            </Link>
                            <Link href="/contact" className="text-[#7A6960] hover:text-[#4A3623] transition-colors">
                                Contact
                            </Link>
                            <div className="relative group">
                                <span className="absolute inset-0 bg-[#4A3623] rounded-full animate-pulse opacity-20 blur-sm scale-110"></span>
                                <Link href="/portfolio" className="relative bg-[#4A3623] text-[#FAF9F6] px-7 py-2.5 rounded-full text-sm font-semibold hover:scale-105 transition-transform flex items-center gap-2">
                                    Portfolio
                                </Link>
                            </div>
                        </div>

                        <button
                            className="md:hidden text-[#4A3623] p-1 focus:outline-none"
                            onClick={() => setIsNavOpen(!isNavOpen)}
                            aria-label="Toggle Menu"
                        >
                            {isNavOpen ? <X size={24} /> : <Menu size={24} />}
                        </button>
                    </nav>

                    {/* Mobile Menu */}
                    <AnimatePresence>
                        {isNavOpen && (
                            <motion.div
                                initial={{ opacity: 0, y: -10 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -10 }}
                                transition={{ duration: 0.2 }}
                                className="absolute top-[calc(100%+12px)] left-0 w-full bg-[#FAF9F6]/95 backdrop-blur-xl border border-[#4A3623]/10 rounded-2xl shadow-lg flex flex-col p-6 gap-6 md:hidden"
                            >
                                <Link href="/" onClick={() => setIsNavOpen(false)} className="text-[#7A6960] font-medium text-lg hover:text-[#4A3623] transition-colors">
                                    Home
                                </Link>
                                <Link href="/about" onClick={() => setIsNavOpen(false)} className="text-[#4A3623] font-medium text-lg">
                                    About
                                </Link>
                                <Link href="/portfolio" onClick={() => setIsNavOpen(false)} className="bg-[#4A3623] text-[#FAF9F6] px-6 py-3 rounded-xl text-center font-semibold flex items-center justify-center gap-2">
                                    Portfolio <ArrowUpRight size={18} />
                                </Link>
                                <Link href="/contact" onClick={() => setIsNavOpen(false)} className="text-[#7A6960] font-medium text-lg hover:text-[#4A3623] transition-colors">
                                    Contact
                                </Link>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>
            </div>

            {/* 1. Hero Section */}
            <section className="relative w-full flex items-center overflow-hidden bg-[#FAF9F6] min-h-[100dvh] pt-32 pb-20 lg:pt-20 lg:pb-0">
                <div className="absolute inset-0 z-[1] opacity-[0.03] pointer-events-none" style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg viewBox=%220 0 200 200%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cfilter id=%22noiseFilter%22%3E%3CfeTurbulence type=%22fractalNoise%22 baseFrequency=%220.8%22 numOctaves=%222%22 stitchTiles=%22stitch%22/%3E%3C/filter%3E%3Crect width=%22100%25%22 height=%22100%25%22 filter=%22url(%23noiseFilter)%22/%3E%3C/svg%3E")' }}></div>

                <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
                    <motion.div
                        style={{ willChange: "transform, opacity" }}
                        animate={{ opacity: [0.3, 0.5, 0.3], scale: [1, 1.05, 1], rotate: [0, 90, 0] }}
                        transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
                        className="absolute -top-[10%] -left-[10%] w-[70vw] h-[70vw] rounded-full bg-gradient-to-br from-[#E8DCC8] via-[#D5C3AE]/50 to-transparent blur-[120px]"
                    />
                    <motion.div
                        style={{ willChange: "transform, opacity" }}
                        animate={{ opacity: [0.2, 0.4, 0.2], scale: [1, 1.1, 1], rotate: [0, -90, 0] }}
                        transition={{ duration: 25, repeat: Infinity, ease: "easeInOut", delay: 2 }}
                        className="absolute -bottom-[10%] -right-[10%] w-[80vw] h-[80vw] rounded-full bg-gradient-to-tl from-[#D5C3AE] via-[#4A3623]/10 to-transparent blur-[150px]"
                    />
                </div>

                <div className="relative z-10 w-full max-w-7xl mx-auto px-6 md:px-12 lg:px-24 flex flex-col lg:grid lg:grid-cols-2 gap-12 lg:gap-12 items-center h-full">

                    {/* Left Text Container */}
                    <div className="flex flex-col items-start text-left justify-center w-full max-w-xl relative z-20">
                        <motion.span initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, ease: "easeOut" }} className="text-xs tracking-widest uppercase font-semibold text-[#7A6960] mb-6">About Me</motion.span>
                        <motion.h1 initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, ease: "easeOut" }} className="text-4xl md:text-5xl lg:text-[3.5rem] xl:text-[4rem] font-bold tracking-tighter text-[#4A3623] leading-[1.1] w-full">
                            Curious about people, ideas, and how things work.
                        </motion.h1>
                        <motion.p initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, ease: "easeOut", delay: 0.15 }} className="mt-6 text-lg text-[#7A6960] max-w-md font-light leading-relaxed">
                            I'm a Computer Science student, developer, designer, illustrator, and writer. I enjoy creating digital experiences, exploring ideas, and learning across different disciplines.
                        </motion.p>
                        <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.8, ease: "easeOut", delay: 0.3 }} className="mt-8">
                            <Magnetic>
                                <Link href="#story" className="inline-flex items-center gap-3 bg-[#4A3623] text-[#FAF9F6] px-8 py-4 rounded-full text-sm font-medium hover:scale-105 transition-transform shadow-lg shadow-[#4A3623]/20">
                                    Read My Story <ArrowRight size={16} />
                                </Link>
                            </Magnetic>
                        </motion.div>
                    </div>

                    {/* Right Interactive Graphic */}
                    <div className="hidden lg:flex relative h-[50vh] max-h-[450px] w-full justify-center items-center mt-10 lg:mt-0">
                        <motion.div
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 1, ease: "easeOut", delay: 0.2 }}
                            className="relative w-full max-w-[320px] lg:max-w-[340px] aspect-[4/5] bg-white/70 backdrop-blur-2xl border border-[#4A3623]/10 rounded-3xl shadow-2xl p-6 flex flex-col z-10"
                        >
                            <div className="flex gap-2 items-center border-b border-[#4A3623]/5 pb-4">
                                <div className="w-3 h-3 rounded-full bg-[#4A3623]/20"></div>
                                <div className="w-3 h-3 rounded-full bg-[#4A3623]/20"></div>
                                <div className="w-3 h-3 rounded-full bg-[#4A3623]/20"></div>
                            </div>
                            <div className="flex-1 flex flex-col items-center justify-center text-center mt-2">
                                <motion.div
                                    whileHover={{ scale: 1.05 }}
                                    className="w-20 h-20 bg-gradient-to-br from-[#E8DCC8] to-[#D5C3AE] rounded-full flex items-center justify-center shadow-inner mb-5 relative"
                                >
                                    <User size={36} className="text-[#4A3623]" strokeWidth={1.5} />
                                    <span className="absolute bottom-1 right-1 w-4 h-4 bg-[#FAF9F6] rounded-full flex items-center justify-center">
                                        <span className="w-2.5 h-2.5 bg-green-500 rounded-full animate-pulse"></span>
                                    </span>
                                </motion.div>
                                <div className="flex items-center justify-center gap-2 mb-2">
                                    <h3 className="text-2xl font-bold text-[#4A3623] tracking-tight">Eleojo Arawa</h3>
                                    <motion.span
                                        style={{ willChange: "transform" }}
                                        animate={{ rotate: [0, 14, -8, 14, -4, 10, 0, 0] }}
                                        transition={{ duration: 2.5, repeat: Infinity, repeatDelay: 1 }}
                                        className="text-2xl inline-block origin-bottom-right"
                                    >
                                        👋
                                    </motion.span>
                                </div>
                                <span className="text-[#7A6960] text-xs font-bold tracking-widest uppercase px-4 py-1.5 bg-[#4A3623]/5 rounded-full border border-[#4A3623]/10">
                                    Developer • Designer • Illustrator
                                </span>
                            </div>
                            <div className="mt-auto border-t border-[#4A3623]/5 pt-4 space-y-3">
                                <div className="flex items-center justify-between text-[10px] uppercase tracking-widest text-[#4A3623]/50 font-bold">
                                    <span>Current Focus</span>
                                    <span>Building</span>
                                </div>
                                <div className="h-1.5 w-full bg-[#4A3623]/10 rounded-full overflow-hidden">
                                    <motion.div
                                        style={{ willChange: "transform" }}
                                        animate={{ width: ["0%", "100%", "0%"] }}
                                        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                                        className="h-full bg-[#4A3623]/40 rounded-full"
                                    />
                                </div>
                            </div>
                        </motion.div>

                        <motion.div style={{ willChange: "transform" }} animate={{ y: [10, -10, 10] }} transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }} className="absolute top-8 -left-4 w-16 h-16 bg-[#4A3623] rounded-2xl shadow-xl flex items-center justify-center text-[#FAF9F6] border border-[#4A3623] z-20">
                            <Laptop size={24} strokeWidth={1.5} />
                        </motion.div>
                        <motion.div style={{ willChange: "transform" }} animate={{ y: [-15, 15, -15] }} transition={{ duration: 7, repeat: Infinity, ease: "easeInOut", delay: 1 }} className="absolute bottom-10 left-10 w-14 h-14 bg-white border border-[#4A3623]/10 rounded-full shadow-lg flex items-center justify-center text-[#4A3623] z-20">
                            <Coffee size={20} strokeWidth={1.5} />
                        </motion.div>
                        <motion.div style={{ willChange: "transform" }} animate={{ rotate: [0, 10, 0] }} transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 0.5 }} className="absolute top-1/2 -right-6 -translate-y-1/2 w-16 h-16 bg-[#E8DCC8] border border-[#4A3623]/10 rounded-2xl shadow-xl flex items-center justify-center text-[#4A3623] z-20">
                            <MapPin size={24} strokeWidth={1.5} />
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* Chunk 1: The Genesis (Robotics & AI) */}
            <section id="story" className="py-24 px-6 md:px-12 lg:px-24 max-w-7xl mx-auto w-full">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                    <div className="relative w-full aspect-square md:aspect-[4/3] rounded-3xl overflow-hidden shadow-2xl group" data-aos="fade-right">
                        <Image
                            src="/images/Eleojo.jpg"
                            alt="Robotics and AI concept"
                            fill
                            className="object-cover group-hover:scale-110 transition-transform duration-1000 ease-out"
                        />
                        <div className="absolute inset-0 bg-[#4A3623]/10 group-hover:bg-transparent transition-colors duration-700"></div>
                    </div>
                    <div className="flex flex-col gap-6" data-aos="fade-left">
                        <div className="text-center lg:text-left">
                            <span className="text-sm font-bold tracking-widest uppercase text-[#4A3623]/50 block mb-3">The Origin</span>
                            <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-[#4A3623]">Where it all began.</h2>
                        </div>
                        <p className="text-lg text-[#7A6960] font-light leading-relaxed">
                            My relationship with technology started early. My father owned a computer training centre, so computers were always part of my environment. Growing up around them sparked a natural curiosity about how technology worked and the problems it could solve.
                        </p>
                        <p className="text-lg text-[#7A6960] font-light leading-relaxed">
                            That curiosity followed me into secondary school, where I joined a robotics team for a LEGO League competition. While we weren't writing traditional code, we spent our time building, testing, and solving problems to improve our robots. The experience taught me to think critically, experiment often, and keep improving. Lessons that eventually led me to study Computer Science.
                        </p>
                    </div>
                </div>
            </section>

            {/* Chunk 2: The Evolution (Full-Stack to Design) */}
            <section className="py-24 px-6 md:px-12 lg:px-24 max-w-7xl mx-auto w-full">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                    <div className="order-2 lg:order-1 flex flex-col gap-6" data-aos="fade-right">
                        <div className="text-center lg:text-left">
                            <span className="text-sm font-bold tracking-widest uppercase text-[#4A3623]/50 block mb-3">The Evolution</span>
                            <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-[#4A3623]">Finding creativity in technology.</h2>
                        </div>
                        <p className="text-lg text-[#7A6960] font-light leading-relaxed">
                            In <strong className="font-semibold text-[#4A3623]">2021</strong>, I took a Full Stack Web Development course at Alusoft Technologies and began building websites and web applications. It was my first real step into creating digital products and turning ideas into something people could interact with and use.
                        </p>
                        <p className="text-lg text-[#7A6960] font-light leading-relaxed">
                            A year later, I explored digital illustration through Adobe Illustrator, adding a creative dimension to my work. My journey into UI/UX design happened unexpectedly when I was asked to design a user interface for a project. I learned Figma on the job and quickly developed an interest in designing experiences that are both useful and enjoyable to use.
                        </p>
                    </div>
                    <div className="order-1 lg:order-2 relative w-full aspect-square md:aspect-[4/3] rounded-3xl overflow-hidden shadow-2xl group" data-aos="fade-left">
                        <Image
                            src="/images/Eleojo2.jpg"
                            alt="Design and development process"
                            fill
                            className="object-cover group-hover:scale-110 transition-transform duration-1000 ease-out"
                        />
                    </div>
                </div>
            </section>

            {/* Chunk 3: The Intersection (The Multipotentialite) */}
            <section className="py-24 px-6 md:px-12 lg:px-24 max-w-7xl mx-auto w-full">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
                    <div className="lg:col-span-5 relative w-full aspect-[4/5] rounded-3xl overflow-hidden shadow-2xl group" data-aos="fade-up">
                        <Image
                            src="/images/Eleojo3.jpeg"
                            alt="Portrait of Eleojo Arawa"
                            fill
                            className="object-cover group-hover:scale-110 transition-transform duration-1000 ease-out"
                        />
                        <div className="absolute -bottom-10 -right-10 w-48 h-48 bg-[#4A3623] rounded-full -z-10 blur-3xl opacity-20"></div>
                    </div>
                    <div className="lg:col-span-7 flex flex-col gap-6" data-aos="fade-up" data-aos-delay="100">
                        <div className="text-center lg:text-left">
                            <span className="text-sm font-bold tracking-widest uppercase text-[#4A3623]/50 block mb-3">The Intersection</span>
                            <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-[#4A3623]">More than one lane.</h2>
                        </div>
                        <p className="text-lg text-[#7A6960] font-light leading-relaxed">
                            I've never been comfortable staying in just one box. Beyond development and design, I enjoy writing, research, storytelling, speaking, and exploring new ideas. Learning has always been one of the most consistent themes in my life.
                        </p>
                        <p className="text-lg text-[#7A6960] font-light leading-relaxed">
                            Each discipline influences the others. Writing helps me communicate clearly. Design helps me think about people. Development helps me build solutions. Together, they shape how I approach problems and create meaningful experiences.
                        </p>
                        <p className="text-lg text-[#7A6960] font-light leading-relaxed">
                            Today, my goal is simple: to keep learning, keep creating, and build things that make life a little easier, clearer, or more enjoyable for the people who use them.
                        </p>
                    </div>
                </div>
            </section>

            {/* Services Section */}
            <section className="py-24 px-6 md:px-12 lg:px-24 max-w-7xl mx-auto w-full border-t border-[#4A3623]/10">
                <div className="mb-16 max-w-3xl mx-auto text-center" data-aos="fade-down">
                    <span className="text-sm font-bold tracking-widest uppercase text-[#4A3623]/50 block mb-4">
                        Expertise
                    </span>
                    <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-[#4A3623] mb-6">
                        Core Capabilities.
                    </h2>
                    <p className="text-lg text-[#7A6960] font-light leading-relaxed">
                        A combination of technical skills, creative thinking, and a strong focus on the people using the final product.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {/* 1. Full Stack Web Development */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, ease: "easeOut", delay: 0.1 }}
                        className="flex flex-col gap-4 p-8 md:p-10 border border-[#4A3623]/10 rounded-3xl bg-white/50 backdrop-blur-sm hover:bg-white/80 transition-colors shadow-sm hover:shadow-md"
                    >
                        <div className="w-12 h-12 bg-[#4A3623]/5 rounded-2xl flex items-center justify-center text-[#4A3623] mb-2">
                            <Code size={24} strokeWidth={1.5} />
                        </div>
                        <h3 className="text-xl font-bold text-[#4A3623] tracking-tight">Full Stack Web Development</h3>
                        <p className="text-[#7A6960] leading-relaxed font-light">
                            Building responsive websites and web applications using modern technologies. I focus on creating products that are fast, reliable, and enjoyable to use.
                        </p>
                    </motion.div>

                    {/* 2. UI/UX Design */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, ease: "easeOut", delay: 0.2 }}
                        className="flex flex-col gap-4 p-8 md:p-10 border border-[#4A3623]/10 rounded-3xl bg-white/50 backdrop-blur-sm hover:bg-white/80 transition-colors shadow-sm hover:shadow-md"
                    >
                        <div className="w-12 h-12 bg-[#4A3623]/5 rounded-2xl flex items-center justify-center text-[#4A3623] mb-2">
                            <Layout size={24} strokeWidth={1.5} />
                        </div>
                        <h3 className="text-xl font-bold text-[#4A3623] tracking-tight">UI/UX Design</h3>
                        <p className="text-[#7A6960] leading-relaxed font-light">
                            Designing experiences that help people accomplish their goals with clarity and confidence. Every decision is guided by usability and simplicity.
                        </p>
                    </motion.div>

                    {/* 3. Digital Illustration */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, ease: "easeOut", delay: 0.3 }}
                        className="flex flex-col gap-4 p-8 md:p-10 border border-[#4A3623]/10 rounded-3xl bg-white/50 backdrop-blur-sm hover:bg-white/80 transition-colors shadow-sm hover:shadow-md"
                    >
                        <div className="w-12 h-12 bg-[#4A3623]/5 rounded-2xl flex items-center justify-center text-[#4A3623] mb-2">
                            <Paintbrush size={24} strokeWidth={1.5} />
                        </div>
                        <h3 className="text-xl font-bold text-[#4A3623] tracking-tight">Digital Illustration</h3>
                        <p className="text-[#7A6960] leading-relaxed font-light">
                            Creating illustrations and visual assets that help ideas stand out, tell stories, and connect with people.
                        </p>
                    </motion.div>
                </div>
            </section>

            {/* The Process Section (Clean 4-Column Grid) */}
            <section className="py-24 px-6 md:px-12 lg:px-24 max-w-7xl mx-auto w-full border-t border-[#4A3623]/10">
                <div className="mb-16 text-center max-w-2xl mx-auto" data-aos="fade-down">
                    <span className="text-sm font-bold tracking-widest uppercase text-[#4A3623]/50 block mb-4">The Process</span>
                    <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-[#4A3623]">How I operate.</h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-12">
                    <div data-aos="fade-up" data-aos-delay="0" className="relative">
                        <span className="text-5xl font-light text-[#4A3623]/20 block mb-6">01</span>
                        <h4 className="text-xl font-bold text-[#4A3623] mb-3">Discovery</h4>
                        <p className="text-[#7A6960] font-light leading-relaxed">
                            Understanding the project, deeply analyzing your objectives, and aligning on goals.
                        </p>
                    </div>

                    <div data-aos="fade-up" data-aos-delay="100" className="relative">
                        <span className="text-5xl font-light text-[#4A3623]/20 block mb-6">02</span>
                        <h4 className="text-xl font-bold text-[#4A3623] mb-3">Design</h4>
                        <p className="text-[#7A6960] font-light leading-relaxed">
                            Creating intentional design systems, wireframes, and the visual direction.
                        </p>
                    </div>

                    <div data-aos="fade-up" data-aos-delay="200" className="relative">
                        <span className="text-5xl font-light text-[#4A3623]/20 block mb-6">03</span>
                        <h4 className="text-xl font-bold text-[#4A3623] mb-3">Development</h4>
                        <p className="text-[#7A6960] font-light leading-relaxed">
                            Turning ideas into functional products with clean, maintainable code.
                        </p>
                    </div>

                    <div data-aos="fade-up" data-aos-delay="300" className="relative">
                        <span className="text-5xl font-light text-[#4A3623]/20 block mb-6">04</span>
                        <h4 className="text-xl font-bold text-[#4A3623] mb-3">Delivery</h4>
                        <p className="text-[#7A6960] font-light leading-relaxed">
                            Testing, refining, and preparing everything for real-world use.
                        </p>
                    </div>
                </div>
            </section>

            {/* The Disciplines Grid */}
            <section className="py-32 px-6 md:px-12 lg:px-24 max-w-7xl mx-auto w-full border-t border-[#4A3623]/10">
                <div className="mb-20 text-center max-w-2xl mx-auto" data-aos="fade-down">
                    <span className="text-sm font-bold tracking-widest uppercase text-[#4A3623]/50 block mb-4">The Disciplines</span>
                    <h2 className="text-4xl font-bold tracking-tight text-[#4A3623]">Fueling the process.</h2>
                    <p className="text-[#7A6960] mt-4 text-lg font-light">The core pursuits that shape my perspective and keep my mind in motion.</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    <div className="p-8 rounded-[2rem] bg-white border border-[#4A3623]/5 shadow-sm hover:shadow-xl hover:-translate-y-2 transition-all duration-300" data-aos="fade-up" data-aos-delay="0">
                        <div className="w-12 h-12 rounded-xl bg-[#FAF9F6] border border-[#4A3623]/10 flex items-center justify-center text-[#4A3623] mb-6">
                            <Target size={24} />
                        </div>
                        <h3 className="text-xl font-bold text-[#4A3623] mb-3">Productivity</h3>
                        <p className="text-[#7A6960] font-light leading-relaxed">
                            I'm fascinated by systems, habits, and the small improvements that compound over time. I'm always looking for better ways to learn, work, and create.
                        </p>
                    </div>

                    <div className="p-8 rounded-[2rem] bg-white border border-[#4A3623]/5 shadow-sm hover:shadow-xl hover:-translate-y-2 transition-all duration-300" data-aos="fade-up" data-aos-delay="100">
                        <div className="w-12 h-12 rounded-xl bg-[#FAF9F6] border border-[#4A3623]/10 flex items-center justify-center text-[#4A3623] mb-6">
                            <Users size={24} />
                        </div>
                        <h3 className="text-xl font-bold text-[#4A3623] mb-3">Community & Conversations</h3>
                        <p className="text-[#7A6960] font-light leading-relaxed">
                            Some of my best ideas have come from conversations. I enjoy learning from people, sharing perspectives, and being part of communities that encourage growth.
                        </p>
                    </div>

                    <div className="p-8 rounded-[2rem] bg-white border border-[#4A3623]/5 shadow-sm hover:shadow-xl hover:-translate-y-2 transition-all duration-300" data-aos="fade-up" data-aos-delay="200">
                        <div className="w-12 h-12 rounded-xl bg-[#FAF9F6] border border-[#4A3623]/10 flex items-center justify-center text-[#4A3623] mb-6">
                            <Search size={24} />
                        </div>
                        <h3 className="text-xl font-bold text-[#4A3623] mb-3">Reflection & Research</h3>
                        <p className="text-[#7A6960] font-light leading-relaxed">
                            Writing and reflection help me process what I'm learning. Whether through articles, notes, or conversations, I enjoy documenting ideas and making sense of them.
                        </p>
                    </div>

                    <div className="p-8 rounded-[2rem] bg-white border border-[#4A3623]/5 shadow-sm hover:shadow-xl hover:-translate-y-2 transition-all duration-300" data-aos="fade-up" data-aos-delay="300">
                        <div className="w-12 h-12 rounded-xl bg-[#FAF9F6] border border-[#4A3623]/10 flex items-center justify-center text-[#4A3623] mb-6">
                            <Heart size={24} />
                        </div>
                        <h3 className="text-xl font-bold text-[#4A3623] mb-3">Health & Wellness</h3>
                        <p className="text-[#7A6960] font-light leading-relaxed">
                            A healthy mind works best in a healthy body. I believe physical and mental well-being play an important role in creativity, learning, and long-term growth.
                        </p>
                    </div>

                    <div className="p-8 rounded-[2rem] bg-white border border-[#4A3623]/5 shadow-sm hover:shadow-xl hover:-translate-y-2 transition-all duration-300" data-aos="fade-up" data-aos-delay="400">
                        <div className="w-12 h-12 rounded-xl bg-[#FAF9F6] border border-[#4A3623]/10 flex items-center justify-center text-[#4A3623] mb-6">
                            <Briefcase size={24} />
                        </div>
                        <h3 className="text-xl font-bold text-[#4A3623] mb-3">Business & Leadership</h3>
                        <p className="text-[#7A6960] font-light leading-relaxed">
                            I'm interested in how ideas become sustainable businesses, how teams work together, and how leadership influences the people around it.
                        </p>
                    </div>

                    <div className="p-8 rounded-[2rem] bg-white border border-[#4A3623]/5 shadow-sm hover:shadow-xl hover:-translate-y-2 transition-all duration-300" data-aos="fade-up" data-aos-delay="500">
                        <div className="w-12 h-12 rounded-xl bg-[#FAF9F6] border border-[#4A3623]/10 flex items-center justify-center text-[#4A3623] mb-6">
                            <TrendingUp size={24} />
                        </div>
                        <h3 className="text-xl font-bold text-[#4A3623] mb-3">Financial Literacy</h3>
                        <p className="text-[#7A6960] font-light leading-relaxed">
                            Understanding money, investing, and long-term planning is an important part of building a stable future and making better decisions.
                        </p>
                </div>
                    </div>
            </section>

            {/* FULLY COVERED Doodled CTA Section (No Text Blur) */}
            <section className="relative py-32 px-6 md:px-12 bg-[#4A3623] text-center mt-auto border-t border-[#4A3623]/10 overflow-hidden min-h-[600px] flex items-center justify-center">

                {/* Full-coverage floating doodles (Extremely faint so text pops) */}
                <div className="absolute inset-0 overflow-hidden pointer-events-none flex items-center justify-center text-[#FAF9F6]">
                    <Compass className="absolute top-[10%] left-[10%] w-32 h-32 opacity-[0.02] animate-[spin_40s_linear_infinite]" strokeWidth={0.5} />
                    <Cpu className="absolute top-[20%] right-[15%] w-48 h-48 opacity-[0.02] animate-[spin_50s_linear_infinite_reverse]" strokeWidth={0.5} />
                    <Pencil className="absolute bottom-[15%] left-[20%] w-24 h-24 opacity-[0.03] animate-pulse" strokeWidth={1} />
                    <Code className="absolute bottom-[25%] right-[10%] w-40 h-40 opacity-[0.02] animate-[spin_60s_linear_infinite]" strokeWidth={0.5} />
                    <Layers className="absolute top-[40%] left-[5%] w-20 h-20 opacity-[0.03] animate-bounce" strokeWidth={1} />
                    <Terminal className="absolute top-[50%] right-[5%] w-28 h-28 opacity-[0.02]" strokeWidth={0.5} />
                    <Sparkles className="absolute top-[15%] left-[40%] w-16 h-16 opacity-[0.03] animate-pulse" strokeWidth={1} />
                    <MonitorSmartphone className="absolute bottom-[10%] right-[40%] w-32 h-32 opacity-[0.02]" strokeWidth={0.5} />
                    <PenTool className="absolute top-[60%] left-[30%] w-44 h-44 opacity-[0.02] animate-[spin_45s_linear_infinite]" strokeWidth={0.5} />
                    <MousePointer2 className="absolute top-[5%] right-[45%] w-20 h-20 opacity-[0.03]" strokeWidth={1} />
                    <Coffee className="absolute bottom-[40%] left-[45%] w-20 h-20 opacity-[0.03]" strokeWidth={1} />
                </div>

                {/* Foreground Content - Clean & Native */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: false, amount: 0.3 }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                    className="max-w-3xl mx-auto relative z-10"
                >
                    <h2 className="text-4xl md:text-6xl font-bold tracking-tight text-[#FAF9F6] mb-8">
                        Let's build something meaningful.
                    </h2>
                    <p className="text-[#FAF9F6]/80 font-light text-lg mb-10 leading-relaxed">
                        Whether you're looking for a developer, designer, illustrator, or creative collaborator, I'd love to hear about what you're working on.
                    </p>
                    <div className="flex flex-wrap justify-center gap-4">
                        <Magnetic>
                            <Link href="/contact" className="inline-flex items-center gap-3 bg-[#FAF9F6] text-[#4A3623] px-8 py-4 rounded-full text-sm font-bold hover:scale-105 transition-transform shadow-xl">
                                Start a Project <ArrowUpRight className="w-4 h-4" />
                            </Link>
                        </Magnetic>
                        <Magnetic>
                            <a href="https://eleojoarawa.substack.com/" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-3 bg-transparent border-2 border-[#FAF9F6] text-[#FAF9F6] px-8 py-4 rounded-full text-sm font-bold hover:bg-[#FAF9F6] hover:text-[#4A3623] transition-all">
                                Read my Substack
                            </a>
                        </Magnetic>
                    </div>
                </motion.div>
            </section>

            {/* Dark Footer */}
            <footer className="py-12 px-6 md:px-12 lg:px-24 bg-[#1C140D] flex flex-col md:flex-row justify-between items-center gap-6 text-sm text-[#FAF9F6]/70 relative z-10">
                <p>© 2026 Eleojo Arawa. Designed and built by me.</p>
                <div className="flex flex-row items-center gap-8 font-medium">
                    <a href="https://www.linkedin.com/in/eleojo-arawa-495aaa250" target="_blank" rel="noopener noreferrer" className="text-[#FAF9F6]/70 hover:text-[#FAF9F6] transition-colors" aria-label="LinkedIn">
                        <LinkedinIcon size={18} />
                    </a>
                    <a href="https://eleojoarawa.substack.com/" target="_blank" rel="noopener noreferrer" className="text-[#FAF9F6]/70 hover:text-[#FAF9F6] transition-colors" aria-label="Substack">
                        <SubstackIcon size={18} />
                    </a>
                    <a href="https://www.behance.net/arawaeleojo" target="_blank" rel="noopener noreferrer" className="text-[#FAF9F6]/70 hover:text-[#FAF9F6] transition-colors" aria-label="Behance">
                        <BehanceIcon size={18} />
                    </a>
                    <a href="https://github.com/arawaeleojo" target="_blank" rel="noopener noreferrer" className="text-[#FAF9F6]/70 hover:text-[#FAF9F6] transition-colors" aria-label="GitHub">
                        <GithubIcon size={18} />
                    </a>
                </div>
            </footer>
        </main>
    );
}