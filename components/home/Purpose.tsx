import { Shield, Lock, CheckCircle } from "lucide-react";
import { homeContent } from "@/lib/content";
import { BentoBoard, BentoTile, Eyebrow, type BentoTone } from "@/components/ui/Bento";
import { Reveal } from "@/components/ui/Reveal";

const iconMap = {
  shield: Shield,
  lock: Lock,
  checkCircle: CheckCircle,
};

const tones: BentoTone[] = ["sage", "lavender", "peach"];

export function Purpose() {
  const { purpose } = homeContent;

  return (
    <section className="px-3 pt-6 sm:px-5 sm:pt-10">
      <BentoBoard className="mx-auto max-w-6xl">
        <div className="grid gap-3 md:grid-cols-12">
          <Reveal className="md:col-span-12">
            <BentoTile tone="ivory" className="grid gap-6 sm:!p-10 md:grid-cols-12 md:items-end">
              <div className="md:col-span-7">
                <Eyebrow className="mb-4 text-gold-deep">Our purpose</Eyebrow>
                <h2 className="font-serif text-4xl leading-[1.08] font-bold tracking-[-0.02em] sm:text-5xl">
                  {purpose.title}
                </h2>
              </div>
              <p className="text-base leading-relaxed text-ink-soft sm:text-lg md:col-span-5">
                {purpose.subtitle}
              </p>
            </BentoTile>
          </Reveal>

          {purpose.items.map((item, index) => {
            const Icon = iconMap[item.icon];
            return (
              <Reveal key={item.title} delay={index * 0.08} className="md:col-span-4">
                <BentoTile tone={tones[index]} lift className="flex h-full flex-col gap-10">
                  <span className="flex h-12 w-12 items-center justify-center rounded-2xl border-[1.5px] border-[var(--tile-edge)] bg-ivory">
                    <Icon className="h-5 w-5 text-primary" strokeWidth={2} />
                  </span>
                  <div>
                    <h3 className="font-serif text-2xl font-bold">{item.title}</h3>
                    <p className="mt-2 text-[0.95rem] leading-relaxed text-ink-soft">
                      {item.description}
                    </p>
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
