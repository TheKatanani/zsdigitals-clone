import {
  ArrowRight,
  Award,
  BarChart3,
  Cpu,
  Layers,
  TrendingUp,
} from "lucide-react";
import { useTranslations } from "next-intl";
import { Reveal } from "./Reveal";

export function HeroSection() {
  const t = useTranslations("hero");

  const stats = [
    { key: "years", icon: Award },
    { key: "roi", icon: TrendingUp },
    { key: "impressions", icon: BarChart3 },
    { key: "platforms", icon: Layers },
  ] as const;

  return (
    <section className="relative flex min-h-screen items-center overflow-hidden bg-[#050508]">
      {/* Ambient Radial Glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(124,58,237,0.12)_0%,transparent_70%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute end-[12%] top-[24%] h-72 w-72 rounded-full bg-[#7C3AED]/10 blur-[100px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute start-[18%] bottom-[22%] h-56 w-56 rounded-full bg-[#06B6D4]/10 blur-[80px]"
      />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 pb-16 pt-28 sm:px-6 sm:pb-24 sm:pt-32 md:px-12">
        <div className="max-w-4xl">
          {/* Badge */}
          <Reveal>
            <span className="inline-flex items-center gap-2 rounded-full border border-[#7C3AED]/20 bg-[#7C3AED]/10 px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.18em] text-[#A855F7]">
              <Cpu className="h-3.5 w-3.5" />
              {t("badge")}
            </span>
          </Reveal>

          {/* Headline */}
          <Reveal delay={80}>
            <h1 className="font-heading mt-7 text-4xl font-black leading-[1.1] tracking-tighter text-white sm:text-5xl lg:text-7xl">
              {t("titleBefore")}
              <span className="bg-gradient-to-r from-[#7C3AED] via-[#A855F7] to-[#06B6D4] bg-clip-text text-transparent">
                {t("titleGradient")}
              </span>
              {t("titleAfter")}
            </h1>
          </Reveal>

          {/* Subtitle */}
          <Reveal delay={150}>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-[#A1A1AA] sm:text-lg">
              {t("subtitle")}
            </p>
          </Reveal>

          {/* CTAs */}
          <Reveal delay={220}>
            <div className="mt-9 flex flex-wrap items-center gap-4">
              <button
                type="button"
                className="group inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#7C3AED] px-7 py-3.5 text-sm font-semibold text-white transition-all duration-300 hover:bg-[#6D28D9] hover:shadow-[0_8px_30px_rgba(124,58,237,0.4)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#A855F7]"
              >
                <span>{t("primaryCta")}</span>
                <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 rtl:rotate-180 rtl:group-hover:-translate-x-0.5" />
              </button>

              <button
                type="button"
                className="cursor-pointer rounded-full border border-white/15 px-7 py-3.5 text-sm font-semibold text-white transition-all duration-300 hover:border-[#7C3AED]/50 hover:bg-[#7C3AED]/5 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#7C3AED]"
              >
                {t("secondaryCta")}
              </button>
            </div>
          </Reveal>
        </div>

        {/* Stat Cards */}
        <Reveal delay={300}>
          <div className="mt-16 grid grid-cols-2 gap-4 sm:mt-20 lg:grid-cols-4">
            {stats.map(({ key, icon: Icon }) => (
              <div
                key={key}
                className="rounded-2xl border border-white/[0.06] bg-white/[0.03] p-6 transition-colors duration-300 hover:border-[#7C3AED]/25 hover:bg-white/[0.04]"
              >
                <Icon className="h-5 w-5 text-[#7C3AED]" />
                <div className="font-heading mt-4 text-3xl font-bold tracking-tight text-white">
                  {t(`stats.${key}.value`)}
                </div>
                <div className="mt-1 text-xs font-medium text-[#71717A] sm:text-sm">
                  {t(`stats.${key}.label`)}
                </div>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
