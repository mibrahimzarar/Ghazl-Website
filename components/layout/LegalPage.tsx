import { PageShell } from "@/components/layout/PageShell";
import { BentoBoard, BentoTile, Eyebrow } from "@/components/ui/Bento";

type LegalSection = { title: string; content: string };

function slug(title: string) {
  return title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
}

export function LegalPage({
  title,
  lastUpdated,
  sections,
}: {
  title: string;
  lastUpdated: string;
  sections: readonly LegalSection[];
}) {
  return (
    <PageShell
      eyebrow="Legal"
      title={title}
      subtitle={`Last updated ${lastUpdated}`}
      tone="periwinkle"
    >
      <BentoBoard>
        <div className="grid gap-3 lg:grid-cols-12">
          <aside className="lg:col-span-4">
            <BentoTile tone="butter" className="lg:sticky lg:top-28">
              <Eyebrow className="mb-3">On this page</Eyebrow>
              <ol className="space-y-1.5 text-sm">
                {sections.map((section, i) => (
                  <li key={section.title}>
                    <a
                      href={`#${slug(section.title)}`}
                      className="flex gap-3 rounded-lg py-0.5 text-ink-soft transition-colors hover:text-primary"
                    >
                      <span className="w-5 shrink-0 font-semibold tabular-nums opacity-60">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      {section.title}
                    </a>
                  </li>
                ))}
              </ol>
            </BentoTile>
          </aside>

          <BentoTile tone="ivory" className="prose-legal space-y-9 sm:!p-10 lg:col-span-8">
            {sections.map((section) => (
              <section key={section.title} id={slug(section.title)} className="scroll-mt-28">
                <h2>{section.title}</h2>
                <p>{section.content}</p>
              </section>
            ))}
          </BentoTile>
        </div>
      </BentoBoard>
    </PageShell>
  );
}
