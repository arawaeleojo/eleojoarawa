import Link from "next/link";

import Container from "@/components/ui/Container";

import { siteConfig } from "@/lib/site-config";

export default function Navbar() {
    return (
        <header className="sticky top-0 z-50 border-b border-[var(--border)] bg-[rgba(245,239,231,0.75)] backdrop-blur-xl">
            <Container>
                <nav className="flex items-center justify-between py-6">
                    <Link href="/">
                        <span className="text-lg font-medium tracking-tight">
                            {siteConfig.name}
                        </span>
                    </Link>

                    <ul className="hidden items-center gap-10 md:flex">
                        {siteConfig.navLinks.map((link) => (
                            <li key={link.label}>
                                <Link
                                    href={link.href}
                                    className="
                    text-sm
                    text-[var(--muted)]
                    transition-colors
                    duration-300
                    hover:text-[var(--foreground)]
                  "
                                >
                                    {link.label}
                                </Link>
                            </li>
                        ))}
                    </ul>
                </nav>
            </Container>
        </header>
    );
}