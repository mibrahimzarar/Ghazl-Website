import Link from "next/link";
import { Mail } from "lucide-react";
import { PageShell } from "@/components/layout/PageShell";
import { BentoBoard, BentoButton, BentoTile, Eyebrow, type BentoTone } from "@/components/ui/Bento";
import { FAQAccordion } from "@/components/ui/FAQAccordion";
import { Reveal } from "@/components/ui/Reveal";
import { supportContent } from "@/lib/content";

const categoryTones: BentoTone[] = ["lavender", "rose", "sage", "periwinkle"];

export default function SupportPage() {
  const { contact, faq } = supportContent;

  return (
    <PageShell
      eyebrow="Support"
      title={supportContent.title}
      subtitle={supportContent.subtitle}
      tone="peach"
      aside={
        <BentoTile tone="forest" className="flex h-full min-h-56 flex-col justify-between gap-6">
          <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-ivory/15">
            <Mail className="h-5 w-5 text-butter" />
          </span>
          <div>
            <h2 className="font-serif text-2xl font-bold">{contact.title}</h2>
            <p className="mt-1 text-sm text-ivory/75">{contact.responseTime}</p>
            <BentoButton href={`mailto:${contact.email}`} variant="cream" className="mt-4 w-full !text-sm">
              {contact.email}
            </BentoButton>
          </div>
        </BentoTile>
      }
    >
      <BentoBoard>
        <div className="grid gap-3 md:grid-cols-2">
          <Reveal className="md:col-span-2">
            <BentoTile tone="ivory" className="flex flex-col justify-between gap-2 !py-6 sm:flex-row sm:items-center">
              <h2 className="font-serif text-3xl font-bold">{faq.title}</h2>
              <p className="text-sm text-muted">Tap a question to reveal the answer.</p>
            </BentoTile>
          </Reveal>

          {faq.categories.map((category, i) => (
            <Reveal key={category.name} delay={i * 0.06}>
              <BentoTile tone={categoryTones[i % categoryTones.length]} className="h-full">
                <Eyebrow className="mb-1">{category.name}</Eyebrow>
                <FAQAccordion items={category.items} />
              </BentoTile>
            </Reveal>
          ))}
        </div>

        <p className="px-3 pt-4 pb-1 text-center text-sm text-muted">
          For legal inquiries, see our{" "}
          <Link href="/privacy" className="font-semibold text-primary underline-offset-4 hover:underline">
            Privacy Policy
          </Link>{" "}
          and{" "}
          <Link href="/terms" className="font-semibold text-primary underline-offset-4 hover:underline">
            Terms of Service
          </Link>
          .
        </p>
      </BentoBoard>
    </PageShell>
  );
}
