"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ChevronDown, Globe, Menu, X } from "lucide-react";
import { useTranslations } from "next-intl";

interface HeaderProps {
  locale: string;
}

export function Header({ locale }: HeaderProps) {
  const t = useTranslations("nav");
  const [scrolled, setScrolled] = useState(false);
  const [moreOpen, setMoreOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const moreRef = useRef<HTMLDivElement>(null);

  const targetLocale = locale === "ar" ? "en" : "ar";

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMoreOpen(false);
        setMobileOpen(false);
      }
    };
    const onClickOutside = (e: MouseEvent) => {
      if (moreRef.current && !moreRef.current.contains(e.target as Node)) {
        setMoreOpen(false);
      }
    };
    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("mousedown", onClickOutside);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("mousedown", onClickOutside);
    };
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-all duration-300 ${
        scrolled
          ? "border-b border-[#7C3AED]/10 bg-[#050508]/90 shadow-[0_4px_30px_rgba(124,58,237,0.05)] backdrop-blur-xl"
          : "bg-transparent"
      }`}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 md:h-20 md:px-12">
        {/* Brand */}
        <button
          type="button"
          className="flex cursor-pointer items-center gap-2.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#7C3AED] rounded-lg"
        >
          <img
            src="/images/logo.jpeg"
            alt={t("brand")}
            width={32}
            height={32}
            className="h-8 w-8 rounded-md object-cover"
          />
          <span className="font-heading text-base font-bold tracking-tight text-white md:text-lg">
            {t("brand")}
          </span>
        </button>

        {/* Desktop Nav */}
        <nav aria-label="Main navigation" className="hidden items-center gap-1 lg:flex">
          <button
            type="button"
            className="cursor-pointer rounded-full bg-[#7C3AED]/10 px-4 py-2 text-sm font-medium text-[#7C3AED] transition-colors"
          >
            {t("home")}
          </button>
          <button
            type="button"
            className="cursor-pointer rounded-full px-4 py-2 text-sm font-medium text-white/70 transition-colors hover:bg-white/5 hover:text-white"
          >
            {t("services")}
          </button>
          <button
            type="button"
            className="cursor-pointer rounded-full px-4 py-2 text-sm font-medium text-white/70 transition-colors hover:bg-white/5 hover:text-white"
          >
            {t("portfolio")}
          </button>
          <button
            type="button"
            className="cursor-pointer rounded-full px-4 py-2 text-sm font-medium text-white/70 transition-colors hover:bg-white/5 hover:text-white"
          >
            {t("caseStudies")}
          </button>

          {/* More Dropdown */}
          <div className="relative" ref={moreRef}>
            <button
              type="button"
              aria-expanded={moreOpen}
              aria-haspopup="menu"
              onClick={() => setMoreOpen((prev) => !prev)}
              className="flex cursor-pointer items-center gap-1 rounded-full px-4 py-2 text-sm font-medium text-white/70 transition-colors hover:bg-white/5 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#7C3AED]"
            >
              <span>{t("more")}</span>
              <ChevronDown
                className={`h-3.5 w-3.5 transition-transform duration-200 ${
                  moreOpen ? "rotate-180" : ""
                }`}
              />
            </button>

            {moreOpen && (
              <div
                role="menu"
                className="absolute start-0 top-full mt-2 w-44 overflow-hidden rounded-xl border border-white/10 bg-[#0A0A12]/95 p-1.5 shadow-2xl backdrop-blur-xl"
              >
                {(["about", "careers", "contact"] as const).map((item) => (
                  <button
                    key={item}
                    role="menuitem"
                    type="button"
                    onClick={() => setMoreOpen(false)}
                    className="flex w-full cursor-pointer items-center rounded-lg px-3 py-2 text-start text-sm text-white/75 transition-colors hover:bg-white/5 hover:text-white"
                  >
                    {t(item)}
                  </button>
                ))}
              </div>
            )}
          </div>
        </nav>

        {/* Desktop Right Actions */}
        <div className="hidden items-center gap-3 lg:flex">
          <Link
            href={`/${targetLocale}/`}
            aria-label={t("switchLangAria")}
            className="flex items-center gap-1.5 rounded-full border border-[#7C3AED]/40 bg-[#7C3AED]/15 px-3.5 py-1.5 text-xs font-medium text-[#C4B5FD] transition-colors hover:bg-[#7C3AED]/25"
          >
            <Globe className="h-3.5 w-3.5" />
            <span>{t("switchLang")}</span>
          </Link>

          <button
            type="button"
            className="cursor-pointer rounded-full bg-[#7C3AED] px-5 py-2.5 text-sm font-semibold text-white shadow-[0_8px_25px_rgba(124,58,237,0.4)] transition-all duration-300 hover:bg-[#6D28D9] hover:shadow-[0_8px_30px_rgba(124,58,237,0.55)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#A855F7]"
          >
            {t("cta")}
          </button>
        </div>

        {/* Mobile Controls */}
        <div className="flex items-center gap-2 lg:hidden">
          <Link
            href={`/${targetLocale}/`}
            aria-label={t("switchLangAria")}
            className="flex items-center gap-1 rounded-full border border-[#7C3AED]/40 bg-[#7C3AED]/15 px-3 py-1.5 text-xs font-medium text-[#C4B5FD]"
          >
            <Globe className="h-3.5 w-3.5" />
            <span>{t("switchLang")}</span>
          </Link>
          <button
            type="button"
            aria-label={mobileOpen ? t("closeMenu") : t("openMenu")}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-lg border border-white/10 bg-white/5 text-white"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Panel */}
      {mobileOpen && (
        <div className="border-b border-white/10 bg-[#050508]/95 px-4 pb-6 pt-3 backdrop-blur-xl lg:hidden">
          <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
            {(
              [
                ["home", true],
                ["services", false],
                ["portfolio", false],
                ["caseStudies", false],
                ["about", false],
                ["careers", false],
                ["contact", false],
              ] as const
            ).map(([key, isActive]) => (
              <button
                key={key}
                type="button"
                onClick={() => setMobileOpen(false)}
                className={`w-full cursor-pointer rounded-lg px-3 py-2.5 text-start text-sm font-medium transition-colors ${
                  isActive
                    ? "bg-[#7C3AED]/10 text-[#7C3AED]"
                    : "text-white/75 hover:bg-white/5 hover:text-white"
                }`}
              >
                {t(key)}
              </button>
            ))}
            <button
              type="button"
              onClick={() => setMobileOpen(false)}
              className="mt-3 w-full cursor-pointer rounded-full bg-[#7C3AED] px-5 py-3 text-sm font-semibold text-white shadow-[0_8px_25px_rgba(124,58,237,0.4)] hover:bg-[#6D28D9]"
            >
              {t("cta")}
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
