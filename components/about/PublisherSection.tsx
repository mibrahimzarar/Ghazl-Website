import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { SITE } from "@/lib/constants";
import { aboutContent } from "@/lib/content";
import { BentoTile, Eyebrow } from "@/components/ui/Bento";

export function PublisherSection() {
  return (
    <BentoTile tone="ivory" className="grid items-center gap-6 sm:!p-10 md:grid-cols-12">
      <a
        href={SITE.publisherUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="group flex items-center gap-5 md:col-span-6"
      >
        <span className="bento-tile tone-periwinkle !rounded-[22px] p-3">
          <Image
            src="/images/Intellibud.png"
            alt={`${SITE.publisher} logo`}
            width={80}
            height={80}
            className="h-16 w-16 rounded-[16px] object-cover sm:h-20 sm:w-20 sm:rounded-[20px]"
          />
        </span>
        <span>
          <Eyebrow className="mb-1 text-gold-deep">{aboutContent.publisher.eyebrow}</Eyebrow>
          <span className="block font-serif text-2xl font-bold sm:text-3xl">{SITE.publisher}</span>
          <span className="mt-1 inline-flex items-center gap-1 text-sm text-muted transition-colors group-hover:text-primary">
            {SITE.publisherDomain}
            <ArrowUpRight className="h-3.5 w-3.5" />
          </span>
        </span>
      </a>
      <p className="text-[0.95rem] leading-relaxed text-ink-soft md:col-span-6">
        {aboutContent.publisher.description}
      </p>
    </BentoTile>
  );
}
