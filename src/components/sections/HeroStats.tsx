interface Stat {
  label: string;
  value: string;
}

const stats: Stat[] = [
  {
    value: "AI",
    label: "Integrated Systems",
  },
  {
    value: "Full Stack",
    label: "Web Platforms",
  },
  {
    value: "PWA",
    label: "Modern Experiences",
  },
];

export default function HeroStats() {
  return (
    <div
      className="
        mt-14
        grid
        gap-8
        border-t
        border-[var(--border)]
        pt-8
        sm:grid-cols-3
      "
    >
      {stats.map((stat) => (
        <div key={stat.label}>
          <h3
            className="
              text-xl
              font-medium
              tracking-[-0.03em]
              text-[var(--foreground)]
            "
          >
            {stat.value}
          </h3>

          <p
            className="
              mt-2
              text-sm
              text-[var(--muted)]
            "
          >
            {stat.label}
          </p>
        </div>
      ))}
    </div>
  );
}