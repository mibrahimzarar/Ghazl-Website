import type { Metadata } from "next";
import { PageShell } from "@/components/layout/PageShell";
import { BentoBoard, BentoTile, Eyebrow } from "@/components/ui/Bento";
import { StoreBadges } from "@/components/download/StoreBadges";
import { SITE } from "@/lib/constants";

type PageProps = {
  params: Promise<{ code: string }>;
};

export const metadata: Metadata = {
  title: `You're invited — ${SITE.name}`,
  robots: { index: false, follow: false },
};

/** Same alphabet and length as the app's referral codes (no 0/1/I/L/O). */
const CODE_PATTERN = /^[A-HJKMNP-Z2-9]{6}$/;

function readCode(raw: string): string | null {
  const cleaned = decodeURIComponent(raw).toUpperCase().replace(/[^A-Z0-9]/g, "");
  const code = cleaned.length > 6 && cleaned.startsWith("GHZL") ? cleaned.slice(4) : cleaned;
  return CODE_PATTERN.test(code) ? code : null;
}

/**
 * Where an invite link lands when the Ghazl app is not installed (installed
 * apps open the link themselves). The code is shown so it can be entered by
 * hand after installing.
 */
export default async function InvitePage({ params }: PageProps) {
  const { code: raw } = await params;
  const code = readCode(raw);

  return (
    <PageShell
      eyebrow="Invitation"
      title="A friend invited you to Ghazl"
      subtitle="Install the app, then open this link again or enter the code below when you sign up. You will receive free Premium time when you join."
      tone="butter"
    >
      <BentoBoard>
        <div className="grid gap-3 md:grid-cols-12">
          {code && (
            <BentoTile tone="sage" className="flex flex-col justify-center gap-2 text-center md:col-span-5 sm:!p-10">
              <Eyebrow className="justify-center">Your invite code</Eyebrow>
              <p className="font-serif text-4xl font-bold tracking-[0.12em]">GHZL-{code}</p>
            </BentoTile>
          )}
          <BentoTile tone="lavender" className={code ? "md:col-span-7 sm:!p-10" : "md:col-span-12 sm:!p-10"}>
            <Eyebrow className="mb-4">Get the app</Eyebrow>
            <StoreBadges />
          </BentoTile>
        </div>
      </BentoBoard>
    </PageShell>
  );
}
