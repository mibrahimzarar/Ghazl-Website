import { type CSSProperties, type ReactNode } from "react";
import { cn } from "@/lib/utils";

type RevealProps = {
  children: ReactNode;
  delay?: number;
  className?: string;
  /** Animate on page load instead of as the tile scrolls into view. */
  immediate?: boolean;
};

/**
 * Soft fade-and-rise, the web twin of the app's FadeSlideIn.
 * Pure CSS (see globals.css) so content is never hidden waiting on JS.
 */
export function Reveal({ children, delay = 0, className, immediate = false }: RevealProps) {
  return (
    <div
      className={cn(immediate ? "reveal-load" : "reveal-scroll", className)}
      style={{ "--reveal-delay": `${delay}s` } as CSSProperties}
    >
      {children}
    </div>
  );
}
