export default function HeroVisual() {
    return (
        <div className="relative hidden h-[620px] w-full lg:block">
            <div
                className="
          absolute
          right-0
          top-0
          h-[460px]
          w-[460px]
          rounded-full
          bg-[rgba(166,124,91,0.12)]
          blur-3xl
        "
            />

            <div
                className="
          glass-card
          absolute
          right-10
          top-20
          w-[320px]
          rounded-[2rem]
          p-6
          shadow-[0_20px_80px_rgba(75,46,36,0.08)]
        "
            >
                <div className="flex items-center justify-between">
                    <span className="text-sm text-[var(--muted)]">
                        Featured System
                    </span>

                    <div
                        className="
              h-3
              w-3
              rounded-full
              bg-[var(--accent)]
            "
                    />
                </div>

                <h3
                    className="
            mt-6
            text-2xl
            font-medium
            leading-tight
            tracking-[-0.03em]
          "
                >
                    AI Career Planner
                </h3>

                <p
                    className="
            mt-4
            text-sm
            leading-relaxed
            text-[var(--muted)]
          "
                >
                    An AI-powered platform that analyzes user interests,
                    strengths, and goals to recommend structured career paths.
                </p>

                <div
                    className="
            mt-8
            flex
            flex-wrap
            gap-3
          "
                >
                    {[
                        "Next.js",
                        "TypeScript",
                        "AI Integration",
                        "PWA",
                    ].map((item) => (
                        <span
                            key={item}
                            className="
                rounded-full
                border
                border-[var(--border)]
                px-4
                py-2
                text-xs
                text-[var(--muted)]
              "
                        >
                            {item}
                        </span>
                    ))}
                </div>
            </div>

            <div
                className="
          glass-card
          absolute
          bottom-16
          left-0
          w-[260px]
          rounded-[2rem]
          p-5
          shadow-[0_20px_60px_rgba(75,46,36,0.06)]
        "
            >
                <span
                    className="
            text-xs
            uppercase
            tracking-[0.25em]
            text-[var(--accent)]
          "
                >
                    Automation
                </span>

                <div className="mt-6 space-y-4">
                    <div className="flex items-center justify-between">
                        <span className="text-sm text-[var(--muted)]">
                            News Agent
                        </span>

                        <span className="text-sm">
                            Active
                        </span>
                    </div>

                    <div className="flex items-center justify-between">
                        <span className="text-sm text-[var(--muted)]">
                            Opportunity Agent
                        </span>

                        <span className="text-sm">
                            Running
                        </span>
                    </div>

                    <div className="flex items-center justify-between">
                        <span className="text-sm text-[var(--muted)]">
                            Email Pipeline
                        </span>

                        <span className="text-sm">
                            Synced
                        </span>
                    </div>
                </div>
            </div>

            <div
                className="
          absolute
          bottom-10
          right-16
          h-[120px]
          w-[320px]
          rounded-full
          border
          border-[rgba(75,46,36,0.08)]
        "
            />

            <div
                className="
          absolute
          left-24
          top-10
          h-[180px]
          w-[180px]
          rounded-[3rem]
          border
          border-[rgba(75,46,36,0.08)]
          rotate-12
        "
            />
        </div>
    );
}