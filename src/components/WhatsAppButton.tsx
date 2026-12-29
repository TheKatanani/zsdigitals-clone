"use client";

import { MessageCircle } from "lucide-react";
import { useTranslations } from "next-intl";

export function WhatsAppButton() {
  const t = useTranslations();

  return (
    <button
      type="button"
      aria-label={t("whatsappAria")}
      className="fixed bottom-6 end-6 z-50 flex h-14 w-14 cursor-pointer items-center justify-center rounded-full bg-[#25D366] text-white shadow-[0_4px_20px_rgba(37,211,102,0.4)] transition-all duration-300 hover:scale-105 hover:shadow-[0_8px_30px_rgba(37,211,102,0.6)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#25D366] focus-visible:ring-offset-2 focus-visible:ring-offset-[#050508]"
    >
      <MessageCircle className="h-6 w-6" />
    </button>
  );
}
