import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SITE, VALUES } from "@/lib/constants";
import { homeContent } from "@/lib/content";
import { BentoBoard, BentoButton, BentoTile, Eyebrow } from "@/components/ui/Bento";
import { Reveal } from "@/components/ui/Reveal";
import { Threads } from "@/components/ui/Threads";

const CONCEPT =
  "Ghazl takes its name from the art of spinning thread — a fitting metaphor for two lives carefully woven together with faith, patience, and intention.";
const VISION =
  "A privacy-first, deen-centered space for Muslims seeking marriage with sincerity — built on trust, dignity, and purposeful connection.";

export function Hero() {
  const { hero } = homeContent;

  return (
    <section className="px-3 pt-24 sm:px-5 sm:pt-28">
      <BentoBoard className="mx-auto max-w-6xl">
        <div className="grid gap-3 md:grid-cols-12">
          {/* Headline */}
          <Reveal immediate className="md:col-span-8 md:row-span-2">
            <BentoTile tone="ivory" className="flex h-full flex-col justify-between gap-10 sm:!p-10 lg:!p-12">
              <div>
                <Eyebrow className="mb-6 text-gold-deep">A halal marriage app</Eyebrow>
                <h1 className="font-serif text-[2.75rem] leading-[1.02] font-bold tracking-[-0.025em] sm:text-6xl lg:text-[5.25rem]">
                  Two threads.
                  <br />
                  <span className="font-normal italic text-primary">One beautiful</span>{" "}
                  story.
                </h1>
                <p className="mt-6 max-w-xl text-base leading-relaxed text-ink-soft sm:text-lg">
                  {hero.subheadline}
                </p>
              </div>
              <div className="flex flex-col gap-3 sm:flex-row">
                <BentoButton href="/download" className="sm:min-w-52">
                  {hero.primaryCta}
                  <ArrowRight className="animate-nudge h-4 w-4" strokeWidth={2.5} />
                </BentoButton>
                <BentoButton href="/about" variant="cream">
                  {hero.secondaryCta}
                </BentoButton>
              </div>
            </BentoTile>
          </Reveal>

          {/* Brand */}
          <Reveal immediate delay={0.08} className="md:col-span-4">
            <BentoTile tone="lavender" className="flex h-full min-h-48 flex-col justify-between">
              <div className="flex items-start justify-between">
                <Image
                  src="/images/logo-mark.png"
                  alt={`${SITE.name} logo`}
                  width={96}
                  height={96}
                  preload
                  className="h-20 w-20 rounded-[22px] object-cover shadow-[0_3px_8px_rgba(0,0,0,0.12)] sm:h-24 sm:w-24"
                />
                <p dir="rtl" lang="ar" className="font-arabic text-4xl leading-[1.6] sm:text-5xl">
                  {SITE.nameArabic}
                </p>
              </div>
              <p className="font-serif text-4xl font-bold tracking-wide">{SITE.name}</p>
            </BentoTile>
          </Reveal>

          {/* Motto */}
          <Reveal immediate delay={0.16} className="md:col-span-4">
            <BentoTile tone="butter" className="flex h-full min-h-40 flex-col justify-center">
              <Eyebrow className="mb-2">Our motto</Eyebrow>
              <p className="font-serif text-2xl leading-snug italic">
                &ldquo;{SITE.slogan}.&rdquo;
              </p>
            </BentoTile>
          </Reveal>

          {/* Concept */}
          <Reveal immediate delay={0.24} className="md:col-span-5">
            <BentoTile tone="rose" className="h-full">
              <Threads className="absolute inset-x-0 top-6 h-14 w-full opacity-35" colors={["#C9898C", "#1A1A1A"]} />
              <div className="relative pt-14">
                <h2 className="font-serif text-2xl font-bold">The concept</h2>
                <p className="mt-2 text-[0.95rem] leading-relaxed font-[370] text-ink-soft">{CONCEPT}</p>
              </div>
            </BentoTile>
          </Reveal>

          {/* Vision */}
          <Reveal immediate delay={0.32} className="md:col-span-4">
            <BentoTile tone="sage" className="h-full">
              <h2 className="font-serif text-2xl font-bold">Our vision</h2>
              <p className="mt-2 text-[0.95rem] leading-relaxed font-[370] text-ink-soft">{VISION}</p>
            </BentoTile>
          </Reveal>

          {/* Proceed */}
          <Reveal immediate delay={0.4} className="md:col-span-3">
            <Link href="/download" aria-label="Download Ghazl" className="group block h-full">
              <BentoTile tone="periwinkle" className="flex h-full min-h-40 flex-col items-center justify-center gap-4">
                <span className="btn-bento btn-primary !h-20 !w-20 !rounded-full !p-0 transition-transform group-hover:scale-105 group-active:translate-y-[3px]">
                  <ArrowRight className="animate-nudge h-8 w-8" strokeWidth={2.5} />
                </span>
                <span className="eyebrow">Begin your story</span>
              </BentoTile>
            </Link>
          </Reveal>

          {/* Values */}
          <Reveal immediate delay={0.48} className="md:col-span-12">
            <BentoTile tone="ivory" className="!py-5">
              <ul className="flex flex-wrap items-center justify-center gap-x-3 gap-y-3 sm:justify-between">
                {VALUES.map((value, i) => (
                  <li key={value} className="flex items-center gap-3">
                    <span className="font-serif text-xl font-bold sm:text-2xl">{value}</span>
                    {i < VALUES.length - 1 && (
                      <span className="hidden h-1.5 w-1.5 rotate-45 bg-gold sm:block" aria-hidden="true" />
                    )}
                  </li>
                ))}
              </ul>
            </BentoTile>
          </Reveal>
        </div>
      </BentoBoard>
    </section>
  );
}
