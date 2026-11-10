import { ArrowRight } from "lucide-react";
import { SITE } from "@/lib/constants";
import { homeContent } from "@/lib/content";
import { BentoBoard, BentoButton, BentoTile, Eyebrow } from "@/components/ui/Bento";
import { Reveal } from "@/components/ui/Reveal";
import { Threads } from "@/components/ui/Threads";

export function FinalCTA() {
  const { cta } = homeContent;

  return (
    <section className="px-3 py-6 sm:px-5 sm:py-10">
      <BentoBoard className="mx-auto max-w-6xl">
        <div className="grid gap-3 md:grid-cols-12">
          <Reveal className="md:col-span-9">
            <BentoTile tone="forest" className="h-full sm:!p-12">
              <Threads
                className="absolute inset-x-0 bottom-6 h-16 w-full opacity-40"
                colors={["#C9A227", "#FFFCF8"]}
              />
              <div className="relative pb-16">
                <Eyebrow className="mb-4 text-butter">Bismillah</Eyebrow>
                <h2 className="font-serif text-4xl leading-[1.05] font-bold tracking-[-0.02em] sm:text-6xl">
                  {cta.title}
                </h2>
                <p className="mt-4 max-w-xl text-base leading-relaxed text-ivory/80 sm:text-lg">
                  {cta.description}
                </p>
                <BentoButton href="/download" variant="cream" className="mt-8">
                  {cta.button}
                  <ArrowRight className="animate-nudge h-4 w-4" strokeWidth={2.5} />
                </BentoButton>
              </div>
            </BentoTile>
          </Reveal>

          <Reveal delay={0.1} className="md:col-span-3">
            <BentoTile tone="butter" className="flex h-full min-h-56 flex-col items-center justify-center text-center">
              <p dir="rtl" lang="ar" className="font-arabic text-7xl leading-[1.5]">
                {SITE.nameArabic}
              </p>
              <p className="mt-2 font-serif text-lg italic text-ink-soft">to spin, to weave</p>
            </BentoTile>
          </Reveal>
        </div>
      </BentoBoard>
    </section>
  );
}
