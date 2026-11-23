import type { Metadata } from "next";
import { PageShell } from "@/components/layout/PageShell";
import { BentoBoard, BentoButton, BentoTile } from "@/components/ui/Bento";
import { SITE } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Unsubscribed — Ghazl",
  robots: { index: false, follow: false },
};

export default function UnsubscribedPage() {
  return (
    <PageShell
      eyebrow="Email preferences"
      title="You're unsubscribed"
      subtitle="You will no longer receive announcement emails from Ghazl. Important messages about your account, such as safety or support replies, may still reach you."
      tone="sage"
    >
      <BentoBoard>
        <BentoTile tone="ivory" className="flex flex-col gap-3 !py-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm text-muted">Unsubscribed by mistake? Write to us and we will turn them back on.</p>
          <BentoButton href={`mailto:${SITE.supportEmail}`} variant="cream" className="!text-sm">
            {SITE.supportEmail}
          </BentoButton>
        </BentoTile>
      </BentoBoard>
    </PageShell>
  );
}
