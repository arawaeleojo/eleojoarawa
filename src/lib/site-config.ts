import type { NavLink } from "@/types/navigation";

interface SiteConfig {
    name: string;
    title: string;
    description: string;

    navLinks: NavLink[];
}

export const siteConfig: SiteConfig = {
    name: "Eleojo Arawa",

    title: "AI-Integrated Developer & Digital Systems Designer",

    description:
        "Building intelligent digital systems, AI-integrated platforms, and modern web experiences with clarity and purpose.",

    navLinks: [
        {
            label: "Home",
            href: "/",
        },
        {
            label: "Projects",
            href: "/projects",
        },
        {
            label: "Services",
            href: "/services",
        },
        {
            label: "About",
            href: "/about",
        },
        {
            label: "Let's Connect",
            href: "/contact",
        },
    ],
};