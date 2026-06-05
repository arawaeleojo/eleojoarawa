"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { 
    ArrowUpRight, Menu, X, ArrowRight, Mail, Globe, BookOpen, CheckCircle2,
    Compass, Cpu, Pencil, Code, Layers, Sparkles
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

export default function Contact() {
    const [isNavOpen, setIsNavOpen] = useState(false);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [isSuccess, setIsSuccess] = useState(false);
    const [formState, setFormState] = useState({
        name: "",
        email: "",
        message: ""
    });

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsSubmitting(true);

        try {
            const response = await fetch("https://formspree.io/f/mbdzyeyl", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    "Accept": "application/json"
                },
                body: JSON.stringify(formState)
            });

            if (response.ok) {
                setIsSuccess(true);
                setFormState({ name: "", email: "", message: "" });
                setTimeout(() => setIsSuccess(false), 6000);
            } else {
                alert("There was a problem submitting your form. Please try again.");
            }
        } catch (error) {
            alert("There was a problem submitting your form. Please check your connection.");
        } finally {
            setIsSubmitting(false);
        }
    };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        setFormState({
            ...formState,
            [e.target.name]: e.target.value
        });
    };

    return (
        <main className="bg-[#FAF9F6] selection:bg-[#4A3623] selection:text-[#FAF9F6] overflow-x-hidden min-h-screen flex flex-col relative">

            {/* Dynamic Warm Gradient Background (Global for this page) */}
            <div className="absolute inset-0 z-0 bg-gradient-to-br from-[#FAF9F6] via-[#E8DCC8] to-[#D5C3AE] pointer-events-none fixed">
                <motion.div
                    animate={{ x: [0, 50, 0], y: [0, -50, 0] }}
                    transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
                    className="absolute -top-[10%] -right-[10%] w-[600px] h-[600px] bg-[#4A3623]/10 rounded-full blur-[120px]"
                />
                <motion.div
                    animate={{ x: [0, -60, 0], y: [0, 40, 0] }}
                    transition={{ duration: 18, repeat: Infinity, ease: "linear" }}
                    className="absolute bottom-[10%] -left-[10%] w-[500px] h-[500px] bg-[#7A6960]/15 rounded-full blur-[100px]"
                />
            </div>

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
                            <Link href="/contact" className="text-[#4A3623] relative after:absolute after:-bottom-1 after:left-0 after:w-full after:h-[2px] after:bg-[#4A3623]">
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
                                <Link href="/about" onClick={() => setIsNavOpen(false)} className="text-[#7A6960] font-medium text-lg hover:text-[#4A3623] transition-colors">
                                    About
                                </Link>
                                <Link href="/portfolio" onClick={() => setIsNavOpen(false)} className="text-[#7A6960] font-medium text-lg hover:text-[#4A3623] transition-colors">
                                    Portfolio
                                </Link>
                                <Link href="/contact" onClick={() => setIsNavOpen(false)} className="bg-[#4A3623] text-[#FAF9F6] px-6 py-3 rounded-xl text-center font-semibold flex items-center justify-center gap-2">
                                    Contact <ArrowRight size={18} />
                                </Link>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>
            </div>

            {/* Main Contact Section */}
            <section className="relative z-10 w-full max-w-7xl mx-auto px-6 md:px-12 lg:px-24 pt-40 pb-24 flex-grow flex items-center">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-24 w-full">

                    {/* Left Column: Messaging & Info */}
                    <div className="lg:col-span-5 flex flex-col justify-center">
                        <motion.span
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8, ease: "easeOut" }}
                            className="text-xs tracking-widest uppercase font-semibold text-[#7A6960] mb-6"
                        >
                            Get In Touch
                        </motion.span>

                        <motion.h1
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8, ease: "easeOut", delay: 0.1 }}
                            className="text-5xl md:text-6xl font-bold tracking-tighter text-[#4A3623] leading-[1.05] mb-8"
                        >
                            Let's talk about your idea.
                        </motion.h1>

                        <motion.p
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
                            className="text-lg text-[#7A6960] font-light leading-relaxed mb-12"
                        >
                            Whether you're looking for a developer, designer, illustrator, or creative collaborator, I'd love to hear about what you're working on and see how I can help.
                        </motion.p>

                        <motion.div
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8, ease: "easeOut", delay: 0.3 }}
                            className="space-y-8"
                        >
                            <div className="flex items-start gap-4">
                                <div className="w-10 h-10 rounded-full bg-white/50 border border-[#4A3623]/10 flex items-center justify-center text-[#4A3623] shrink-0">
                                    <Mail size={18} />
                                </div>
                                <div>
                                    <h4 className="text-sm font-bold text-[#4A3623] uppercase tracking-wider mb-1">Email</h4>
                                    <a href="mailto:arawaeleojo@gmail.com" className="text-[#7A6960] hover:text-[#4A3623] transition-colors font-medium text-lg">arawaeleojo@gmail.com</a>
                                </div>
                            </div>

                            <div className="flex items-start gap-4">
                                <div className="w-10 h-10 rounded-full bg-white/50 border border-[#4A3623]/10 flex items-center justify-center text-[#4A3623] shrink-0">
                                    <Globe size={18} />
                                </div>
                                <div>
                                    <h4 className="text-sm font-bold text-[#4A3623] uppercase tracking-wider mb-3">Find Me Online</h4>
                                    <div className="flex flex-row items-center gap-6 mt-1">
                                        <a href="https://www.linkedin.com/in/eleojo-arawa-495aaa250" target="_blank" rel="noopener noreferrer" className="text-[#7A6960] hover:text-[#4A3623] transition-colors hover:scale-110 transform duration-200" aria-label="LinkedIn">
                                            <LinkedinIcon size={22} />
                                        </a>
                                        <a href="https://github.com/arawaeleojo" target="_blank" rel="noopener noreferrer" className="text-[#7A6960] hover:text-[#4A3623] transition-colors hover:scale-110 transform duration-200" aria-label="GitHub">
                                            <GithubIcon size={22} />
                                        </a>
                                        <a href="https://www.behance.net/arawaeleojo" target="_blank" rel="noopener noreferrer" className="text-[#7A6960] hover:text-[#4A3623] transition-colors hover:scale-110 transform duration-200" aria-label="Behance">
                                            <BehanceIcon size={22} />
                                        </a>
                                        <a href="https://eleojoarawa.substack.com/" target="_blank" rel="noopener noreferrer" className="text-[#7A6960] hover:text-[#4A3623] transition-colors hover:scale-110 transform duration-200" aria-label="Substack">
                                            <BookOpen size={22} />
                                        </a>
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    </div>

                    {/* Right Column: Ultra-Sleek Contact Form */}
                    <motion.div
                        initial={{ opacity: 0, x: 40 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8, ease: "easeOut", delay: 0.4 }}
                        className="lg:col-span-7 bg-[#FAF9F6]/60 backdrop-blur-xl border border-[#4A3623]/5 p-8 md:p-14 rounded-[2rem]"
                    >
                        <form onSubmit={handleSubmit} className="flex flex-col gap-10">

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                                <div className="flex flex-col gap-1 group relative">
                                    <label htmlFor="name" className="text-[11px] font-bold text-[#7A6960] uppercase tracking-widest transition-colors group-focus-within:text-[#4A3623]">Your Name</label>
                                    <input
                                        type="text"
                                        id="name"
                                        name="name"
                                        value={formState.name}
                                        onChange={handleChange}
                                        required
                                        placeholder="Enter your full name"
                                        className="w-full bg-transparent border-b border-[#4A3623]/20 pb-2 pt-1 text-lg text-[#4A3623] placeholder:text-[#4A3623]/30 focus:outline-none focus:border-[#4A3623] transition-all duration-300"
                                    />
                                </div>

                                <div className="flex flex-col gap-1 group relative">
                                    <label htmlFor="email" className="text-[11px] font-bold text-[#7A6960] uppercase tracking-widest transition-colors group-focus-within:text-[#4A3623]">Email Address</label>
                                    <input
                                        type="email"
                                        id="email"
                                        name="email"
                                        value={formState.email}
                                        onChange={handleChange}
                                        required
                                        placeholder="Enter your email address"
                                        className="w-full bg-transparent border-b border-[#4A3623]/20 pb-2 pt-1 text-lg text-[#4A3623] placeholder:text-[#4A3623]/30 focus:outline-none focus:border-[#4A3623] transition-all duration-300"
                                    />
                                </div>
                            </div>

                            <div className="flex flex-col gap-1 group relative">
                                <label htmlFor="message" className="text-[11px] font-bold text-[#7A6960] uppercase tracking-widest transition-colors group-focus-within:text-[#4A3623]">Your Message</label>
                                <textarea
                                    id="message"
                                    name="message"
                                    value={formState.message}
                                    onChange={handleChange}
                                    required
                                    rows={4}
                                    placeholder="Tell me about your goals, timelines, and the specific problem you are trying to solve."
                                    className="w-full bg-transparent border-b border-[#4A3623]/20 pb-2 pt-2 text-lg text-[#4A3623] placeholder:text-[#4A3623]/30 focus:outline-none focus:border-[#4A3623] transition-all duration-300 resize-none leading-relaxed"
                                ></textarea>
                            </div>

                            <div className="pt-2 flex flex-col sm:flex-row items-center gap-6">
                                <Magnetic>
                                    <button 
                                        type="submit" 
                                        disabled={isSubmitting}
                                        className="inline-flex items-center gap-3 bg-[#4A3623] text-[#FAF9F6] px-10 py-4 rounded-full text-sm font-bold hover:scale-105 transition-transform shadow-md w-full sm:w-auto justify-center disabled:opacity-70 disabled:hover:scale-100"
                                    >
                                        {isSubmitting ? "Sending..." : (
                                            <>Send Message <ArrowUpRight className="w-4 h-4" /></>
                                        )}
                                    </button>
                                </Magnetic>

                                <AnimatePresence>
                                    {isSuccess && (
                                        <motion.div 
                                            initial={{ opacity: 0, x: -10 }}
                                            animate={{ opacity: 1, x: 0 }}
                                            exit={{ opacity: 0 }}
                                            className="flex items-center gap-2 text-green-700 font-medium text-sm bg-green-50 px-4 py-2 rounded-full"
                                        >
                                            <CheckCircle2 size={16} />
                                            Thanks! I'll get back to you soon.
                                        </motion.div>
                                    )}
                                </AnimatePresence>
                            </div>

                        </form>
                    </motion.div>

                </div>
            </section>

            {/* The Dispatch (Newsletter Block with Subtle Doodles) */}
            <section className="py-24 md:py-32 px-6 md:px-12 bg-[#FAF9F6]">
                <div className="max-w-6xl mx-auto bg-[#4A3623] rounded-[2.5rem] p-12 md:p-24 relative overflow-hidden shadow-2xl">
                    
                    <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-white/5 rounded-full blur-[100px] -translate-y-1/2 translate-x-1/3"></div>

                    {/* Fully Integrated Floating Doodles */}
                    <div className="absolute inset-0 overflow-hidden pointer-events-none flex items-center justify-center text-[#FAF9F6]">
                        <Compass className="absolute top-[10%] left-[10%] w-32 h-32 opacity-[0.03] animate-[spin_40s_linear_infinite]" strokeWidth={0.5} />
                        <Cpu className="absolute top-[20%] right-[15%] w-48 h-48 opacity-[0.03] animate-[spin_50s_linear_infinite_reverse]" strokeWidth={0.5} />
                        <Pencil className="absolute bottom-[15%] left-[20%] w-24 h-24 opacity-[0.04] animate-pulse" strokeWidth={1} />
                        <Code className="absolute bottom-[25%] right-[10%] w-40 h-40 opacity-[0.03] animate-[spin_60s_linear_infinite]" strokeWidth={0.5} />
                        <Layers className="absolute top-[40%] left-[5%] w-20 h-20 opacity-[0.04] animate-bounce" strokeWidth={1} />
                        <Sparkles className="absolute top-[15%] left-[40%] w-16 h-16 opacity-[0.04] animate-pulse" strokeWidth={1} />
                    </div>

                    <div className="relative z-10 flex flex-col items-center text-center">
                        <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-[#FAF9F6] mb-6 drop-shadow-md">
                            Join my Newsletter.
                        </h2>
                        <p className="text-[#FAF9F6]/80 font-light text-lg mb-10 max-w-2xl leading-relaxed">
                            I write about the things I'm learning, the projects I'm building, lessons from design and development, and the ideas that keep me curious.
                        </p>
                        <Magnetic>
                            <a href="https://eleojoarawa.substack.com/" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-3 bg-[#FAF9F6] text-[#4A3623] px-10 py-5 rounded-full text-base font-bold hover:scale-105 transition-transform shadow-xl">
                                Subscribe on Substack <ArrowUpRight className="w-5 h-5" />
                            </a>
                        </Magnetic>
                    </div>
                </div>
            </section>

            {/* Dark Epilogue (Footer with Icons) */}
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