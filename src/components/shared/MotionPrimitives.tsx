"use client";

import { motion } from "framer-motion";
import type { ReactNode } from "react";

interface RevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
}

export function Reveal({ children, className = "", delay = 0 }: RevealProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.65, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface SectionHeadingProps {
  kicker: string;
  heading: string;
  subtitle?: string;
  theme?: "light" | "dark";
  align?: "left" | "center";
}

export function SectionHeading({
  kicker,
  heading,
  subtitle,
  theme = "light",
  align = "left",
}: SectionHeadingProps) {
  const isDark = theme === "dark";
  return (
    <Reveal
      className={align === "center" ? "mx-auto max-w-3xl text-center" : "max-w-3xl"}
    >
      <div
        className={`flex items-center gap-3 ${
          align === "center" ? "justify-center" : ""
        }`}
      >
        <span className="h-[1px] w-7 bg-bronze-400" />
        <p
          className={`text-[11px] font-semibold uppercase tracking-[0.26em] ${
            isDark ? "text-bronze-300" : "text-bronze-600"
          }`}
        >
          {kicker}
        </p>
      </div>
      <h2
        className={`mt-3 font-serif text-3xl font-medium leading-[1.08] tracking-tight sm:text-4xl lg:text-5xl ${
          isDark ? "text-travertine-50" : "text-obsidian-900"
        }`}
      >
        {heading}
      </h2>
      {subtitle ? (
        <p
          className={`mt-4 text-base leading-relaxed sm:text-lg ${
            isDark ? "text-travertine-200/75" : "text-obsidian-800/75"
          }`}
        >
          {subtitle}
        </p>
      ) : null}
    </Reveal>
  );
}
