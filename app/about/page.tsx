import Image from "next/image";
import { PageShell } from "@/components/layout/PageShell";
import { BentoBoard, BentoTile, Eyebrow, type BentoTone } from "@/components/ui/Bento";
import { Reveal } from "@/components/ui/Reveal";
import { PublisherSection } from "@/components/about/PublisherSection";
import { SITE } from "@/lib/constants";
import { aboutContent } from "@/lib/content";

const valueTones: BentoTone[] = ["sage", "lavender", "peach", "periwinkle"];

export default function AboutPage() {
  const { mission, story, values } = aboutContent;

  return (
    <PageShell
      eyebrow="Our story"
      title={aboutContent.title}
      subtitle={aboutContent.subtitle}
      aside={
        <BentoTile tone="lavender" className="flex h-full min-h-56 flex-col items-center justify-center gap-3">
          <Image
            src="/images/logo-mark.png"
            alt={`${SITE.name} logo`}
            width={112}
            height={112}
            className="h-28 w-28 rounded-[28px] object-cover shadow-[0_4px_10px_rgba(0,0,0,0.12)]"
          />
          <p dir="rtl" lang="ar" className="font-arabic text-4xl leading-[1.6]">
            {SITE.nameArabic}
          </p>
        </BentoTile>
      }
    >
      <BentoBoard>
        <div className="grid gap-3 md:grid-cols-12">
          <Reveal className="md:col-span-7">
            <BentoTile tone="ivory" className="h-full sm:!p-10">
              <Eyebrow className="mb-4 text-gold-deep">Mission</Eyebrow>
              <h2 className="font-serif text-3xl font-bold sm:text-4xl">{mission.title}</h2>
              <div className="mt-5 space-y-4">
                {mission.paragraphs.map((p) => (
                  <p key={p.slice(0, 40)} className="leading-relaxed text-ink-soft">
                    {p}
                  </p>
                ))}
              </div>
            </BentoTile>
          </Reveal>

          <Reveal delay={0.08} className="md:col-span-5">
            <BentoTile tone="rose" className="h-full sm:!p-10">
              <Eyebrow className="mb-4">The mark</Eyebrow>
              <h2 className="font-serif text-3xl font-bold">{story.title}</h2>
              <div className="mt-5 space-y-4">
                {story.paragraphs.map((p) => (
                  <p key={p.slice(0, 40)} className="text-[0.95rem] leading-relaxed text-ink-soft">
                    {p}
                  </p>
                ))}
              </div>
            </BentoTile>
          </Reveal>

          <Reveal className="md:col-span-12">
            <BentoTile tone="butter" className="!py-6 text-center">
              <h2 className="font-serif text-3xl font-bold">{values.title}</h2>
            </BentoTile>
          </Reveal>

          {values.items.map((value, i) => (
            <Reveal key={value.title} delay={i * 0.06} className="sm:col-span-1 md:col-span-3">
              <BentoTile tone={valueTones[i]} lift className="flex h-full flex-col gap-8">
                <span className="font-serif text-4xl leading-none font-bold text-[var(--tile-edge)]">
                  0{i + 1}
                </span>
                <div>
                  <h3 className="font-serif text-xl font-bold">{value.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-soft">{value.description}</p>
                </div>
              </BentoTile>
            </Reveal>
          ))}

          <Reveal className="md:col-span-12">
            <PublisherSection />
          </Reveal>
        </div>
      </BentoBoard>
    </PageShell>
  );
}
