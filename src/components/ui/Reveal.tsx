import { motion, useReducedMotion } from "framer-motion";
import { type ReactNode } from "react";

type Props = {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
};

export function Reveal({ children, className, delay = 0, y = 28 }: Props) {
  const reduce = useReducedMotion();
  if (reduce) return <div className={className}>{children}</div>;
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1], delay }}
    >
      {children}
    </motion.div>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
}: {
  eyebrow: string;
  title: ReactNode;
  description?: string;
  align?: "left" | "center";
}) {
  return (
    <Reveal className={align === "center" ? "text-center max-w-2xl mx-auto" : "max-w-2xl"}>
      <p className="font-mono text-[12px] tracking-[0.28em] uppercase text-accent2 mb-4 flex items-center gap-3">
        {align === "center" && <span className="hidden sm:inline-block h-px w-8 bg-accent2/50" />}
        <span className="inline-block h-px w-8 bg-accent2/50 sm:hidden" />
        {eyebrow}
        <span className={`inline-block h-px w-8 bg-accent2/50 ${align === "center" ? "" : "hidden"}`} />
      </p>
      <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-ink leading-[1.05] text-balance">
        {title}
      </h2>
      {description && (
        <p className="mt-5 text-base sm:text-lg text-muted leading-relaxed text-balance">
          {description}
        </p>
      )}
    </Reveal>
  );
}
