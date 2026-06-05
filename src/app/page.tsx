"use client";

import { useEffect, useState } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowUpRight, Code, Layout, Paintbrush, ArrowRight, Menu, X,
  Layers, MonitorSmartphone, Compass, Cpu, Pencil, Sparkles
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

// --- Reusable Sliding Image Component (Elegant Fade + Uncropped Option) ---
const ImageSlider = ({
  images,
  altPrefix,
  useAnchor = false,
  objectFit = "cover"
}: {
  images: string[],
  altPrefix: string,
  useAnchor?: boolean,
  objectFit?: "cover" | "contain"
}) => {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % images.length);
    }, 4500);
    return () => clearInterval(timer);
  }, [images.length]);

  return (
    <div className="relative w-full h-full overflow-hidden rounded-[2rem] shadow-2xl group bg-[#FAF9F6]/50 border border-[#4A3623]/10">

      {/* Invisible anchor strictly used to prevent cropping in Web Projects */}
      {useAnchor && (
        <img
          src={images[0]}
          alt="Structural Anchor"
          className="w-full h-auto opacity-0 pointer-events-none block"
        />
      )}

      {/* Restored Elegant Fade & Wait Transition */}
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
            className={`object-${objectFit} ${objectFit === "cover" ? "object-center" : "object-top"} group-hover:scale-[1.02] transition-transform duration-700`}
          />
        </motion.div>
      </AnimatePresence>
    </div>
  );
};

// --- Fun Chat FAQ Data ---
const faqs = [
  {
    q: "So, what exactly does Eleojo do?",
    a: ["Builds websites and web applications.", "Designs user-friendly digital experiences.", "Creates illustrations and visual assets."]
  },
  {
    q: "Are you taking on new opportunities?",
    a: ["Open to freelance and collaborative projects.", "Available for remote opportunities.", "Always interested in meaningful work."]
  },
  {
    q: "What drives your work?",
    a: ["Curiosity and continuous learning.", "Solving real problems.", "Creating things people enjoy using."]
  }
];

