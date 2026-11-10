import Image from "next/image";
import { Compass, Heart, MessageCircle, User, Check } from "lucide-react";
import { homeContent } from "@/lib/content";
import { BentoBoard, BentoTile, Eyebrow } from "@/components/ui/Bento";
import { Reveal } from "@/components/ui/Reveal";

const [discover, matches, messages, profile] = homeContent.features.items;

function FeatureLabel({ icon: Icon, title }: { icon: typeof Compass; title: string }) {
  return (
    <div className="flex items-center gap-2.5">
      <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-ivory/80">
        <Icon className="h-[18px] w-[18px] text-primary" strokeWidth={2.2} />
      </span>
      <Eyebrow>{title}</Eyebrow>
    </div>
  );
}

/** A quiet sketch of a Discover card — photo kept behind the app's Haya blur. */
function DiscoverMock() {
  return (
    <div className="bento-tile tone-ivory mx-auto w-full max-w-[17rem] rotate-[-2.5deg] !rounded-[24px] p-3">
      <div className="relative aspect-[4/3] overflow-hidden rounded-[18px] bg-gradient-to-br from-lavender via-rose to-peach">
        <div className="absolute inset-0 backdrop-blur-xl" />
        <span className="absolute top-3 left-3 rounded-full bg-ivory/90 px-2.5 py-1 text-[0.65rem] font-bold tracking-wider uppercase">
          Photo private
        </span>
      </div>
      <div className="px-1 pt-3 pb-1">
        <p className="font-serif text-lg font-bold">Aisha, 27</p>
        <p className="text-xs text-muted">Pharmacist · Prays five times</p>
        <div className="mt-3 flex gap-1.5">
          {["Sunni", "Seeking nikah", "Hijabi"].map((t, i) => (
            <span
              key={t}
              className="rounded-full px-2 py-0.5 text-[0.65rem] font-semibold"
              style={{ background: ["#D8E6CC", "#F3EBB8", "#E0D9F0"][i] }}
            >
              {t}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

function ChatMock() {
  return (
    <div className="space-y-2 text-[0.82rem]">
      <p className="w-fit max-w-[85%] rounded-2xl rounded-bl-md border border-[var(--tile-edge)] bg-ivory px-3.5 py-2">
        Assalamu alaikum — I read your profile, may I ask about your family?
      </p>
      <p className="ml-auto w-fit max-w-[85%] rounded-2xl rounded-br-md bg-primary px-3.5 py-2 text-ivory">
        Wa alaikum assalam. Of course — my wali will join us too.
      </p>
    </div>
  );
}

export function Features() {
  const { features } = homeContent;

  return (
    <section className="px-3 pt-6 sm:px-5 sm:pt-10">
      <BentoBoard className="mx-auto max-w-6xl">
        <div className="grid gap-3 md:grid-cols-12">
          <Reveal className="md:col-span-5">
            <BentoTile tone="butter" className="flex h-full flex-col justify-between gap-8 sm:!p-10">
              <Eyebrow>Inside the app</Eyebrow>
              <div>
                <h2 className="font-serif text-4xl leading-[1.08] font-bold tracking-[-0.02em] sm:text-5xl">
                  {features.title}
                </h2>
                <p className="mt-4 text-base leading-relaxed text-ink-soft">{features.subtitle}</p>
              </div>
            </BentoTile>
          </Reveal>

          <Reveal delay={0.08} className="md:col-span-7 md:row-span-2">
            <BentoTile tone="lavender" lift className="grid h-full gap-8 sm:grid-cols-2 sm:items-center">
              <div className="flex h-full flex-col justify-between gap-6">
                <FeatureLabel icon={Compass} title={discover.title} />
                <div>
                  <h3 className="font-serif text-3xl leading-tight font-bold">
                    Browse with respect, not swipes.
                  </h3>
                  <p className="mt-3 text-[0.95rem] leading-relaxed text-ink-soft">
                    {discover.description}
                  </p>
                </div>
              </div>
              <DiscoverMock />
            </BentoTile>
          </Reveal>

          <Reveal delay={0.12} className="md:col-span-5">
            <BentoTile tone="rose" lift className="h-full">
              <FeatureLabel icon={Heart} title={matches.title} />
              <p className="mt-5 font-serif text-2xl leading-snug font-bold">{matches.description}</p>
            </BentoTile>
          </Reveal>

          <Reveal delay={0.16} className="md:col-span-7">
            <BentoTile tone="sage" lift className="grid h-full gap-6 sm:grid-cols-5 sm:items-center">
              <div className="sm:col-span-2">
                <FeatureLabel icon={MessageCircle} title={messages.title} />
                <p className="mt-5 text-[0.95rem] leading-relaxed text-ink-soft">{messages.description}</p>
              </div>
              <div className="sm:col-span-3">
                <ChatMock />
              </div>
            </BentoTile>
          </Reveal>

          <Reveal delay={0.2} className="md:col-span-5">
            <BentoTile tone="peach" lift className="flex h-full flex-col justify-between gap-6">
              <div className="flex items-start justify-between">
                <FeatureLabel icon={User} title={profile.title} />
                <Image
                  src="/images/logo-mark.png"
                  alt=""
                  width={44}
                  height={44}
                  className="h-11 w-11 rounded-[13px] object-cover"
                />
              </div>
              <div>
                <p className="text-[0.95rem] leading-relaxed text-ink-soft">{profile.description}</p>
                <ul className="mt-4 flex flex-wrap gap-x-4 gap-y-1.5 text-sm font-semibold">
                  {["Verified identity", "Haya photo blur", "Wali sharing"].map((t) => (
                    <li key={t} className="flex items-center gap-1.5">
                      <Check className="h-4 w-4 text-primary" strokeWidth={3} />
                      {t}
                    </li>
                  ))}
                </ul>
              </div>
            </BentoTile>
          </Reveal>
        </div>
      </BentoBoard>
    </section>
  );
}
