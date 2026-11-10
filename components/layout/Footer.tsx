import Link from "next/link";
import Image from "next/image";
import { Mail } from "lucide-react";
import { FOOTER_LINKS, SITE } from "@/lib/constants";
import { BentoBoard, BentoTile, Eyebrow } from "@/components/ui/Bento";

function LinkColumn({
  title,
  links,
}: {
  title: string;
  links: ReadonlyArray<{ href: string; label: string }>;
}) {
  return (
    <div>
      <Eyebrow className="mb-3 text-gold-deep">{title}</Eyebrow>
      <ul className="space-y-2">
        {links.map((link) => (
          <li key={link.href}>
            <Link
              href={link.href}
              className="text-sm text-ink-soft underline-offset-4 transition-colors hover:text-primary hover:underline"
            >
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function Footer() {
  return (
    <footer className="px-3 pb-4 sm:px-5 sm:pb-6">
      <BentoBoard className="mx-auto max-w-6xl">
        <div className="grid gap-3 md:grid-cols-12">
          <BentoTile tone="lavender" className="flex flex-col justify-between gap-6 md:col-span-5">
            <Link href="/" className="inline-flex items-center gap-3">
              <Image
                src="/images/logo-mark.png"
                alt={`${SITE.brandName} logo`}
                width={52}
                height={52}
                className="h-12 w-12 rounded-[14px] object-cover shadow-[0_3px_8px_rgba(0,0,0,0.12)]"
              />
              <span className="font-serif text-3xl font-bold">{SITE.name}</span>
            </Link>
            <p className="font-serif text-lg italic leading-snug text-ink-soft">
              {SITE.slogan}.
            </p>
          </BentoTile>

          <BentoTile tone="ivory" className="grid grid-cols-2 gap-6 md:col-span-4">
            <LinkColumn title="Product" links={FOOTER_LINKS.product} />
            <LinkColumn title="Legal" links={FOOTER_LINKS.legal} />
          </BentoTile>

          <BentoTile tone="sage" className="flex flex-col justify-between gap-4 md:col-span-3">
            <Eyebrow>Say salaam</Eyebrow>
            <a
              href={`mailto:${SITE.supportEmail}`}
              className="group inline-flex items-center gap-2 text-sm font-semibold break-all"
            >
              <Mail className="h-4 w-4 shrink-0 text-primary" />
              <span className="underline-offset-4 group-hover:underline">{SITE.supportEmail}</span>
            </a>
          </BentoTile>
        </div>

        <div className="flex flex-col items-center justify-between gap-2 px-3 pt-4 pb-1 text-xs text-muted sm:flex-row">
          <p>
            &copy; {new Date().getFullYear()} {SITE.publisher}. All rights reserved.
          </p>
          <p dir="rtl" lang="ar" className="font-arabic text-base text-ink-soft">
            {SITE.nameArabic}
          </p>
        </div>
      </BentoBoard>
    </footer>
  );
}
