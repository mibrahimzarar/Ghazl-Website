import { BentoTile, Eyebrow, type BentoTone } from "@/components/ui/Bento";
import { Reveal } from "@/components/ui/Reveal";
import { cn } from "@/lib/utils";

interface PageShellProps {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  tone?: BentoTone;
  /** Optional tile rendered beside the title on wide screens. */
  aside?: React.ReactNode;
  children: React.ReactNode;
}

export function PageShell({
  eyebrow,
  title,
  subtitle,
  tone = "butter",
  aside,
  children,
}: PageShellProps) {
  const hasAside = Boolean(aside);

  return (
    <div className="px-3 pt-24 pb-10 sm:px-5 sm:pt-28 sm:pb-14">
      <div className="mx-auto max-w-6xl">
        <div className={cn("mb-3 grid gap-3", hasAside && "md:grid-cols-12")}>
          <Reveal immediate className={cn(hasAside && "md:col-span-8")}>
            <BentoTile tone={tone} className="h-full sm:!p-10">
              {eyebrow && <Eyebrow className="mb-4">{eyebrow}</Eyebrow>}
              <h1 className="font-serif text-[2.4rem] leading-[1.05] font-bold tracking-[-0.02em] sm:text-6xl">
                {title}
              </h1>
              {subtitle && (
                <p className="mt-4 max-w-2xl text-base leading-relaxed text-ink-soft sm:text-lg">
                  {subtitle}
                </p>
              )}
            </BentoTile>
          </Reveal>
          {hasAside && (
            <Reveal immediate delay={0.1} className="md:col-span-4">
              {aside}
            </Reveal>
          )}
        </div>
        {children}
      </div>
    </div>
  );
}
