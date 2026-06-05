import Link from "next/link";

import type { ReactNode } from "react";

interface ButtonProps {
    href: string;
    children: ReactNode;
    variant?: "primary" | "secondary";
}

export default function Button({
    href,
    children,
    variant = "primary",
}: ButtonProps) {
    const styles = {
        primary: `
      bg-[var(--primary)]
      text-white
      hover:bg-[var(--primary-light)]
      shadow-[0_10px_30px_rgba(75,46,36,0.15)]
    `,

        secondary: `
      border
      border-[var(--border)]
      bg-white/40
      text-[var(--foreground)]
      backdrop-blur-xl
      hover:bg-white/70
    `,
    };

    return (
        <Link
            href={href}
            className={`
        inline-flex
        items-center
        justify-center
        rounded-full
        px-7
        py-4
        text-sm
        font-medium
        tracking-[-0.01em]
        transition-all
        duration-300
        hover:-translate-y-[2px]
        ${styles[variant]}
      `}
        >
            {children}
        </Link>
    );
}