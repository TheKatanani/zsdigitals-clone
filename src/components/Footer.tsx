"use client";

import { useState, type FormEvent } from "react";
import { ArrowRight } from "lucide-react";
import { useTranslations } from "next-intl";

export function Footer() {
  const t = useTranslations("footer");
  const nav = useTranslations("nav");
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail("");
  };

  return (
    <footer className="border-t border-[#7C3AED]/10 bg-[#050508] text-white">
      {/* Newsletter Row */}
      <div className="border-b border-white/5">
        <div className="mx-auto flex max-w-7xl flex-col gap-6 px-4 py-12 sm:px-6 sm:py-16 md:px-12 md:py-24 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-md">
            <h3 className="font-heading text-2xl font-bold text-white sm:text-3xl">
              {t("newsletterHeading")}
            </h3>
            <p className="mt-2 text-sm text-white/50 sm:text-base">
              {t("newsletterSubtitle")}
            </p>
          </div>

          <form
            onSubmit={onSubmit}
            className="flex w-full max-w-md flex-col gap-3 sm:flex-row"
          >
            <input
              type="email"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                if (subscribed) setSubscribed(false);
              }}
              placeholder={t("emailPlaceholder")}
              aria-label={t("emailPlaceholder")}
              className="flex-1 rounded-full border border-[#7C3AED]/20 bg-white/5 px-5 py-3 text-sm text-white placeholder:text-white/30 focus:border-[#7C3AED] focus:outline-none"
            />
            <button
              type="submit"
              className="group inline-flex cursor-pointer items-center justify-center gap-2 rounded-full bg-[#7C3AED] px-6 py-3 text-sm font-semibold text-white transition-all duration-300 hover:bg-[#6D28D9] hover:shadow-[0_0_25px_rgba(124,58,237,0.4)]"
            >
              <span>{t("subscribe")}</span>
              <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 rtl:rotate-180 rtl:group-hover:-translate-x-0.5" />
            </button>
          </form>
        </div>
        {subscribed && (
          <div className="mx-auto max-w-7xl px-4 pb-6 text-sm text-[#A855F7] sm:px-6 md:px-12 lg:text-end">
            {t("subscribedMessage")}
          </div>
        )}
      </div>

      {/* Directory Columns */}
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-10 sm:grid-cols-2 sm:px-6 sm:py-16 md:px-12 lg:grid-cols-4">
        {/* Brand Column */}
        <div>
          <button type="button" className="flex cursor-pointer items-center gap-2.5">
            <img
              src="/images/logo.jpeg"
              alt={nav("brand")}
              width={32}
              height={32}
              className="h-8 w-8 rounded-md object-cover"
            />
            <span className="font-heading text-lg font-bold text-white">
              {nav("brand")}
            </span>
          </button>
          <p className="mt-4 max-w-xs text-sm text-white/40">{t("tagline")}</p>

          <div className="mt-6 flex items-center gap-3">
            {/* Instagram */}
            <button
              type="button"
              aria-label="Instagram"
              className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-white/10 bg-white/[0.03] text-white/60 transition-colors hover:border-[#7C3AED]/40 hover:text-white"
            >
              <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
              </svg>
            </button>
            {/* TikTok */}
            <button
              type="button"
              aria-label="TikTok"
              className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-white/10 bg-white/[0.03] text-white/60 transition-colors hover:border-[#7C3AED]/40 hover:text-white"
            >
              <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor">
                <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.28 0 .54.04.79.1v-3.5a6.37 6.37 0 0 0-.79-.05A6.34 6.34 0 0 0 3.15 15a6.34 6.34 0 0 0 6.34 6.34 6.34 6.34 0 0 0 6.34-6.34V8.76a8.18 8.18 0 0 0 4.76 1.52V6.83a4.84 4.84 0 0 1-1-.14Z" />
              </svg>
            </button>
            {/* LinkedIn */}
            <button
              type="button"
              aria-label="LinkedIn"
              className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-white/10 bg-white/[0.03] text-white/60 transition-colors hover:border-[#7C3AED]/40 hover:text-white"
            >
              <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor">
                <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77Z" />
              </svg>
            </button>
          </div>
        </div>

        {/* Company */}
        <div>
          <h4 className="font-heading text-xs font-semibold uppercase tracking-wider text-white/60">
            {t("columns.company.title")}
          </h4>
          <ul className="mt-4 space-y-3 text-sm">
            {(["about", "careers", "contact"] as const).map((key) => (
              <li key={key}>
                <button
                  type="button"
                  className="cursor-pointer text-white/40 transition-colors hover:text-[#7C3AED]"
                >
                  {t(`columns.company.${key}`)}
                </button>
              </li>
            ))}
          </ul>
        </div>

        {/* Services */}
        <div>
          <h4 className="font-heading text-xs font-semibold uppercase tracking-wider text-white/60">
            {t("columns.services.title")}
          </h4>
          <ul className="mt-4 space-y-3 text-sm">
            {(["social", "aiAds", "paidAds"] as const).map((key) => (
              <li key={key}>
                <button
                  type="button"
                  className="cursor-pointer text-start text-white/40 transition-colors hover:text-[#7C3AED]"
                >
                  {t(`columns.services.${key}`)}
                </button>
              </li>
            ))}
          </ul>
        </div>

        {/* Resources */}
        <div>
          <h4 className="font-heading text-xs font-semibold uppercase tracking-wider text-white/60">
            {t("columns.resources.title")}
          </h4>
          <ul className="mt-4 space-y-3 text-sm">
            {(["caseStudies", "portfolio"] as const).map((key) => (
              <li key={key}>
                <button
                  type="button"
                  className="cursor-pointer text-white/40 transition-colors hover:text-[#7C3AED]"
                >
                  {t(`columns.resources.${key}`)}
                </button>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Bottom Legal Bar */}
      <div className="border-t border-white/5">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-4 py-4 text-xs text-white/30 sm:flex-row sm:px-6 sm:py-6 md:px-12">
          <p>{t("copyright")}</p>
          <div className="flex items-center gap-6">
            <button type="button" className="cursor-pointer transition-colors hover:text-white/60">
              {t("privacy")}
            </button>
            <button type="button" className="cursor-pointer transition-colors hover:text-white/60">
              {t("terms")}
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
