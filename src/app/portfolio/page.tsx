"use client";

import { useEffect, useState } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
    ArrowUpRight, Code, Layout, Paintbrush, Menu, X, ArrowRight,
    Filter, ChevronDown, ChevronUp, Layers, MonitorSmartphone,
    Sparkles, Compass, Cpu, Pencil, Terminal, PenTool, MousePointer2, Coffee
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

// --- Reusable Sliding Image Component (Elegant Fade) ---
const ImageSlider = ({ images, altPrefix, isIllustration = false }: { images: string[], altPrefix: string, isIllustration?: boolean }) => {
    const [currentIndex, setCurrentIndex] = useState(0);

    useEffect(() => {
        const timer = setInterval(() => {
            setCurrentIndex((prev) => (prev + 1) % images.length);
        }, 4500);
        return () => clearInterval(timer);
    }, [images.length]);

    return (
        <div className={`relative w-full h-full overflow-hidden rounded-[2rem] shadow-2xl group bg-[#FAF9F6]/50 border border-[#4A3623]/10 ${isIllustration ? 'aspect-[4/5] md:aspect-[3/4] lg:aspect-[4/3]' : ''}`}>

            {/* Invisible Structural Anchor (Only used for unrestricted web projects) */}
            {!isIllustration && (
                <img
                    src={images[0]}
                    alt="Structural Anchor"
                    className="w-full h-auto opacity-0 pointer-events-none block"
                />
            )}

            <AnimatePresence mode="wait">
                <motion.div
                    key={currentIndex}
                    initial={{ opacity: 0, scale: 1.05 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.8, ease: "easeInOut" }}
                    className="absolute inset-0 w-full h-full"
                >
                    <Image
                        src={images[currentIndex]}
                        alt={`${altPrefix} ${currentIndex + 1}`}
                        fill
                        className={`${isIllustration ? 'object-cover object-center' : 'object-contain object-top'} group-hover:scale-[1.02] transition-transform duration-700`}
                    />
                </motion.div>
            </AnimatePresence>
        </div>
    );
};

