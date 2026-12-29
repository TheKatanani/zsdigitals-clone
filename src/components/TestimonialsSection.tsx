import { useTranslations } from "next-intl";
import { Reveal } from "./Reveal";

interface TestimonialItem {
  quote: string;
  name: string;
  subtitle: string;
}

export function TestimonialsSection() {
  const t = useTranslations("testimonials");
  const items = t.raw("items") as TestimonialItem[];

  const badges = [
    { type: "image" as const, src: "/images/amx-logo.png", alt: "AMX Custom Print logo", bg: "bg-black" },
    { type: "image" as const, src: "/images/amtco-logo.png", alt: "AMTCO Ceramics logo", bg: "bg-[#F5F2EA]" },
    { type: "monogram" as const, text: "EI" },
  ];

  return (
    <section className="bg-[#0A0A12] py-16 sm:py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 md:px-12">
        <Reveal className="text-center">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#06B6D4]">
            {t("eyebrow")}
          </p>
          <h2 className="font-heading mt-4 text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-5xl">
            {t("heading")}
          </h2>
        </Reveal>

        <div className="mt-12 grid gap-6 sm:mt-16 md:grid-cols-3">
          {items.map((item, idx) => {
            const badge = badges[idx];
            return (
              <Reveal key={item.name} delay={idx * 80} className="h-full">
                <article className="flex h-full flex-col rounded-2xl border border-white/[0.06] bg-white/[0.02] p-8 transition-colors duration-300 hover:border-[#7C3AED]/25">
                  {badge.type === "image" ? (
                    <div
                      className={`flex h-12 w-12 items-center justify-center overflow-hidden rounded-xl border border-white/10 ${badge.bg}`}
                    >
                      <img
                        src={badge.src}
                        alt={badge.alt}
                        className="h-full w-full object-contain p-1"
                      />
                    </div>
                  ) : (
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-white/10 bg-[#070B12]">
                      <span className="font-heading text-sm font-bold text-[#06B6D4]">
                        {badge.text}
                      </span>
                    </div>
                  )}

                  <p className="mt-6 flex-1 text-sm leading-relaxed text-[#D4D4D8]">
                    {item.quote}
                  </p>

                  <div className="mt-8 border-t border-white/[0.06] pt-5">
                    <div className="font-heading text-sm font-bold text-white">
                      {item.name}
                    </div>
                    <div className="mt-1 text-xs text-[#71717A]">
                      {item.subtitle}
                    </div>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
