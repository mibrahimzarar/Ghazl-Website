"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

/**
 * Two threads that drift apart and weave back together — the "Ghazl"
 * (spinning thread) metaphor drawn as a single decorative motif.
 */
export function Threads({
  className,
  colors = ["#1B6B4A", "#C9A227"],
}: {
  className?: string;
  colors?: [string, string];
}) {
  const a =
    "M0 60 C 60 10, 120 10, 180 60 S 300 110, 360 60 S 480 10, 540 60 S 660 110, 720 60";
  const b =
    "M0 60 C 60 110, 120 110, 180 60 S 300 10, 360 60 S 480 110, 540 60 S 660 10, 720 60";

  return (
    <svg
      viewBox="0 0 720 120"
      fill="none"
      preserveAspectRatio="none"
      className={cn("pointer-events-none", className)}
      aria-hidden="true"
    >
      {[a, b].map((d, i) => (
        <motion.path
          key={d}
          d={d}
          stroke={colors[i]}
          strokeWidth={2.25}
          strokeLinecap="round"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 1 }}
          transition={{ duration: 2.2, delay: 0.3 + i * 0.25, ease: "easeInOut" }}
        />
      ))}
    </svg>
  );
}
