import Button from "@/components/ui/Button";
import Container from "@/components/ui/Container";
import Section from "@/components/ui/Section";

import HeroStats from "./HeroStats";
import HeroVisual from "./HeroVisual";

export default function HeroSection() {
    return (
        <Section className="relative overflow-hidden pt-16 md:pt-24">
            <div className="noise" />

            <Container>
                <div className="grid items-center gap-20 lg:grid-cols-2">
                    <div className="max-w-[680px]">
                        <span
                            className="
                inline-flex
                items-center
                rounded-full
                border
                border-[var(--border)]
                bg-white/50
                px-4
                py-2
                text-[11px]
                uppercase
                tracking-[0.25em]
                text-[var(--accent)]
                backdrop-blur-md
              "
                        >
                            AI Systems • Full Stack Development • Visual Design
                        </span>

                        <h1
                            className="
                mt-8
                text-5xl
                font-medium
                leading-[0.95]
                tracking-[-0.06em]
                text-[var(--foreground)]
                sm:text-6xl
                md:text-7xl
                xl:text-[6.5rem]
              "
                        >
                            Designing intelligent digital systems with clarity and purpose.
                        </h1>

                        <p
                            className="
                mt-8
                max-w-xl
                text-base
                leading-relaxed
                text-[var(--muted)]
                md:text-lg
              "
                        >
                            I build AI-integrated web experiences, automation systems,
                            and scalable digital platforms that merge engineering
                            precision with thoughtful visual storytelling.
                        </p>

                        <div className="mt-10 flex flex-wrap items-center gap-4">
                            <Button href="/projects">
                                Explore Projects
                            </Button>

                            <Button
                                href="/contact"
                                variant="secondary"
                            >
                                Let&apos;s Connect
                            </Button>
                        </div>

                        <HeroStats />
                    </div>

                    <HeroVisual />
                </div>
            </Container>
        </Section>
    );
}