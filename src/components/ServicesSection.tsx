import { ChevronRight, Megaphone, Sparkles, Video } from "lucide-react";
import { useTranslations } from "next-intl";
import { Reveal } from "./Reveal";

export function ServicesSection() {
  const t = useTranslations("services");

  const items = [
    { key: "social", icon: Sparkles },
    { key: "aiAds", icon: Video },
    { key: "paidAds", icon: Megaphone },
  ] as const;

  return (
    <section className="relative overflow-hidden bg-[#0A0A12] py-16 sm:py-24 md:py-32">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-96 bg-[radial-gradient(ellipse_at_center,rgba(124,58,237,0.1)_0%,transparent_70%)]"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 md:px-12">
        <Reveal className="text-center">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#06B6D4]">
            {t("eyebrow")}
          </p>
          <h2 className="font-heading mt-4 text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-5xl">
            {t("heading")}
          </h2>
        </Reveal>

        <div className="mt-12 grid gap-6 sm:mt-16 md:grid-cols-3">
          {items.map(({ key, icon: Icon }, index) => (
            <Reveal key={key} delay={index * 80} className="h-full">
              <div className="group flex h-full flex-col rounded-2xl border border-white/[0.06] bg-white/[0.02] p-8 transition-all duration-300 hover:border-[#7C3AED]/25 hover:bg-white/[0.04]">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#7C3AED]/15 text-[#A855F7]">
                  <Icon className="h-5 w-5" />
                </div>

                <h3 className="font-heading mt-6 text-xl font-bold text-white">
                  {t(`items.${key}.title`)}
                </h3>

                <p className="mt-3 flex-1 text-sm leading-relaxed text-[#71717A]">
                  {t(`items.${key}.description`)}
                </p>

                <button
                  type="button"
                  className="mt-6 inline-flex w-fit cursor-pointer items-center gap-1 text-sm font-medium text-[#A855F7] transition-colors hover:text-[#C4B5FD] focus:outline-none focus-visible:underline"
                >
                  <span>{t("learnMore")}</span>
                  <ChevronRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 rtl:rotate-180 rtl:group-hover:-translate-x-0.5" />
                </button>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