// --- Curated Projects Data ---
const projects = [
    {
        id: 1,
        title: "AI Career Planner",
        category: "Web Development",
        description: "An AI-powered career development platform built for students, graduates, and job seekers. The platform brings together goal tracking, portfolio creation, AI-assisted career guidance, content generation, and application tracking in one place. Users can break down career goals into actionable steps, generate CVs and cover letters, prepare for interviews, create written content, and monitor job or project applications from submission to outcome.",
        tech: ["Next.js", "TypeScript", "AI Integration", "Career Planning", "Responsive Design"],
        link: "https://ai-career-platform-grxd-five.vercel.app/",
        images: [
            "/images/aicareer.PNG",
            "/images/aicareer1.PNG",
            "/images/aicareer2.PNG"
        ]
    },
    {
        id: 2,
        title: "Marrow Cards",
        category: "Web Development",
        description: "Marrow Cards was created from a personal interest in meaningful conversations and community building. The platform contains carefully curated question cards across relationships, friendship, doctrine, controversial topics, and personal reflection. Its purpose is to help individuals, groups, and communities move beyond surface-level conversations and engage in deeper, more thoughtful discussions.",
        tech: ["React", "Progressive Web App", "Community Building", "Conversation Design", "Framer Motion"],
        link: "https://marrow-cards.vercel.app/",
        images: [
            "/images/marrow.PNG",
            "/images/marrow1.PNG",
            "/images/marrow2.PNG"
        ]
    },
    {
        id: 3,
        title: "Gidigo",
        category: "UI/UX Design",
        description: "A service discovery platform designed to help users find and book trusted professionals within their area. Instead of manually searching for cleaners, plumbers, hairdressers, technicians, and other service providers, users can browse available professionals, compare options, and make bookings through a single streamlined experience. The project focused heavily on usability, trust, and simplifying the service discovery process.",
        tech: ["Figma", "User Research", "Service Marketplace", "Mobile Design", "Interactive Prototype"],
        link: "#",
        images: [
            "/images/gidigo.PNG",
            "/images/gidigo1.PNG",
            "/images/gidigo3.PNG"
        ]
    },
    {
        id: 4,
        title: "Jireh Expert Edge",
        category: "Web Development",
        description: "A website redesign project focused on improving clarity, navigation, and the overall user experience. The goal was to present the company's services in a more structured and professional way while making it easier for visitors to understand their offerings and take action. The redesign emphasized visual hierarchy, accessibility, and a cleaner digital presence.",
        tech: ["Website Redesign", "Bootstrap", "Responsive Design", "JavaScript", "User Experience"],
        link: "https://jirehexpertedge.com/",
        images: [
            "/images/jireh.PNG",
            "/images/jireh1.PNG",
            "/images/jireh2.PNG"
        ]
    },
    {
        id: 5,
        title: "Fashion Illustration",
        category: "Digital Illustration",
        description: "A collection of personal fashion illustrations exploring character design, garment structure, fabric movement, and visual storytelling. These pieces were created to study how clothing, posture, and expression work together to communicate personality and style.",
        tech: ["Adobe Illustrator", "Fashion Illustration", "Visual Storytelling"],
        link: "#",
        images: [
            "/images/fashion.png",
            "/images/fashion1.png",
            "/images/fashion2.png"
        ]
    },
    {
        id: 6,
        title: "Shoe Illustrations",
        category: "Digital Illustration",
        description: "A series of personal footwear illustrations created to study form, texture, lighting, and product visualization. The work focuses on accurately representing materials and construction details while maintaining a clean and visually engaging presentation.",
        tech: ["Adobe Illustrator", "Product Illustration", "Vector Design", "Material Rendering"],
        link: "#",
        images: [
            "/images/shoe.png",
            "/images/shoe1.png",
            "/images/shoe2.png"
        ]
    },
    {
        id: 7,
        title: "Mascot Illustrations",
        category: "Digital Illustration",
        description: "A collection of character and mascot illustrations created to explore personality, expression, and brand communication. The project demonstrates how illustration can help brands appear more approachable, memorable, and visually distinctive.",
        tech: ["Adobe Illustrator", "Mascot Design", "Character Illustration", "Brand Identity"],
        link: "#",
        images: [
            "/images/mascot.png",
            "/images/mascot1.png",
            "/images/mascot2.png"
        ]
    },
    {
        id: 8,
        title: "Gym Illustrations",
        category: "Digital Illustration",
        description: "A series of fitness-focused illustrations exploring movement, strength, anatomy, and energy. The project was an opportunity to study dynamic poses and create visuals that communicate motivation, discipline, and physical performance.",
        tech: ["Adobe Illustrator", "Fitness Illustration", "Anatomy Study", "Dynamic Composition"],
        link: "#",
        images: [
            "/images/gym.png",
            "/images/gym1.png",
            "/images/gym2.png"
        ]
    },
    {
        id: 9,
        title: "Minister 3riple E",
        category: "Web Development",
        description: "A personal brand and music ministry website built from the ground up for Minister 3riple E. The platform provides a central place for visitors to learn about the artist, access music releases, stay updated on events, and engage with the ministry's content through a modern and accessible digital experience.",
        tech: ["HTML", "CSS", "JavaScript", "Bootstrap", "Personal Branding", "Responsive Design"],
        link: "#",
        images: [
            "/images/3ripleE.png",
            "/images/3ripleE1.png",
            "/images/3ripleE2.png"
        ]
    },
    {
        id: 10,
        title: "Coloring Books",
        category: "Digital Illustration",
        description: "A collection of children's coloring book illustrations designed with clean line work, clear shapes, and age-appropriate visual complexity. The illustrations were created to encourage creativity while remaining easy and enjoyable for children to color.",
        tech: ["Adobe Illustrator", "Children's Illustration", "Line Art", "Print Design"],
        link: "#",
        images: [
            "/images/color.png",
            "/images/color1.png",
            "/images/color2.png"
        ]
    },
    {
        id: 11,
        title: "Truth Citadel Bible College",
        category: "Web Development",
        description: "A theology-focused E-learning platform designed to support students, instructors, and administrators within a single system. Beyond redesigning the public-facing website, I developed the learning portal with features such as course enrollment, lesson management, assignments, assessments, examinations, progress tracking, instructor tools, and administrative controls to support the institution's educational activities.",
        tech: ["E-Learning Platform", "Student Portal", "Admin Dashboard", "Course Management", "Responsive Design"],
        link: "#",
        images: [
            "/images/tcbc.PNG",
            "/images/tcbc1.PNG",
            "/images/tcbc2.PNG"
        ]
    }
];