// --- Main Page Component ---
export default function Home() {
  const [isNavOpen, setIsNavOpen] = useState(false);
  const [faqIndex, setFaqIndex] = useState(0);

  // Initialize AOS and Chat Loop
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

    const faqTimer = setInterval(() => {
      setFaqIndex((prev) => (prev + 1) % faqs.length);
    }, 8000);

    return () => clearInterval(faqTimer);
  }, []);

  return (
    <main className="bg-[#FAF9F6] selection:bg-[#4A3623] selection:text-[#FAF9F6] overflow-x-hidden">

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
              <Link href="/" className="text-[#4A3623] relative after:absolute after:-bottom-1 after:left-0 after:w-full after:h-[2px] after:bg-[#4A3623]">
                Home
              </Link>
              <Link href="/about" className="text-[#7A6960] hover:text-[#4A3623] transition-colors">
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
                <Link href="/" onClick={() => setIsNavOpen(false)} className="text-[#4A3623] font-medium text-lg">
                  Home
                </Link>
                <Link href="/about" onClick={() => setIsNavOpen(false)} className="text-[#7A6960] font-medium text-lg hover:text-[#4A3623] transition-colors">
                  About
                </Link>
                <Link href="/portfolio" onClick={() => setIsNavOpen(false)} className="bg-[#4A3623] text-[#FAF9F6] px-6 py-3 rounded-xl text-center font-semibold flex items-center justify-center gap-2">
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

      {/* 1. The Prologue (Sleek Ambient Hero Section) */}
      <section className="relative w-full flex items-center overflow-hidden bg-[#FAF9F6] min-h-[100dvh] pt-32 pb-20 lg:pt-20 lg:pb-0">

        {/* Highly Optimized Soft Noise Texture */}
        <div
          className="absolute inset-0 z-[1] opacity-[0.03] pointer-events-none"
          style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg viewBox=%220 0 200 200%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cfilter id=%22noiseFilter%22%3E%3CfeTurbulence type=%22fractalNoise%22 baseFrequency=%220.8%22 numOctaves=%222%22 stitchTiles=%22stitch%22/%3E%3C/filter%3E%3Crect width=%22100%25%22 height=%22100%25%22 filter=%22url(%23noiseFilter)%22/%3E%3C/svg%3E")' }}
        ></div>

        {/* GPU-Accelerated Breathing Gradients */}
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

        {/* Responsive Grid */}
        <div className="relative z-10 w-full max-w-7xl mx-auto px-6 md:px-12 lg:px-24 flex flex-col lg:grid lg:grid-cols-2 gap-12 lg:gap-12 items-center h-full">

          {/* Left Text Container */}
          <div className="flex flex-col items-start text-left justify-center w-full max-w-xl relative z-20">
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="text-4xl md:text-5xl lg:text-[3.5rem] xl:text-[4rem] font-bold tracking-tighter text-[#4A3623] leading-[1.1] w-full"
            >
              Building Digital Experiences That People Enjoy Using.
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: "easeOut", delay: 0.15 }}
              className="mt-6 text-lg text-[#7A6960] max-w-md font-light leading-relaxed"
            >
              I'm Eleojo Arawa — a developer, designer, and illustrator. I create websites, interfaces, and visual experiences that are simple to use, visually engaging, and built with purpose.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, ease: "easeOut", delay: 0.3 }}
              className="mt-8"
            >
              <Magnetic>
                <Link href="/portfolio" className="inline-flex items-center gap-3 bg-[#4A3623] text-[#FAF9F6] px-8 py-4 rounded-full text-sm font-medium hover:scale-105 transition-transform shadow-lg shadow-[#4A3623]/20">
                  View Selected Works <ArrowRight className="w-4 h-4" />
                </Link>
              </Magnetic>
            </motion.div>
          </div>

          {/* Right Graphic Container */}
          <div className="relative h-[40vh] min-h-[300px] lg:h-[50vh] lg:max-h-[450px] w-full flex justify-center items-center mt-10 lg:mt-0">

            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1, ease: "easeOut", delay: 0.2 }}
              className="relative w-full max-w-[320px] lg:max-w-[360px] aspect-[4/3] bg-white/70 backdrop-blur-2xl border border-[#4A3623]/10 rounded-3xl shadow-2xl p-5 flex flex-col overflow-hidden z-10"
            >
              <div className="flex gap-2 items-center border-b border-[#4A3623]/5 pb-3">
                <div className="w-3 h-3 rounded-full bg-[#4A3623]/20"></div>
                <div className="w-3 h-3 rounded-full bg-[#4A3623]/20"></div>
                <div className="w-3 h-3 rounded-full bg-[#4A3623]/20"></div>
              </div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={faqIndex}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0, transition: { duration: 0.5 } }}
                  className="flex-1 flex flex-col justify-center gap-4 py-4 w-full px-1"
                >
                  <motion.div
                    initial={{ opacity: 0, y: 10, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    transition={{ duration: 0.5, ease: "easeOut" }}
                    className="self-start bg-white border border-[#4A3623]/10 text-[#4A3623] text-[10px] sm:text-[11px] xl:text-xs font-medium px-4 py-2.5 rounded-2xl rounded-bl-sm shadow-sm max-w-[85%]"
                  >
                    {faqs[faqIndex].q}
                  </motion.div>

                  <motion.div
                    initial={{ opacity: 0, display: "flex" }}
                    animate={{ opacity: [0, 1, 1, 0], display: ["flex", "flex", "flex", "none"] }}
                    transition={{ duration: 2, times: [0, 0.2, 0.8, 1], delay: 0.6 }}
                    className="self-end bg-[#4A3623]/5 border border-[#4A3623]/10 px-4 py-3 rounded-2xl rounded-br-sm items-center gap-1.5 shadow-sm origin-bottom-right"
                  >
                    <motion.div animate={{ y: [0, -3, 0] }} transition={{ repeat: Infinity, duration: 0.6, delay: 0 }} className="w-1.5 h-1.5 bg-[#4A3623]/40 rounded-full" />
                    <motion.div animate={{ y: [0, -3, 0] }} transition={{ repeat: Infinity, duration: 0.6, delay: 0.2 }} className="w-1.5 h-1.5 bg-[#4A3623]/40 rounded-full" />
                    <motion.div animate={{ y: [0, -3, 0] }} transition={{ repeat: Infinity, duration: 0.6, delay: 0.4 }} className="w-1.5 h-1.5 bg-[#4A3623]/40 rounded-full" />
                  </motion.div>

                  <motion.div
                    initial={{ opacity: 0, y: 10, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    transition={{ duration: 0.5, delay: 2.6, ease: "easeOut" }}
                    className="self-end bg-[#4A3623] text-[#FAF9F6] text-[10px] sm:text-[11px] xl:text-xs leading-relaxed px-4 py-3 rounded-2xl rounded-br-sm shadow-md max-w-[95%]"
                  >
                    <ul className="space-y-1.5">
                      {faqs[faqIndex].a.map((item, i) => (
                        <li key={i} className="flex items-center gap-2"><span className="w-1 h-1 bg-[#FAF9F6]/50 rounded-full shrink-0"></span> {item}</li>
                      ))}
                    </ul>
                  </motion.div>

                </motion.div>
              </AnimatePresence>
            </motion.div>

            {/* Orbiting Discipline Nodes */}
            <motion.div
              style={{ willChange: "transform" }}
              animate={{ y: [10, -10, 10], x: [0, -5, 0] }}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
              className="absolute top-4 lg:top-8 left-0 lg:-left-4 w-12 h-12 lg:w-16 lg:h-16 bg-[#4A3623] rounded-2xl shadow-xl flex items-center justify-center text-[#FAF9F6] border border-[#4A3623] z-20"
            >
              <Code className="w-4 h-4 lg:w-6 lg:h-6" />
            </motion.div>

            <motion.div
              style={{ willChange: "transform" }}
              animate={{ y: [-15, 15, -15], x: [5, -5, 5] }}
              transition={{ duration: 7, repeat: Infinity, ease: "easeInOut", delay: 1 }}
              className="absolute bottom-4 lg:bottom-10 left-6 lg:left-12 w-10 h-10 lg:w-14 lg:h-14 bg-white border border-[#4A3623]/10 rounded-full shadow-lg flex items-center justify-center text-[#4A3623] z-20"
            >
              <Layout className="w-4 h-4 lg:w-5 lg:h-5" />
            </motion.div>

            <motion.div
              style={{ willChange: "transform" }}
              animate={{ y: [-10, 10, -10], rotate: [0, 10, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
              className="absolute top-1/2 -right-2 lg:-right-6 -translate-y-1/2 w-12 h-12 lg:w-16 lg:h-16 bg-[#E8DCC8] border border-[#4A3623]/10 rounded-2xl shadow-xl flex items-center justify-center text-[#4A3623] z-20"
            >
              <Paintbrush className="w-4 h-4 lg:w-6 lg:h-6" />
            </motion.div>

          </div>
        </div>
      </section>

      {/* 2. Brief About */}
      <section className="py-24 md:py-32 px-6 md:px-12 lg:px-24 max-w-7xl mx-auto overflow-hidden">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">

          {/* Maintained Exact Height & Object-Cover Constraint for Portrait */}
          <div className="lg:col-span-5 relative h-[400px] md:h-[500px]" data-aos="fade-right">
            <ImageSlider
              images={[
                "/images/Eleojo.jpg",
                "/images/Eleojo2.jpg",
                "/images/Eleojo3.jpeg"
              ]}
              altPrefix="Portrait of Eleojo Arawa"
              objectFit="cover"
              useAnchor={false}
            />
            <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-[#4A3623]/5 rounded-full -z-10 blur-2xl"></div>
          </div>

          <div className="lg:col-span-7 flex flex-col justify-center" data-aos="fade-left">
            <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-[#4A3623] mb-6">
              Creating Digital Experiences with People in Mind.
            </h2>
            <div className="space-y-6 text-[#7A6960] font-light leading-relaxed text-lg">
              <p>
                I'm a Computer Science student, web developer, UI/UX designer, illustrator, and writer. My work starts with understanding the people I'm building for and creating solutions that are both useful and enjoyable to use.
              </p>
              <p>
                Whether I'm developing a website, designing an interface, or creating an illustration, I focus on clarity, functionality, and thoughtful execution. Good design should feel natural, not complicated.
              </p>
            </div>
            <div className="mt-10">
              <Link href="/about" className="text-[#4A3623] font-semibold border-b border-[#4A3623] pb-1 hover:text-[#7A6960] hover:border-[#7A6960] transition-colors">
                Read the full story
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 3. The Craft */}
      <section className="py-24 md:py-32 px-6 md:px-12 lg:px-24 max-w-7xl mx-auto border-t border-[#4A3623]/10 overflow-hidden">
        <div className="mb-16 text-center max-w-3xl mx-auto" data-aos="fade-down">
          <h2 className="text-4xl font-bold tracking-tight text-[#4A3623]">Technical Capabilities</h2>
          <p className="text-[#7A6960] mt-4 text-lg">Bringing together development, design, and illustration to create digital products people can understand and enjoy.</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {[
            { icon: <MonitorSmartphone size={28} />, title: "Web Development", desc: "I build responsive websites and web applications using modern tools like React, Next.js, and TypeScript. My focus is on performance, usability, and maintainable code.", list: ['Frontend Architecture', 'API Integration', 'Performance Optimization'] },
            { icon: <Layers size={28} />, title: "UI/UX Design", desc: "I design user experiences that are easy to understand and enjoyable to use. From research and wireframes to high-fidelity designs, I focus on helping users achieve their goals with confidence.", list: ['User Research', 'Wireframing & Prototyping', 'Design Systems'] },
            { icon: <Paintbrush size={28} />, title: "Digital Illustration", desc: "I create illustrations that help brands communicate ideas, tell stories, and connect with people in a memorable way.", list: ['Brand Visuals', 'Custom Assets', 'Digital Artwork'] }
          ].map((service, i) => (
            <div key={i} className="group relative p-10 rounded-[2rem] bg-white border border-[#4A3623]/5 shadow-sm overflow-hidden" data-aos="fade-up" data-aos-delay={i * 100}>
              <motion.div
                className="absolute -right-10 -top-10 w-40 h-40 bg-[#4A3623]/5 rounded-full blur-2xl group-hover:bg-[#4A3623]/10 transition-colors"
              />
              <div className="relative z-10">
                <div className="w-14 h-14 rounded-2xl bg-[#FAF9F6] border border-[#4A3623]/10 flex items-center justify-center text-[#4A3623] mb-8 group-hover:scale-110 transition-transform duration-500">
                  {service.icon}
                </div>
                <h3 className="font-bold text-2xl mb-4 text-[#4A3623]">{service.title}</h3>
                <p className="text-[#7A6960] leading-relaxed font-light mb-6">
                  {service.desc}
                </p>
                <ul className="space-y-3">
                  {service.list.map((item, j) => (
                    <li key={j} className="flex items-center gap-3 text-sm text-[#4A3623] font-medium">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#4A3623]/40"></span> {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 4. Featured Works */}
      <section className="py-24 md:py-32 px-6 md:px-12 lg:px-24 max-w-7xl mx-auto border-t border-[#4A3623]/10 overflow-hidden">
        <h2 className="text-4xl font-bold tracking-tight text-[#4A3623] mb-20" data-aos="fade-up">Selected Works</h2>

        <div className="flex flex-col gap-32 md:gap-40">

          {/* Work 1: AI Career Planner */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            <div className="lg:col-span-7 order-2 lg:order-1 w-full" data-aos="fade-right">
              <ImageSlider
                images={[
                  "/images/aicareer.PNG",
                  "/images/aicareer1.PNG",
                  "/images/aicareer2.PNG"
                ]}
                altPrefix="AI Career Planner Showcase"
                useAnchor={true}
                objectFit="contain"
              />
            </div>
            <div className="lg:col-span-5 order-1 lg:order-2" data-aos="fade-left">
              <h3 className="font-bold text-3xl text-[#4A3623] mb-4">AI Career Planner</h3>
              <p className="text-lg text-[#7A6960] font-light mb-6 leading-relaxed">
                An AI-powered platform that helps users explore career paths, identify opportunities, and create clearer plans for professional growth.
              </p>
              <div className="flex flex-wrap gap-2 mb-8">
                {['Next.js', 'TypeScript', 'Tailwind CSS'].map(tech => (
                  <span key={tech} className="text-xs px-4 py-2 bg-[#4A3623]/5 rounded-full text-[#4A3623] font-medium">{tech}</span>
                ))}
              </div>
            </div>
          </div>

          {/* Work 2: Marrow Cards */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            <div className="lg:col-span-5" data-aos="fade-right">
              <h3 className="font-bold text-3xl text-[#4A3623] mb-4">Marrow Cards</h3>
              <p className="text-lg text-[#7A6960] font-light mb-6 leading-relaxed">
                  A reflective card-based web application designed to encourage personal growth, self-awareness, and meaningful daily engagement. Built as a Progressive Web App (PWA) for easy access across devices.
              </p>
              <div className="flex flex-wrap gap-2 mb-8">
                {['React', 'PWA Architecture', 'Framer Motion'].map(tech => (
                  <span key={tech} className="text-xs px-4 py-2 bg-[#4A3623]/5 rounded-full text-[#4A3623] font-medium">{tech}</span>
                ))}
              </div>
            </div>
            <div className="lg:col-span-7 w-full" data-aos="fade-left">
              <ImageSlider
                images={[
                  "/images/marrow.PNG",
                  "/images/marrow1.PNG",
                  "/images/marrow2.PNG"
                ]}
                altPrefix="Marrow Cards Showcase"
                useAnchor={true}
                objectFit="contain"
              />
            </div>
          </div>

          {/* Work 3: Gidigo (Mobile UI/UX) */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            <div className="lg:col-span-7 order-2 lg:order-1 w-full" data-aos="fade-right">
              <ImageSlider
                images={[
                  "/images/gidigo.PNG",
                  "/images/gidigo1.PNG",
                  "/images/gidigo3.PNG"
                ]}
                altPrefix="Gidigo Mobile App Interface"
                useAnchor={true}
                objectFit="contain"
              />
            </div>
            <div className="lg:col-span-5 order-1 lg:order-2" data-aos="fade-left">
              <h3 className="font-bold text-3xl text-[#4A3623] mb-4">Gidigo</h3>
              <p className="text-lg text-[#7A6960] font-light mb-6 leading-relaxed">
                A mobile app concept focused on creating a smooth user experience through clear navigation, thoughtful interactions, and a clean visual design system.
              </p>
              <div className="flex flex-wrap gap-2 mb-8">
                {['Figma', 'UI/UX Design', 'Prototyping'].map(tech => (
                  <span key={tech} className="text-xs px-4 py-2 bg-[#4A3623]/5 rounded-full text-[#4A3623] font-medium">{tech}</span>
                ))}
              </div>
            </div>
          </div>

          {/* Work 4: Fashion Illustration (Restored Cropped Frame) */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            <div className="lg:col-span-5" data-aos="fade-right">
              <h3 className="font-bold text-3xl text-[#4A3623] mb-4">Fashion Illustration</h3>
              <p className="text-lg text-[#7A6960] font-light mb-6 leading-relaxed">
                A collection of digital fashion illustrations exploring style, personality, and visual storytelling through character-driven artwork.
              </p>
              <div className="flex flex-wrap gap-2 mb-8">
                {['Digital Art', 'Illustration', 'Brand Visuals'].map(tech => (
                  <span key={tech} className="text-xs px-4 py-2 bg-[#4A3623]/5 rounded-full text-[#4A3623] font-medium">{tech}</span>
                ))}
              </div>
            </div>

            <div className="lg:col-span-7 w-full h-[350px] md:h-[450px] lg:h-[500px] relative" data-aos="fade-left">
              <ImageSlider
                images={[
                  "/images/fashion.png",
                  "/images/fashion1.png",
                  "/images/fashion2.png"
                ]}
                altPrefix="Fashion Illustration Art"
                useAnchor={false}
                objectFit="cover"
              />
            </div>
          </div>

        </div>

        <div className="mt-20 flex justify-center" data-aos="zoom-in">
          <Link href="/portfolio" className="inline-flex items-center gap-3 bg-transparent border-2 border-[#4A3623] text-[#4A3623] px-10 py-4 rounded-full text-sm font-bold hover:bg-[#4A3623] hover:text-[#FAF9F6] transition-all">
            View All Projects <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>

      {/* 5. The Dispatch (Updated Substack Block with Subtle Doodles) */}
      <section className="py-24 md:py-32 px-6 md:px-12 bg-[#FAF9F6]">
        <div className="max-w-6xl mx-auto bg-[#4A3623] rounded-[2.5rem] p-12 md:p-24 relative overflow-hidden shadow-2xl" data-aos="zoom-in">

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
              Follow along as I share lessons from building projects, learning new skills, exploring design, and growing as a developer and creative professional.
            </p>
            <Magnetic>
              <a href="https://eleojoarawa.substack.com/" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-3 bg-[#FAF9F6] text-[#4A3623] px-10 py-5 rounded-full text-base font-bold hover:scale-105 transition-transform shadow-xl">
                Subscribe on Substack <ArrowUpRight className="w-5 h-5" />
              </a>
            </Magnetic>
          </div>
        </div>
      </section>

      {/* 6. Dark Epilogue (Footer with Icons) */}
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