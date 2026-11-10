import Link from "next/link";
import { type ReactNode } from "react";
import { cn } from "@/lib/utils";

export type BentoTone =
  | "lavender"
  | "rose"
  | "sage"
  | "butter"
  | "peach"
  | "periwinkle"
  | "ivory"
  | "forest";

type BentoBoardProps = {
  children: ReactNode;
  className?: string;
  id?: string;
};

/** Cream board that holds a group of tiles — matches the app's BentoBoard. */
export function BentoBoard({ children, className, id }: BentoBoardProps) {
  return (
    <div id={id} className={cn("bento-board p-3 sm:p-4", className)}>
      {children}
    </div>
  );
}

type BentoTileProps = {
  children: ReactNode;
  tone?: BentoTone;
  lift?: boolean;
  className?: string;
};

/** Pastel tile with the app's 1.5px edge + 6px bottom bevel. */
export function BentoTile({ children, tone = "ivory", lift = false, className }: BentoTileProps) {
  return (
    <div className={cn("bento-tile p-6 sm:p-7", `tone-${tone}`, lift && "bento-tile--lift", className)}>
      {children}
    </div>
  );
}

export function Eyebrow({ children, className }: { children: ReactNode; className?: string }) {
  return <p className={cn("eyebrow", className)}>{children}</p>;
}

type BentoButtonProps = {
  children: ReactNode;
  href: string;
  variant?: "primary" | "cream" | "ink";
  className?: string;
  external?: boolean;
  onClick?: () => void;
  ariaLabel?: string;
};

/** Pressable pill — bevel collapses on press like the app's CTAs. */
export function BentoButton({
  children,
  href,
  variant = "primary",
  className,
  external = false,
  onClick,
  ariaLabel,
}: BentoButtonProps) {
  const classes = cn("btn-bento", `btn-${variant}`, className);

  if (external || href.startsWith("mailto:") || href === "#") {
    return (
      <a
        href={href}
        className={classes}
        aria-label={ariaLabel}
        onClick={onClick}
        {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      >
        {children}
      </a>
    );
  }

  return (
    <Link href={href} className={classes} aria-label={ariaLabel} onClick={onClick}>
      {children}
    </Link>
  );
}