export default function Portfolio() {
    const [isNavOpen, setIsNavOpen] = useState(false);
    const [activeFilter, setActiveFilter] = useState("All");
    const [visibleCount, setVisibleCount] = useState(4);

    useEffect(() => {
        AOS.init({
            duration: 800,
            easing: "ease-out-cubic",
            once: false,
            offset: 50,
        });
        setTimeout(() => {
            AOS.refresh();
        }, 500);
    }, []);

    const filters = ["All", "Web Development", "UI/UX Design", "Digital Illustration"];

    const handleFilterChange = (filter: string) => {
        setActiveFilter(filter);
        setVisibleCount(4);
    };

    const filteredProjects = activeFilter === "All" ? projects : projects.filter(p => p.category === activeFilter);
    const displayedProjects = filteredProjects.slice(0, visibleCount);
    const isShowingAll = visibleCount >= filteredProjects.length;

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
                            <Link href="/about" className="text-[#7A6960] hover:text-[#4A3623] transition-colors">
                                About
                            </Link>
                            <Link href="/contact" className="text-[#7A6960] hover:text-[#4A3623] transition-colors">
                                Contact
                            </Link>

                            {/* Outlined Active State for Portfolio */}
                            <div className="relative group">
                                <Link href="/portfolio" className="relative bg-transparent border-2 border-[#4A3623] text-[#4A3623] px-7 py-2 rounded-full text-sm font-bold flex items-center gap-2 cursor-default">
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
                                <Link href="/about" onClick={() => setIsNavOpen(false)} className="text-[#7A6960] font-medium text-lg hover:text-[#4A3623] transition-colors">
                                    About
                                </Link>

                                {/* Outlined Active State for Mobile */}
                                <Link href="/portfolio" onClick={() => setIsNavOpen(false)} className="bg-transparent border-2 border-[#4A3623] text-[#4A3623] px-6 py-3 rounded-xl text-center font-bold flex items-center justify-center gap-2">
                                    Portfolio <ArrowRight size={18} />
                                </Link>

                                <Link href="/contact" onClick={() => setIsNavOpen(false)} className="text-[#7A6960] font-medium text-lg hover:text-[#4A3623] transition-colors">
                                    Contact
                                </Link>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>
            </div>

            {/* 1. Hero Section (Sleek Ambient Portfolio Hero) */}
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

                    <div className="flex flex-col items-start text-left justify-center w-full max-w-xl relative z-20">
                        <motion.span initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, ease: "easeOut" }} className="text-xs tracking-widest uppercase font-semibold text-[#7A6960] mb-6">Portfolio</motion.span>
                        <motion.h1 initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, ease: "easeOut" }} className="text-4xl md:text-5xl lg:text-[3.5rem] xl:text-[4rem] font-bold tracking-tighter text-[#4A3623] leading-[1.1] w-full">
                            Projects I've Designed and Built.
                        </motion.h1>
                        <motion.p initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, ease: "easeOut", delay: 0.15 }} className="mt-6 text-lg text-[#7A6960] max-w-md font-light leading-relaxed">
                            A collection of websites, applications, designs, and illustrations that showcase how I approach problem-solving, user experience, and visual storytelling.
                        </motion.p>
                        <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.8, ease: "easeOut", delay: 0.3 }} className="mt-8">
                            <Magnetic>
                                <Link href="#gallery" className="inline-flex items-center gap-3 bg-[#4A3623] text-[#FAF9F6] px-8 py-4 rounded-full text-sm font-medium hover:scale-105 transition-transform shadow-lg shadow-[#4A3623]/20">
                                    Explore Projects <ArrowRight size={16} />
                                </Link>
                            </Magnetic>
                        </motion.div>
                    </div>

                    <div className="hidden lg:flex relative h-[50vh] max-h-[450px] w-full justify-center items-center mt-10 lg:mt-0">
                        <div className="relative w-full max-w-[320px] aspect-[4/5] flex items-center justify-center">

                            <motion.div
                                style={{ willChange: "transform" }}
                                animate={{ y: [0, -8, 0] }}
                                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
                                className="absolute top-4 right-2 w-[85%] h-[80%] bg-[#E8DCC8]/30 backdrop-blur-sm rounded-3xl border border-[#4A3623]/5 z-0"
                            />

                            <motion.div
                                style={{ willChange: "transform" }}
                                animate={{ y: [0, -12, 0] }}
                                transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                                className="absolute top-8 right-6 w-[90%] h-[85%] bg-white/40 backdrop-blur-md rounded-3xl border border-[#4A3623]/5 shadow-sm z-10"
                            />

                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 1, ease: "easeOut" }}
                                className="absolute w-full h-[90%] bottom-0 left-0 bg-white/80 backdrop-blur-xl rounded-3xl border border-[#4A3623]/10 shadow-2xl p-5 flex flex-col overflow-hidden z-20"
                            >
                                <div className="flex justify-between items-center border-b border-[#4A3623]/5 pb-3 mb-4">
                                    <div className="flex gap-1.5">
                                        <div className="w-2.5 h-2.5 rounded-full bg-[#4A3623]/20"></div>
                                        <div className="w-2.5 h-2.5 rounded-full bg-[#4A3623]/20"></div>
                                        <div className="w-2.5 h-2.5 rounded-full bg-[#4A3623]/20"></div>
                                    </div>
                                    <div className="h-1.5 w-12 bg-[#4A3623]/10 rounded-full"></div>
                                </div>

                                <div className="w-full h-32 bg-gradient-to-br from-[#E8DCC8]/60 to-[#D5C3AE]/30 rounded-2xl mb-5 overflow-hidden relative border border-[#4A3623]/5">
                                    <motion.div
                                        style={{ willChange: "transform" }}
                                        animate={{ x: ["-150%", "250%"] }}
                                        transition={{ duration: 3.5, repeat: Infinity, ease: "linear", delay: 1 }}
                                        className="absolute inset-0 w-1/2 h-full bg-gradient-to-r from-transparent via-white/50 to-transparent skew-x-12"
                                    />
                                </div>

                                <div className="space-y-3">
                                    <div className="h-3 w-2/3 bg-[#4A3623]/20 rounded-full"></div>
                                    <div className="h-1.5 w-full bg-[#4A3623]/10 rounded-full"></div>
                                    <div className="h-1.5 w-4/5 bg-[#4A3623]/10 rounded-full"></div>
                                </div>

                                <div className="mt-auto flex justify-between items-center pt-4 border-t border-[#4A3623]/5">
                                    <div className="flex gap-2">
                                        <div className="w-6 h-6 rounded-md bg-[#4A3623]/5 flex items-center justify-center">
                                            <Layers size={12} className="text-[#4A3623]/50" />
                                        </div>
                                    </div>
                                    <div className="px-4 py-1.5 bg-[#4A3623] rounded-full text-[#FAF9F6] text-[9px] font-bold tracking-widest uppercase shadow-sm">
                                        Deploy
                                    </div>
                                </div>
                            </motion.div>
                        </div>

                        <motion.div style={{ willChange: "transform" }} animate={{ y: [10, -10, 10] }} transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }} className="absolute top-4 lg:top-8 left-0 lg:-left-4 w-12 h-12 lg:w-16 lg:h-16 bg-[#4A3623] rounded-2xl shadow-xl flex items-center justify-center text-[#FAF9F6] border border-[#4A3623] z-30">
                            <Layout size={20} strokeWidth={1.5} />
                        </motion.div>
                        <motion.div style={{ willChange: "transform" }} animate={{ y: [-15, 15, -15] }} transition={{ duration: 7, repeat: Infinity, ease: "easeInOut", delay: 1 }} className="absolute bottom-4 lg:bottom-10 left-6 lg:left-12 w-10 h-10 lg:w-14 lg:h-14 bg-white border border-[#4A3623]/10 rounded-full shadow-lg flex items-center justify-center text-[#4A3623] z-30">
                            <Sparkles size={18} strokeWidth={1.5} />
                        </motion.div>
                        <motion.div style={{ willChange: "transform" }} animate={{ rotate: [0, 10, 0] }} transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 0.5 }} className="absolute top-1/2 -right-2 lg:-right-6 -translate-y-1/2 w-12 h-12 lg:w-16 lg:h-16 bg-[#E8DCC8] border border-[#4A3623]/10 rounded-2xl shadow-xl flex items-center justify-center text-[#4A3623] z-30">
                            <MonitorSmartphone size={20} strokeWidth={1.5} />
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* 2. Portfolio Gallery */}
            <section id="gallery" className="py-24 px-6 md:px-12 lg:px-24 max-w-7xl mx-auto w-full">

                {/* Sleek Filter Bar */}
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-16 gap-6" data-aos="fade-up">
                    <div className="flex items-center gap-2 text-[#4A3623] font-semibold">
                        <Filter size={20} />
                        <span>Filter Projects</span>
                    </div>
                    <div className="flex flex-wrap gap-2">
                        {filters.map(filter => (
                            <button
                                key={filter}
                                onClick={() => handleFilterChange(filter)}
                                className={`px-5 py-2.5 rounded-full text-sm font-medium transition-all duration-300 ${activeFilter === filter
                                    ? "bg-[#4A3623] text-[#FAF9F6] shadow-md"
                                    : "bg-white border border-[#4A3623]/10 text-[#7A6960] hover:border-[#4A3623]/40"
                                    }`}
                            >
                                {filter}
                            </button>
                        ))}
                    </div>
                </div>

                {/* Dynamic Content Grid */}
                <div className="flex flex-col gap-32 md:gap-40">
                    <AnimatePresence mode="popLayout">
                        {displayedProjects.map((project, index) => {
                            const isEven = index % 2 === 0;
                            const isIllustration = project.category === "Digital Illustration";
                            const showLiveLink = ["AI Career Planner", "Marrow Cards", "Jireh Expert Edge"].includes(project.title);

                            return (
                                <motion.div
                                    key={project.id}
                                    initial={{ opacity: 0, y: 40 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, y: -40 }}
                                    transition={{ duration: 0.6, ease: "easeOut" }}
                                    className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center"
                                >
                                    {/* Image Container */}
                                    <div className={`lg:col-span-7 w-full ${isEven ? 'order-2 lg:order-1' : 'order-2 lg:order-2'}`}>
                                        <ImageSlider images={project.images} altPrefix={`${project.title} Showcase`} isIllustration={isIllustration} />
                                    </div>

                                    {/* Text Container */}
                                    <div className={`lg:col-span-5 ${isEven ? 'order-1 lg:order-2' : 'order-1 lg:order-1'}`}>
                                        <span className="text-xs font-bold tracking-widest uppercase text-[#4A3623]/50 block mb-4">
                                            {project.category}
                                        </span>
                                        <h3 className="font-bold text-3xl md:text-4xl text-[#4A3623] mb-6">{project.title}</h3>
                                        <p className="text-lg text-[#7A6960] font-light mb-8 leading-relaxed">
                                            {project.description}
                                        </p>
                                        <div className="flex flex-wrap gap-2 mb-10">
                                            {project.tech.map(tech => (
                                                <span key={tech} className="text-xs px-4 py-2 bg-white border border-[#4A3623]/10 rounded-full text-[#4A3623] font-medium">
                                                    {tech}
                                                </span>
                                            ))}
                                        </div>

                                        {/* Conditionally Rendered Live Link */}
                                        {showLiveLink && (
                                            <Magnetic>
                                                <a href={project.link} target={project.link !== "#" ? "_blank" : "_self"} rel="noopener noreferrer" className="inline-flex items-center gap-2 text-[#4A3623] font-bold hover:gap-4 transition-all">
                                                    View Live Project <ArrowUpRight className="w-5 h-5" />
                                                </a>
                                            </Magnetic>
                                        )}

                                    </div>
                                </motion.div>
                            );
                        })}
                    </AnimatePresence>
                </div>

                {/* Load More / Show Less Button */}
                {filteredProjects.length > 4 && (
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="flex justify-center mt-32"
                    >
                        <Magnetic>
                            <button
                                onClick={() => {
                                    if (isShowingAll) {
                                        setVisibleCount(4);
                                        setTimeout(() => {
                                            document.getElementById('gallery')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                                        }, 50);
                                    } else {
                                        setVisibleCount(prev => prev + 4);
                                    }
                                }}
                                className="inline-flex items-center gap-2 bg-transparent border-2 border-[#4A3623] text-[#4A3623] px-10 py-4 rounded-full text-sm font-bold hover:bg-[#4A3623] hover:text-[#FAF9F6] transition-all"
                            >
                                {isShowingAll ? (
                                    <>Show Less <ChevronUp size={18} /></>
                                ) : (
                                    <>Load More Projects <ChevronDown size={18} /></>
                                )}
                            </button>
                        </Magnetic>
                    </motion.div>
                )}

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
                        Let's turn an idea into something real.
                    </h2>
                    <p className="text-[#FAF9F6]/80 font-light text-lg mb-10 leading-relaxed">
                        Whether you're building a website, launching a product, designing a user experience, or looking for custom illustrations, I'd love to hear about your project and see how I can help.
                    </p>
                    <div className="flex flex-wrap justify-center gap-4">
                        <Magnetic>
                            <Link href="/contact" className="inline-flex items-center gap-3 bg-[#FAF9F6] text-[#4A3623] px-8 py-4 rounded-full text-sm font-bold hover:scale-105 transition-transform shadow-xl">
                                Get In Touch <ArrowUpRight className="w-4 h-4" />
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

            {/* Dark Footer with Icons */}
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