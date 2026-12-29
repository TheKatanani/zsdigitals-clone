import { useTranslations } from "next-intl";
import { Reveal } from "./Reveal";

export function WhyUsSection() {
  const t = useTranslations("whyUs");
  const points = t.raw("points") as string[];

  return (
    <section className="relative bg-[#0A0A12] py-16 sm:py-24 md:py-32">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 md:px-12 lg:grid-cols-2 lg:gap-16">
        {/* Text Column */}
        <Reveal>
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#06B6D4]">
            {t("eyebrow")}
          </p>
          <h2 className="font-heading mt-4 text-3xl font-extrabold leading-[1.15] tracking-tight text-white sm:text-4xl lg:text-5xl">
            {t("heading")}
          </h2>
          <p className="mt-5 max-w-lg text-base leading-relaxed text-[#A1A1AA]">
            {t("intro")}
          </p>

          <ul className="mt-8 space-y-4">
            {points.map((point) => (
              <li key={point} className="flex items-center gap-3.5 text-sm font-medium text-white/90 sm:text-base">
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#7C3AED]/20">
                  <span className="h-2 w-2 rounded-full bg-[#7C3AED]" />
                </span>
                <span>{point}</span>
              </li>
            ))}
          </ul>
        </Reveal>

        {/* Image + Overlaid Stat Card */}
        <Reveal delay={120}>
          <div className="relative pb-6 ps-0 sm:ps-6">
            <div className="overflow-hidden rounded-2xl border border-white/[0.08] bg-white/[0.02] shadow-2xl">
              <img
                src="/images/dashboard.jpg"
                alt={t("imageAlt")}
                className="aspect-[16/11] w-full object-cover"
              />
            </div>

            <div className="absolute bottom-0 start-0 rounded-2xl border border-[#7C3AED]/20 bg-[#12121C] px-6 py-5 shadow-[0_20px_40px_rgba(0,0,0,0.5)] sm:px-7 sm:py-6">
              <div className="font-heading text-2xl font-extrabold text-[#A855F7] sm:text-3xl">
                {t("roiValue")}
              </div>
              <div className="mt-1 text-xs font-medium text-[#71717A] sm:text-sm">
                {t("roiLabel")}
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
