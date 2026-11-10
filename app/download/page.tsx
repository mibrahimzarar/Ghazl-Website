import Image from "next/image";
import { PageShell } from "@/components/layout/PageShell";
import { BentoBoard, BentoTile, Eyebrow } from "@/components/ui/Bento";
import { FAQAccordion } from "@/components/ui/FAQAccordion";
import { Reveal } from "@/components/ui/Reveal";
import { StoreBadges } from "@/components/download/StoreBadges";
import { SITE } from "@/lib/constants";
import { downloadContent } from "@/lib/content";

export default function DownloadPage() {
  return (
    <PageShell
      eyebrow="iOS & Android"
      title={downloadContent.title}
      subtitle={downloadContent.subtitle}
      tone="sage"
      aside={
        <BentoTile tone="lavender" className="flex h-full min-h-56 flex-col items-center justify-center gap-4 text-center">
          <Image
            src="/images/logo-mark.png"
            alt={`${SITE.name} app icon`}
            width={120}
            height={120}
            className="h-28 w-28 rounded-[28px] object-cover shadow-[0_6px_16px_rgba(0,0,0,0.16)]"
          />
          <span className="rounded-full bg-ivory px-3 py-1 text-xs font-bold tracking-wider uppercase">
            Launching soon
          </span>
        </BentoTile>
      }
    >
      <BentoBoard>
        <div className="grid gap-3 md:grid-cols-12">
          <Reveal className="md:col-span-5">
            <BentoTile tone="butter" className="flex h-full flex-col justify-between gap-8 sm:!p-10">
              <div>
                <Eyebrow className="mb-4">Get the app</Eyebrow>
                <h2 className="font-serif text-3xl leading-tight font-bold">
                  Your journey begins with a single tap.
                </h2>
                <p className="mt-3 text-[0.95rem] text-ink-soft">{downloadContent.comingSoon}.</p>
              </div>
              <StoreBadges />
            </BentoTile>
          </Reveal>

          <Reveal delay={0.08} className="md:col-span-7">
            <BentoTile tone="ivory" className="h-full sm:!p-10">
              <Eyebrow className="mb-2 text-gold-deep">Good to know</Eyebrow>
              <h2 className="font-serif text-3xl font-bold">{downloadContent.faq.title}</h2>
              <div className="mt-4">
                <FAQAccordion items={[...downloadContent.faq.items]} />
              </div>
            </BentoTile>
          </Reveal>
        </div>
      </BentoBoard>
    </PageShell>
  );
}
