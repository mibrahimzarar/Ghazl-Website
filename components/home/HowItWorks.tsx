import { Compass, HeartHandshake, UserRound } from "lucide-react";
import { homeContent } from "@/lib/content";
import { BentoBoard, BentoTile, Eyebrow, type BentoTone } from "@/components/ui/Bento";
import { Reveal } from "@/components/ui/Reveal";

const stepIcons = [UserRound, Compass, HeartHandshake] as const;
const tones: BentoTone[] = ["periwinkle", "butter", "rose"];

export function HowItWorks() {
  const { howItWorks } = homeContent;

  return (
    <section className="px-3 pt-6 sm:px-5 sm:pt-10">
      <BentoBoard className="mx-auto max-w-6xl">
        <div className="grid gap-3 md:grid-cols-3">
          <Reveal className="md:col-span-3">
            <BentoTile tone="ivory" className="text-center sm:!p-10">
              <Eyebrow className="mb-4 text-gold-deep">The path</Eyebrow>
              <h2 className="font-serif text-4xl leading-[1.08] font-bold tracking-[-0.02em] sm:text-5xl">
                {howItWorks.title}
              </h2>
              <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-ink-soft sm:text-lg">
                {howItWorks.subtitle}
              </p>
            </BentoTile>
          </Reveal>

          {howItWorks.steps.map((step, index) => {
            const Icon = stepIcons[index] ?? UserRound;
            return (
              <Reveal key={step.number} delay={index * 0.1}>
                <BentoTile tone={tones[index]} lift className="flex h-full flex-col gap-12">
                  <div className="flex items-start justify-between">
                    <span className="btn-bento btn-primary pointer-events-none !h-14 !w-14 !min-h-0 !rounded-2xl !p-0">
                      <Icon className="h-6 w-6" strokeWidth={2} />
                    </span>
                    <span className="font-serif text-6xl leading-none font-bold text-[var(--tile-edge)] opacity-70">
                      {step.number}
                    </span>
                  </div>
                  <div>
                    <h3 className="font-serif text-2xl font-bold">{step.title}</h3>
                    <p className="mt-2 text-[0.95rem] leading-relaxed text-ink-soft">{step.description}</p>
                  </div>
                </BentoTile>
              </Reveal>
            );
          })}
        </div>
      </BentoBoard>
    </section>
  );
}
