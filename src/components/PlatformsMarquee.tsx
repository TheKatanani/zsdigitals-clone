import { BarChart3 } from "lucide-react";
import { useTranslations } from "next-intl";

export function PlatformsMarquee() {
  const t = useTranslations("platforms");
  const platforms = t.raw("items") as string[];
  const loopItems = [...platforms, ...platforms];

  return (
    <section className="overflow-hidden border-y border-white/[0.04] bg-[#050508] py-10 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 text-center sm:px-6 md:px-12">
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#71717A]">
          {t("heading")}
        </p>
      </div>

      <div className="marquee-wrapper relative mt-8 overflow-hidden sm:mt-10">
        {/* Edge Fade Masks */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 start-0 z-10 w-16 bg-gradient-to-e from-[#050508] to-transparent sm:w-28"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 end-0 z-10 w-16 bg-gradient-to-s from-[#050508] to-transparent sm:w-28"
        />

        <div className="animate-marquee gap-4">
          {loopItems.map((name, idx) => (
            <div
              key={`${name}-${idx}`}
              className="mx-2 inline-flex shrink-0 items-center gap-2.5 rounded-full border border-white/[0.06] bg-white/[0.03] px-5 py-2.5 text-sm font-medium text-white/80 transition-colors hover:border-[#7C3AED]/30 hover:text-white"
            >
              <BarChart3 className="h-4 w-4 text-[#7C3AED]" />
              <span>{name}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
