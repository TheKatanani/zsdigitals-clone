import { ArrowRight } from "lucide-react";
import { useTranslations } from "next-intl";
import { Reveal } from "./Reveal";

export function BottomCtaSection() {
  const t = useTranslations("cta");

  return (
    <section className="relative overflow-hidden bg-[#050508] py-16 sm:py-24 md:py-32">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 h-80 w-80 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#7C3AED]/25 blur-[150px]"
      />

      <Reveal className="relative z-10 mx-auto max-w-4xl px-4 text-center sm:px-6 md:px-12">
        <h2 className="font-heading text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-5xl">
          {t("heading")}
        </h2>
        <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-[#A1A1AA]">
          {t("subtitle")}
        </p>
        <button
          type="button"
          className="group mt-9 inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#7C3AED] px-8 py-4 text-sm font-semibold text-white transition-all duration-300 hover:bg-[#6D28D9] hover:shadow-[0_8px_30px_rgba(124,58,237,0.4)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#A855F7]"
        >
          <span>{t("button")}</span>
          <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 rtl:rotate-180 rtl:group-hover:-translate-x-0.5" />
        </button>
      </Reveal>
    </section>
  );
}
