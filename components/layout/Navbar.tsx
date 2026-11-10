"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useState, useEffect } from "react";
import { ArrowRight, Menu, X } from "lucide-react";
import { NAV_LINKS, SITE } from "@/lib/constants";
import { BentoButton } from "@/components/ui/Bento";
import { cn } from "@/lib/utils";

export function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 16);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

  return (
    <header className="pointer-events-none fixed inset-x-0 top-0 z-40 px-3 pt-3 sm:px-5 sm:pt-4">
      <div
        className={cn(
          "bento-board pointer-events-auto mx-auto max-w-6xl !rounded-[26px] transition-shadow duration-300",
          scrolled || mobileOpen
            ? "shadow-[0_18px_40px_-16px_rgba(60,48,28,0.35)]"
            : "shadow-[0_10px_24px_-18px_rgba(60,48,28,0.25)]"
        )}
      >
        <nav className="flex items-center justify-between gap-3 py-2 pr-2 pl-3 sm:pl-4">
          <Link
            href="/"
            className="flex shrink-0 items-center gap-2.5"
            onClick={() => setMobileOpen(false)}
          >
            <Image
              src="/images/logo-mark.png"
              alt={`${SITE.brandName} logo`}
              width={40}
              height={40}
              loading="eager"
              className="h-9 w-9 rounded-[11px] border border-board-edge object-cover sm:h-10 sm:w-10"
            />
            <span className="font-serif text-xl font-bold tracking-wide sm:text-[1.4rem]">
              {SITE.name}
            </span>
          </Link>

          <div className="hidden items-center gap-1 md:flex">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                aria-current={isActive(link.href) ? "page" : undefined}
                className={cn(
                  "rounded-full px-4 py-2 text-[0.92rem] font-medium transition-colors",
                  isActive(link.href)
                    ? "bg-butter text-ink shadow-[inset_0_-2px_0_var(--butter-edge)]"
                    : "text-ink-soft hover:bg-bg hover:text-ink"
                )}
              >
                {link.label}
              </Link>
            ))}
            <BentoButton href="/download" className="ml-2 !min-h-10 !px-5 !py-2 text-sm">
              Download
              <ArrowRight className="h-4 w-4" strokeWidth={2.5} />
            </BentoButton>
          </div>

          <button
            type="button"
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border-[1.5px] border-board-edge bg-bg text-ink md:hidden"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </nav>

        {mobileOpen && (
          <div className="border-t border-board-edge/70 p-3 md:hidden">
            <div className="grid grid-cols-3 gap-2">
              {NAV_LINKS.map((link, i) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className={cn(
                    "bento-tile !rounded-[20px] px-3 py-4 text-center text-sm font-semibold",
                    ["tone-lavender", "tone-sage", "tone-rose"][i % 3]
                  )}
                >
                  {link.label}
                </Link>
              ))}
            </div>
            <BentoButton href="/download" className="mt-3 w-full" onClick={() => setMobileOpen(false)}>
              Download Ghazl
              <ArrowRight className="h-4 w-4" strokeWidth={2.5} />
            </BentoButton>
          </div>
        )}
      </div>
    </header>
  );
}
